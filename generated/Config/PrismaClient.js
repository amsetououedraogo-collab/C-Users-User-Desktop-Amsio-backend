// prismaClient.js
require('dotenv').config({ quiet: true });

let PrismaClient;
try {
  // si Prisma a été généré dans ./generated/prisma
  PrismaClient = require('./generated/prisma').PrismaClient || require('./generated/prisma');
} catch (e) {
  // sinon utiliser le client standard
  PrismaClient = require('@prisma/client').PrismaClient;
}

const globalForPrisma = globalThis;
const prisma = globalForPrisma.__prismaClient || new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.__prismaClient = prisma;
}

module.exports = prisma;
