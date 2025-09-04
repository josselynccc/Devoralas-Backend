require('dotenv').config();
const express = require('express');
const sequelize = require('./src/config/sequelize');
const productRoutes = require('./src/routes/productRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/api/products', productRoutes);

sequelize.sync({ alter: true })
  .then(() => console.log('✅ Base de datos sincronizada'))
  .catch(err => console.error('❌ Error sincronizando DB:', err));


app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});