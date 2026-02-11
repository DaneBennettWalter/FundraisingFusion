const bcrypt = require('bcrypt');
const { Pool } = require('@neondatabase/serverless');

async function createAdminUser() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  
  try {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    
    await pool.query(`
      INSERT INTO users (username, password, is_admin) 
      VALUES ($1, $2, $3) 
      ON CONFLICT (username) DO UPDATE SET
        password = EXCLUDED.password,
        is_admin = EXCLUDED.is_admin
    `, ['admin', hashedPassword, true]);
    
    console.log('✅ Admin user created/updated successfully!');
    console.log('   Username: admin');
    console.log('   Password: admin123');
    console.log('   Access URL: /admin');
  } catch (error) {
    console.error('❌ Error creating admin user:', error);
  } finally {
    await pool.end();
  }
}

createAdminUser();