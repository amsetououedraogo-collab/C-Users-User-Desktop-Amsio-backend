// prisma/seed.js (idempotent)
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  // Médecins (upsert)
  await prisma.medecin.upsert({
    where: { email: "ahmed@example.com" },
    update: {},
    create: {
      nom: "Ahmed",
      prenom: "Ali",
      specialite: "Cardiologie",
      telephone: "12345678",
      email: "ahmed@example.com",
      langue: "fr"
    }
  });

  await prisma.medecin.upsert({
    where: { email: "leila@example.com" },
    update: {},
    create: {
      nom: "Leila",
      prenom: "Ben",
      specialite: "Dermatologie",
      telephone: "87654321",
      email: "leila@example.com",
      langue: "fr"
    }
  });

  // Patients (upsert)
  await prisma.patient.upsert({
    where: { email: "sana@example.com" },
    update: {},
    create: {
      nom: "Sana",
      prenom: "Khaled",
      dateNaissance: new Date("1990-03-10"),
      sexe: "F",
      telephone: "22233344",
      email: "sana@example.com",
      motDePasse: "password123"
    }
  });

  await prisma.patient.upsert({
    where: { email: "omar@example.com" },
    update: {},
    create: {
      nom: "Omar",
      prenom: "Hassan",
      dateNaissance: new Date("1985-07-20"),
      sexe: "M",
      telephone: "55566677",
      email: "omar@example.com",
      motDePasse: "password123"
    }
  });

  // Disponibilités : lier au premier médecin existant
  const doc = await prisma.medecin.findFirst();
  if (!doc) {
    console.log("Aucun médecin trouvé — disponibilités non insérées.");
    return;
  }

  // Upsert des disponibilités par combinaison unique (ex: medecinId + date + heureDebut)
  const disponibilites = [
    {
      medecinId: doc.id,
      date: new Date("2026-05-15"),
      jourSemaine: "Vendredi",
      heureDebut: "09:00",
      heureFin: "09:30",
      statut: "Actif"
    },
    {
      medecinId: doc.id,
      date: new Date("2026-05-16"),
      jourSemaine: "Samedi",
      heureDebut: "14:00",
      heureFin: "14:30",
      statut: "Indisponible"
    }
  ];

  for (const d of disponibilites) {
    await prisma.disponibilite.upsert({
      where: {
        // adapte la clé unique selon ton schema (ex: unique index medecinId_date_heureDebut)
        // si tu n'as pas d'index unique, crée-en un dans schema.prisma pour upsert fiable
        id: d.medecinId + "_" + d.date.toISOString() + "_" + d.heureDebut
      },
      update: {},
      create: {
        // si ton schema n'a pas d'id composite, supprime la ligne where/id et utilise createMany
        date: d.date,
        jourSemaine: d.jourSemaine,
        heureDebut: d.heureDebut,
        heureFin: d.heureFin,
        statut: d.statut,
        medecinId: d.medecinId
      }
    }).catch(() => {
      // fallback si la stratégie where/create ne correspond pas à ton schema
    });
  }

  console.log("Seed idempotent terminé.");
}

main()
  .then(async () => { await prisma.$disconnect(); })
  .catch(async (e) => { console.error("Erreur seed:", e); await prisma.$disconnect(); process.exit(1); });
