import mongoose from 'mongoose';

// ─── Three separate connections for three clusters ───
export let accountsConnection;
export let productsConnection;
export let ordersConnection;

async function createConnection(uri, label) {
  if (!uri) {
    console.warn(`⚠️  ${label} URI not set – skipping`);
    return null;
  }
  try {
    const conn = mongoose.createConnection(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    conn.on('error', (err) => console.error(`❌ [${label}] error:`, err.message));
    conn.on('disconnected', () => console.warn(`⚠️  [${label}] disconnected`));
    conn.on('reconnected', () => console.log(`✅ [${label}] reconnected`));
    await conn.asPromise();
    console.log(`✅ [${label}] connected`);
    return conn;
  } catch (err) {
    console.error(`❌ [${label}] connection failed:`, err.message);
    return null;
  }
}

export async function connectAllDBs() {
  const [acc, prod, ord] = await Promise.all([
    createConnection(process.env.MONGODB_ACCOUNTS_URI, 'Accounts'),
    createConnection(process.env.MONGODB_PRODUCTS_URI, 'Products'),
    createConnection(process.env.MONGODB_ORDERS_URI, 'Orders'),
  ]);
  accountsConnection = acc;
  productsConnection = prod;
  ordersConnection = ord;

  if (!acc && !prod && !ord) {
    console.error('❌ No database connections established');
  }
}
