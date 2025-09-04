import mysql from 'mysql2/promise';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const procedures = [
  'database/procedures/product/CreateProductAndRecipeSP.sql',
  'database/procedures/order/AddToCartSP.sql',
  'database/procedures/order/CompleteOrderSP.sql',
  'database/procedures/order/ConfirmPayment.sql',
  'database/procedures/order/CreateTempOrderSP.sql',
  'database/procedures/order/ExpiredOldOrderEVENT.sql',
  'database/procedures/order/ExpiredOldOrdersSP.sql',
  'database/procedures/order/ReleaseOrderResourcesSP.sql',
  'database/procedures/order/SuspendOrderAdminSP.sql',
  'database/procedures/order/SuspendOrderClientSP.sql'
];

async function runProcedures() {
  
  try {
    console.log('🗂️  Iniciando creación de procedimientos...');
    
    for (const procedurePath of procedures) {
      const fullPath = path.join(__dirname, '..', procedurePath);
      console.log(`📁 Ejecutando: ${procedurePath}`);
      
      const sql = readFileSync(fullPath, 'utf8');
      await connection.execute(sql);
    }
    
    console.log('✅ Todos los procedures creados exitosamente!');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  } finally {
    await connection.end();
  }
}

runProcedures();