import { db } from './index';

export async function testConnection() {
  try {
    // Test the connection by running a simple query
    const result = await db.execute('SELECT NOW() as current_time');
    console.log('Database connection successful!');
    console.log('Current time from database:', result[0]);
    return true;
  } catch (error) {
    console.error('Database connection failed:', error);
    return false;
  }
}
