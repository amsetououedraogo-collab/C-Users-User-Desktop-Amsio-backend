/*
  Warnings:

  - Added the required column `date` to the `Disponibilite` table without a default value. This is not possible if the table is not empty.
  - Added the required column `statut` to the `Disponibilite` table without a default value. This is not possible if the table is not empty.
  - Made the column `jourSemaine` on table `disponibilite` required. This step will fail if there are existing NULL values in that column.
  - Made the column `heureDebut` on table `disponibilite` required. This step will fail if there are existing NULL values in that column.
  - Made the column `heureFin` on table `disponibilite` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `disponibilite` ADD COLUMN `date` DATETIME(3) NOT NULL,
    ADD COLUMN `statut` VARCHAR(191) NOT NULL,
    MODIFY `jourSemaine` VARCHAR(191) NOT NULL,
    MODIFY `heureDebut` VARCHAR(191) NOT NULL,
    MODIFY `heureFin` VARCHAR(191) NOT NULL;
