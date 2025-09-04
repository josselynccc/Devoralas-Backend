⚙️ Backend – Node.js + Express + Sequelize
📌 Descripción

El backend expone APIs para:

Clientes: realizar pedidos, pagar (Yape/Efectivo), actualizar carrito.
Administradores: registrar ingredientes, actualizar stock, ver dashboard de ingresos/egresos.

🚀 Tecnologías

- Node.js
- Express
- Sequelize
- MySQL

▶️ Ejecución
npm start

🔑 Variables de entorno (.env)
DB_CONNECTION=mysql
DB_HOST=localhost
DB_PORT=3306
DB_DATABASE=dv_local
DB_USERNAME=tu_user
DB_PASSWORD=tu_pass
PORT=8000
NODE_ENV=development

📡 Endpoints principales
Cliente

POST /api/cart → Agregar producto al carrito
GET /api/products → Listar productos en stock
POST /api/order/pay → Procesar pago (Yape / Efectivo)

Administrador

POST /api/ingredients → Registrar ingredientes diarios
GET /api/dashboard → Mostrar ingresos/egresos