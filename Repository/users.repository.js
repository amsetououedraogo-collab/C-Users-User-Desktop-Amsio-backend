const prisma = require("../Config/PrismaClient");

class userRepository {
  async createUsers(usersData) {
    return await prisma.patient.create({ data: usersData });
  }
  async findById(userId) {
    return prisma.patient.findUnique({ where: { id: userId } });
  }

  async findUserByEmail(email) {
    return prisma.patient.findUnique({ where: { email } });
  }
}
module.exports = new userRepository();
