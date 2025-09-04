DELIMITER //

CREATE PROCEDURE sp_ExpireOldCarts()
BEGIN
    DECLARE done INT DEFAULT FALSE;
    DECLARE v_order_id INT;
    
    -- Encontrar órdenes temporales con más de 20 minutos
    DECLARE cur_expired_orders CURSOR FOR 
    SELECT order_id 
    FROM orders 
    WHERE status = 'temporal'
    AND created_at < DATE_SUB(NOW(), INTERVAL 20 MINUTE);
    
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = TRUE;
    
    OPEN cur_expired_orders;
    
    expire_loop: LOOP
        FETCH cur_expired_orders INTO v_order_id;
        IF done THEN
            LEAVE expire_loop;
        END IF;
        
        -- Usar el procedimiento unificado
        CALL sp_ReleaseOrderResources(v_order_id, 'expirado', 'Tiempo de espera agotado');
    END LOOP;
    
    CLOSE cur_expired_orders;
    
    SELECT 'Proceso de expiración completado' AS message;
END //

DELIMITER ;