DELIMITER //

CREATE PROCEDURE sp_CancelOrderBySession(
    IN p_session_id VARCHAR(255),
    IN p_reason VARCHAR(255)
)
BEGIN
    DECLARE v_order_id INT;
    
    -- Obtener order_id desde session_id
    SELECT order_id INTO v_order_id
    FROM orders 
    WHERE session_id = p_session_id 
    AND status IN ('temporal', 'pendiente');
    
    IF v_order_id IS NULL THEN
        SIGNAL SQLSTATE '45000' 
        SET MESSAGE_TEXT = 'No se encontró orden activa para esta sesión';
    END IF;
    
    -- Usar el procedimiento unificado
    CALL sp_ReleaseOrderResources(v_order_id, 'suspendido', p_reason);
END //

DELIMITER ;