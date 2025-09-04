DROP PROCEDURE IF EXISTS sp_AddToCart;
DELIMITER //

CREATE PROCEDURE sp_AddToCart(
    IN p_session_id VARCHAR(255),
    IN p_product_id INT,
    IN p_quantity INT,
    IN p_special_instructions TEXT,
    IN p_cream_ids JSON
)
BEGIN
    DECLARE v_order_id INT;
    DECLARE v_ingredient_id INT;
    DECLARE v_required_quantity DECIMAL(10,2);
    DECLARE v_current_stock DECIMAL(10,2);
    DECLARE v_blocked_quantity DECIMAL(10,2);
    DECLARE v_expiration_date DATETIME;
    DECLARE v_unit_price DECIMAL(10,2);
    DECLARE v_subtotal DECIMAL(10,2);
    DECLARE v_order_detail_id INT;
    DECLARE done INT DEFAULT FALSE;
    
    -- Cursor para los ingredientes de la receta
    DECLARE cur_ingredients CURSOR FOR 
    SELECT r.ingredient_id, r.quantity 
    FROM recipes r 
    WHERE r.product_id = p_product_id;
    
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = TRUE;
    
    -- 1. Buscar o crear orden temporal
    SELECT order_id INTO v_order_id 
    FROM orders 
    WHERE session_id = p_session_id AND status = 'temporal';
    
    IF v_order_id IS NULL THEN
        -- Crear nueva orden temporal
        INSERT INTO orders (
            session_id, 
            status, 
            total_amount, 
            date_time,
            created_at, 
            updated_at
        ) VALUES (
            p_session_id,
            'temporal',
            0.00,
            NOW(),
            NOW(),
            NOW()
        );
        SET v_order_id = LAST_INSERT_ID();
    END IF;
    
    -- 2. Verificar stock para todos los ingredientes
    OPEN cur_ingredients;
    check_stock_loop: LOOP
        FETCH cur_ingredients INTO v_ingredient_id, v_required_quantity;
        IF done THEN
            LEAVE check_stock_loop;
        END IF;
        
        -- Calcular stock disponible (current_stock - stock bloqueado)
        SELECT 
            i.current_stock - COALESCE(SUM(bs.quantity), 0) INTO v_current_stock
        FROM ingredients i
        LEFT JOIN blocked_stock bs ON i.ingredient_id = bs.ingredient_id 
            AND bs.status = 'bloqueado'
        WHERE i.ingredient_id = v_ingredient_id
        GROUP BY i.ingredient_id;
        
        -- Verificar si hay suficiente stock
        IF v_current_stock < (v_required_quantity * p_quantity) THEN
            CLOSE cur_ingredients;
            SIGNAL SQLSTATE '45000' 
            SET MESSAGE_TEXT = 'Stock insuficiente para uno o más ingredientes';
        END IF;
    END LOOP;
    CLOSE cur_ingredients;
    
    -- 3. Obtener precio del producto
    SELECT price INTO v_unit_price 
    FROM products 
    WHERE product_id = p_product_id;
    
    SET v_subtotal = v_unit_price * p_quantity;
    
    -- 4. Insertar en order_details
    INSERT INTO order_details (
        order_id, 
        product_id, 
        quantity, 
        unit_price, 
        subtotal, 
        special_instructions,
        created_at, 
        updated_at
    ) VALUES (
        v_order_id,
        p_product_id,
        p_quantity,
        v_unit_price,
        v_subtotal,
        p_special_instructions,
        NOW(),
        NOW()
    );
    
    SET v_order_detail_id = LAST_INSERT_ID();
    
    -- 5. Insertar cremas seleccionadas (si existen)
    IF p_cream_ids IS NOT NULL AND JSON_LENGTH(p_cream_ids) > 0 THEN
        INSERT INTO cream_details (order_detail_id, cream_id, created_at, updated_at)
        SELECT v_order_detail_id, cream_id, NOW(), NOW()
        FROM creams 
        WHERE cream_id IN (SELECT * FROM JSON_TABLE(p_cream_ids, '$[*]' 
            COLUMNS (cream_id INT PATH '$')));
    END IF;
    
    -- 6. Bloquear el stock de cada ingrediente
    SET done = FALSE;
    OPEN cur_ingredients;
    block_stock_loop: LOOP
        FETCH cur_ingredients INTO v_ingredient_id, v_required_quantity;
        IF done THEN
            LEAVE block_stock_loop;
        END IF;
        
        SET v_blocked_quantity = v_required_quantity * p_quantity;
        SET v_expiration_date = DATE_ADD(NOW(), INTERVAL 30 MINUTE);
        
        INSERT INTO blocked_stock (
            ingredient_id,
            order_id,
            quantity,
            block_date,
            expiration_date,
            status,
            created_at,
            updated_at
        ) VALUES (
            v_ingredient_id,
            v_order_id,
            v_blocked_quantity,
            NOW(),
            v_expiration_date,
            'bloqueado',
            NOW(),
            NOW()
        );
    END LOOP;
    CLOSE cur_ingredients;
    
    -- 7. Actualizar el total de la orden
    UPDATE orders 
    SET total_amount = (
        SELECT SUM(subtotal) 
        FROM order_details 
        WHERE order_id = v_order_id
    ),
    updated_at = NOW()
    WHERE order_id = v_order_id;
    
    SELECT 'Producto agregado al carrito y stock bloqueado exitosamente' AS message;
END //

DELIMITER ;