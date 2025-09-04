DROP PROCEDURE IF EXISTS sp_CompleteOrder;
DELIMITER //

CREATE PROCEDURE sp_CompleteOrder(
    IN p_session_id VARCHAR(255),
    IN p_order_type VARCHAR(50),
    IN p_customer_name VARCHAR(100),
    IN p_customer_phone BIGINT,
    IN p_delivery_address TEXT,
    IN p_payment_method VARCHAR(50)
)
BEGIN
    DECLARE v_order_id INT;
    
    -- Obtener la orden temporal
    SELECT order_id INTO v_order_id 
    FROM orders 
    WHERE session_id = p_session_id AND status = 'temporal';
    
    IF v_order_id IS NOT NULL THEN
        -- Convertir de temporal a pendiente (esperando pago)
        UPDATE orders SET
            order_type = p_order_type,
            customer_name = p_customer_name,
            customer_phone = p_customer_phone,
            delivery_address = p_delivery_address,
            payment_method = p_payment_method,
            status = 'pendiente',  -- Cambia a pendiente (esperando pago)
            date_time = NOW(),
            updated_at = NOW()
        WHERE order_id = v_order_id;
        
        -- Cambiar el estado del stock bloqueado a confirmado
        UPDATE blocked_stock 
        SET status = 'confirmado',
            updated_at = NOW()
        WHERE order_id = v_order_id;
        
        SELECT 'Orden completada exitosamente. Esperando pago.' AS message;
    ELSE
        SIGNAL SQLSTATE '45000' 
        SET MESSAGE_TEXT = 'No se encontró orden temporal';
    END IF;
END //

DELIMITER ;