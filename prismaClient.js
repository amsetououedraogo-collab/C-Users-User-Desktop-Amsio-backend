require('dotenv').config({ quiet: true });

let PrismaClient;
try {
  PrismaClient = require('./generated/prisma').PrismaClient || require('./generated/prisma');
} catch (e) {
  PrismaClient = require('@prisma/client').PrismaClient;
}

const globalForPrisma = globalThis;
const prisma = globalForPrisma.__prismaClient || new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.__prismaClient = prisma;
}

module.exports = prisma;
