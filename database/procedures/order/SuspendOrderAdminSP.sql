DELIMITER //

CREATE PROCEDURE sp_SuspendOrder(
    IN p_order_id INT,
    IN p_reason VARCHAR(255)
)
BEGIN
    -- Usar el procedimiento unificado
    CALL sp_ReleaseOrderResources(p_order_id, 'suspendido', p_reason);
END //

DELIMITER ;