CREATE EVENT event_CleanExpiredCarts
ON SCHEDULE EVERY 1 MINUTE
DO
BEGIN
    CALL sp_ExpireOldCarts();
END;