require("dotenv").config(); // .env-д бичсэн датабаазын орчин унших

const { PrismaClient } = require("@prisma/client"); // Prisma Client импорт
const { PrismaMariaDb } = require("@prisma/adapter-mariadb"); // MariaDB adapter импорт

const adapter = new PrismaMariaDb({ // холболтын тохиргоо
  host: process.env.DATABASE_HOST,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  port: Number(process.env.DATABASE_PORT || 3306),
  connectionLimit: 5,
});

const prisma = new PrismaClient({ adapter });

module.exports = prisma;