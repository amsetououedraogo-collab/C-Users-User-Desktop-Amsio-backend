const usersRepository = require("../Repository/users.repository");
const argon2 = require("argon2");
class usersServices {
  async creatUser(userData) {
    const exitingUser = await usersRepository.findUserByEmail(userData.email);
    if (exitingUser) {
      throw new Error("Un utilisateur avec cet email existe deja");
    }

    const hashedPassword = await argon2.hash(
      userData.password || userData.motDePasse,
      {
        type: argon2.argon2id,
        memoryCost: 2 ** 15,
        timeCost: 3,
        hashLength: 50,
        parallelism: 2,
      },
    );

    const newUser = await usersRepository.createUsers({
      nom: userData.nom,
      prenom: userData.prenom || userData.name,
      dateNaissance: new Date(userData.dateNaissance),
      sexe: userData.sexe,
      telephone: userData.telephone,
      email: userData.email,
      groupeSanguin: userData.groupeSanguin,
      contactUrgence: userData.contactUrgence,
      urgenceTelephone: userData.urgenceTelephone,
      motDePasse: hashedPassword,
    });

    return newUser;
  }
}
module.exports = new usersServices();
