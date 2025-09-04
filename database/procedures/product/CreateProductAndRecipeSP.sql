-- ==============================================
-- PROCEDIMIENTO: sp_create_product_recipe
-- DESCRIPCIÓN : Inserta un nuevo producto con receta en la tabla 'products' y 'recipes'.
-- TABLA       : products y recipes
-- ==============================================

-- PARÁMETROS:
/*  INT p_name VARCHAR(100),
    INT p_price DECIMAL(10,2),
    INT p_img_url VARCHAR(100),
    INT p_active BOOLEAN,
    IN p_recipe JSON */
--
-- RETORNA:
--   Último ID insertado (art_id).
--
-- EJEMPLO DE USO:
--   CALL sp_create_artist('John Doe', 'JD', 'Artista de jazz', 'Disponible', 'img.jpg', 'bg.jpg');
-- ==============================================
DROP PROCEDURE IF EXISTS sp_create_product_recipe;
DELIMITER $$

CREATE PROCEDURE sp_create_product_recipe(
    IN p_name VARCHAR(100),
    IN p_price DECIMAL(10,2),
    IN p_img_url VARCHAR(255),
    IN p_active BOOLEAN,
    IN p_recipe JSON
)
BEGIN
    DECLARE v_product_id INT;
    DECLARE v_index INT DEFAULT 0;
    DECLARE v_length INT;
    DECLARE v_ingredient_id INT;
    DECLARE v_quantity DECIMAL(10,2);

    -- 1. Crear el producto
    INSERT INTO products (name, price, img_url, active, created_at, updated_at)
    VALUES (p_name, p_price, p_img_url, p_active, NOW(), NOW());

    SET v_product_id = LAST_INSERT_ID();

    -- 2. Crear la receta
    SET v_length = JSON_LENGTH(p_recipe);

    WHILE v_index < v_length DO
        SET v_ingredient_id = JSON_UNQUOTE(JSON_EXTRACT(p_recipe, CONCAT('$[', v_index, '].ingredient_id')));
        SET v_quantity = JSON_UNQUOTE(JSON_EXTRACT(p_recipe, CONCAT('$[', v_index, '].quantity')));

        INSERT INTO recipes (product_id, ingredient_id, quantity, created_at, updated_at)
        VALUES (v_product_id, v_ingredient_id, v_quantity, NOW(), NOW());

        SET v_index = v_index + 1;
    END WHILE;

    -- ✅ devolver id al final
    SELECT v_product_id AS product_id;
END $$
DELIMITER ;
