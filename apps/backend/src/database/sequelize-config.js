require('dotenv').config();

// config comun para todas las conexiones
const common = {
  username: process.env.DATABASE_USER || 'postgres',
  password: process.env.DATABASE_PASS || 'postgres',
  database: process.env.DATABASE_NAME || 'evol_todo',
  host: process.env.DATABASE_HOST || 'localhost',
  port: Number(process.env.DATABASE_PORT || 5432),
  dialect: 'postgres',
  logging: false // desactivo logs de SQL
};

module.exports = {
  development: common,
  // base de datos separada para test
  test: { ...common, database: (process.env.DATABASE_NAME || 'evol_todo') + '_test' },
  production: common
};
