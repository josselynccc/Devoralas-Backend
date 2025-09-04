DELIMITER //

CREATE PROCEDURE sp_ReleaseOrderResources(
    IN p_order_id INT,
    IN p_new_status VARCHAR(50),
    IN p_reason VARCHAR(255)
)
BEGIN
    DECLARE v_current_status VARCHAR(50);
    
    -- Verificar si la orden existe
    SELECT status INTO v_current_status
    FROM orders 
    WHERE order_id = p_order_id;
    
    IF v_current_status IS NULL THEN
        SIGNAL SQLSTATE '45000' 
        SET MESSAGE_TEXT = 'La orden no existe';
    END IF;
    
    -- Solo procesar órdenes en estados específicos
    IF v_current_status NOT IN ('temporal', 'pendiente', 'preparacion') THEN
        SIGNAL SQLSTATE '45000' 
        SET MESSAGE_TEXT = CONCAT('No se puede liberar recursos para órdenes en estado: ', v_current_status);
    END IF;
    
    -- Actualizar estado de la orden
    UPDATE orders 
    SET status = p_new_status,
        updated_at = NOW()
    WHERE order_id = p_order_id;
    
    -- Liberar stock bloqueado
    UPDATE blocked_stock 
    SET status = 'liberado',
        updated_at = NOW()
    WHERE order_id = p_order_id 
    AND status IN ('bloqueado', 'confirmado');
    
    -- Mensaje según el tipo de acción
    CASE p_new_status
        WHEN 'expirado' THEN
            SELECT CONCAT('Orden ', p_order_id, ' marcada como expirada. Stock liberado.') AS message;
        WHEN 'suspendido' THEN
            SELECT CONCAT('Orden ', p_order_id, ' suspendido. Motivo: ', p_reason, '. Stock liberado.') AS message;
    END CASE;
END //

DELIMITER ;