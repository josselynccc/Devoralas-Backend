DROP PROCEDURE IF EXISTS sp_CreateTempOrder;
DELIMITER //

CREATE PROCEDURE sp_CreateTempOrder(
    IN p_session_id VARCHAR(255)
)
BEGIN
    INSERT INTO orders (
        session_id,
        status,
        total_amount,
        is_active,
        created_at,
        updated_at
    ) VALUES (
        p_session_id,
        'temporal',
        0.00,
        TRUE,
        NOW(),
        NOW()
    );
    
    SELECT LAST_INSERT_ID() AS order_id;
END //

DELIMITER ;