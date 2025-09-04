const swaggerAutogen = require('swagger-autogen')();
const path = require('path');

const outputFile = path.join(__dirname, 'swagger-output.json');
const endpointsFiles = [
  path.join(__dirname, './src/routes/*.js'),
  path.join(__dirname, './src/controllers/*.js')
];

const config = {
  info: {
    title: 'Devoralas API',
    description: 'API para sistema de hamburguesas',
    version: '1.0.0',
    contact: {
      name: "Tu Nombre",
      email: "tu@email.com"
    }
  },
  host: 'localhost:3000',
  basePath: '/api',
  schemes: ['http', 'https'],
  consumes: ['application/json'],
  produces: ['application/json'],
  tags: [
    { name: 'Products', description: 'Gestión de productos' },
    { name: 'Orders', description: 'Gestión de pedidos' },
    { name: 'Ingredients', description: 'Gestión de ingredientes' }
  ],
  definitions: {
    ProductCreate: {
      type: "object",
      required: ["name", "price", "recipe"],
      properties: {
        name: { type: "string", example: "Hamburguesa Especial" },
        price: { type: "number", example: 12.99 },
        img_url: { type: "string", example: "https://ejemplo.com/imagen.jpg" },
        active: { type: "boolean", example: true },
        recipe: {
          type: "array",
          items: {
            type: "object",
            properties: {
              ingredient_id: { type: "number", example: 1 },
              quantity: { type: "number", example: 2 }
            }
          }
        }
      }
    },
    ProductWithRecipe: {
      type: "object",
      properties: {
        id: { type: "number", example: 1 },
        name: { type: "string", example: "Hamburguesa Especial" },
        price: { type: "number", example: 12.99 },
        img_url: { type: "string", example: "https://ejemplo.com/imagen.jpg" },
        active: { type: "boolean", example: true },
        recipe: {
          type: "array",
          items: {
            type: "object",
            properties: {
              ingredient_id: { type: "number", example: 1 },
              ingredient_name: { type: "string", example: "Carne" },
              quantity: { type: "number", example: 2 }
            }
          }
        }
      }
    }
  }
};

// Generar Swagger
swaggerAutogen(outputFile, endpointsFiles, config)
  .then(() => {
    console.log('✅ Swagger generado automáticamente!');
    console.log('📄 Archivo: swagger-output.json');
  })
  .catch(error => {
    console.error('❌ Error generando Swagger:', error);
    process.exit(1);
  });