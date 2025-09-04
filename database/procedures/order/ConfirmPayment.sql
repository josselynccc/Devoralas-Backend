DROP PROCEDURE IF EXISTS sp_ConfirmPayment;
DELIMITER //

CREATE PROCEDURE sp_ConfirmPayment(
    IN p_order_id INT
)
BEGIN
    -- Verificar que la orden existe y está pendiente
    IF NOT EXISTS (SELECT 1 FROM orders WHERE order_id = p_order_id AND status = 'pendiente') THEN
        SIGNAL SQLSTATE '45000' 
        SET MESSAGE_TEXT = 'Orden no encontrada o ya fue procesada';
    END IF;
    
    -- Cambiar estado a pagado
    UPDATE orders SET
        status = 'pagado',
        updated_at = NOW()
    WHERE order_id = p_order_id;
    
    -- Aquí podrías registrar el movimiento de stock definitivo
    -- INSERT INTO movements_stock (ingredient_id, order_id, quantity, type, date_time)
    -- SELECT ingredient_id, order_id, quantity, 'salida', NOW()
    -- FROM blocked_stock 
    -- WHERE order_id = p_order_id AND status = 'confirmado';
    
    -- Actualizar stock de ingredientes
    UPDATE ingredients i
    JOIN blocked_stock bs ON i.ingredient_id = bs.ingredient_id
    SET i.current_stock = i.current_stock - bs.quantity,
        i.updated_at = NOW()
    WHERE bs.order_id = p_order_id 
    AND bs.status = 'confirmado';
    
    SELECT 'Pago confirmado. Orden en preparación.' AS message;
END //

DELIMITER ;