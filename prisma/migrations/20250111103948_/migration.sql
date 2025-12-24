/*
  Warnings:

  - You are about to drop the column `pagepolId` on the `eighthsectionpol` table. All the data in the column will be lost.
  - You are about to drop the column `pagepolId` on the `fifthsectionpol` table. All the data in the column will be lost.
  - You are about to drop the column `pagepolId` on the `firstsectionpol` table. All the data in the column will be lost.
  - You are about to drop the column `pagepolId` on the `fourthsectionpol` table. All the data in the column will be lost.
  - You are about to drop the column `pagepolId` on the `ninethsectionpol` table. All the data in the column will be lost.
  - You are about to drop the column `pagepolId` on the `secondsectionpol` table. All the data in the column will be lost.
  - You are about to drop the column `pagepolId` on the `seventhsectionpol` table. All the data in the column will be lost.
  - You are about to drop the column `pagepolId` on the `sixthsectionpol` table. All the data in the column will be lost.
  - You are about to drop the column `pagepolId` on the `tenthsectionpol` table. All the data in the column will be lost.
  - You are about to drop the column `pagepolId` on the `thirdsectionpol` table. All the data in the column will be lost.
  - You are about to drop the `consultationspol` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `orderspol` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[pageId]` on the table `eighthSectionPol` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[pageId]` on the table `fifthSectionPol` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[pageId]` on the table `firstSectionPol` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[pageId]` on the table `ninethSectionPol` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[pageId]` on the table `secondSectionPol` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[pageId]` on the table `seventhSectionPol` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[pageId]` on the table `thirdSectionPol` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `pageId` to the `eighthSectionPol` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pageId` to the `fifthSectionPol` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pageId` to the `firstSectionPol` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pageId` to the `fourthSectionPol` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pageId` to the `ninethSectionPol` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pageId` to the `secondSectionPol` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pageId` to the `seventhSectionPol` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pageId` to the `sixthSectionPol` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pageId` to the `tenthSectionPol` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pageId` to the `thirdSectionPol` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `consultationspol` DROP FOREIGN KEY `consultationsPol_productpolId_fkey`;

-- DropForeignKey
ALTER TABLE `eighthsectionpol` DROP FOREIGN KEY `eighthSectionPol_pagepolId_fkey`;

-- DropForeignKey
ALTER TABLE `fifthsectionpol` DROP FOREIGN KEY `fifthSectionPol_pagepolId_fkey`;

-- DropForeignKey
ALTER TABLE `firstsectionpol` DROP FOREIGN KEY `firstSectionPol_pagepolId_fkey`;

-- DropForeignKey
ALTER TABLE `fourthsectionpol` DROP FOREIGN KEY `fourthSectionPol_pagepolId_fkey`;

-- DropForeignKey
ALTER TABLE `ninethsectionpol` DROP FOREIGN KEY `ninethSectionPol_pagepolId_fkey`;

-- DropForeignKey
ALTER TABLE `orderspol` DROP FOREIGN KEY `ordersPol_productpolId_fkey`;

-- DropForeignKey
ALTER TABLE `secondsectionpol` DROP FOREIGN KEY `secondSectionPol_pagepolId_fkey`;

-- DropForeignKey
ALTER TABLE `seventhsectionpol` DROP FOREIGN KEY `seventhSectionPol_pagepolId_fkey`;

-- DropForeignKey
ALTER TABLE `sixthsectionpol` DROP FOREIGN KEY `sixthSectionPol_pagepolId_fkey`;

-- DropForeignKey
ALTER TABLE `tenthsectionpol` DROP FOREIGN KEY `tenthSectionPol_pagepolId_fkey`;

-- DropForeignKey
ALTER TABLE `thirdsectionpol` DROP FOREIGN KEY `thirdSectionPol_pagepolId_fkey`;

-- DropIndex
DROP INDEX `eighthSectionPol_pagepolId_key` ON `eighthsectionpol`;

-- DropIndex
DROP INDEX `fifthSectionPol_pagepolId_key` ON `fifthsectionpol`;

-- DropIndex
DROP INDEX `firstSectionPol_pagepolId_key` ON `firstsectionpol`;

-- DropIndex
DROP INDEX `ninethSectionPol_pagepolId_key` ON `ninethsectionpol`;

-- DropIndex
DROP INDEX `secondSectionPol_pagepolId_key` ON `secondsectionpol`;

-- DropIndex
DROP INDEX `seventhSectionPol_pagepolId_key` ON `seventhsectionpol`;

-- DropIndex
DROP INDEX `thirdSectionPol_pagepolId_key` ON `thirdsectionpol`;

-- AlterTable
ALTER TABLE `eighthsectionpol` DROP COLUMN `pagepolId`,
    ADD COLUMN `pageId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `fifthsectionpol` DROP COLUMN `pagepolId`,
    ADD COLUMN `pageId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `firstsectionpol` DROP COLUMN `pagepolId`,
    ADD COLUMN `pageId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `fourthsectionpol` DROP COLUMN `pagepolId`,
    ADD COLUMN `pageId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `ninethsectionpol` DROP COLUMN `pagepolId`,
    ADD COLUMN `pageId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `secondsectionpol` DROP COLUMN `pagepolId`,
    ADD COLUMN `pageId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `seventhsectionpol` DROP COLUMN `pagepolId`,
    ADD COLUMN `pageId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `sixthsectionpol` DROP COLUMN `pagepolId`,
    ADD COLUMN `pageId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `tenthsectionpol` DROP COLUMN `pagepolId`,
    ADD COLUMN `pageId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `thirdsectionpol` DROP COLUMN `pagepolId`,
    ADD COLUMN `pageId` INTEGER NOT NULL;

-- DropTable
DROP TABLE `consultationspol`;

-- DropTable
DROP TABLE `orderspol`;

-- CreateIndex
CREATE UNIQUE INDEX `eighthSectionPol_pageId_key` ON `eighthSectionPol`(`pageId`);

-- CreateIndex
CREATE UNIQUE INDEX `fifthSectionPol_pageId_key` ON `fifthSectionPol`(`pageId`);

-- CreateIndex
CREATE UNIQUE INDEX `firstSectionPol_pageId_key` ON `firstSectionPol`(`pageId`);

-- CreateIndex
CREATE UNIQUE INDEX `ninethSectionPol_pageId_key` ON `ninethSectionPol`(`pageId`);

-- CreateIndex
CREATE UNIQUE INDEX `secondSectionPol_pageId_key` ON `secondSectionPol`(`pageId`);

-- CreateIndex
CREATE UNIQUE INDEX `seventhSectionPol_pageId_key` ON `seventhSectionPol`(`pageId`);

-- CreateIndex
CREATE UNIQUE INDEX `thirdSectionPol_pageId_key` ON `thirdSectionPol`(`pageId`);

-- AddForeignKey
ALTER TABLE `firstSectionPol` ADD CONSTRAINT `firstSectionPol_pageId_fkey` FOREIGN KEY (`pageId`) REFERENCES `pagePol`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `secondSectionPol` ADD CONSTRAINT `secondSectionPol_pageId_fkey` FOREIGN KEY (`pageId`) REFERENCES `pagePol`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `thirdSectionPol` ADD CONSTRAINT `thirdSectionPol_pageId_fkey` FOREIGN KEY (`pageId`) REFERENCES `pagePol`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fourthSectionPol` ADD CONSTRAINT `fourthSectionPol_pageId_fkey` FOREIGN KEY (`pageId`) REFERENCES `pagePol`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fifthSectionPol` ADD CONSTRAINT `fifthSectionPol_pageId_fkey` FOREIGN KEY (`pageId`) REFERENCES `pagePol`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `sixthSectionPol` ADD CONSTRAINT `sixthSectionPol_pageId_fkey` FOREIGN KEY (`pageId`) REFERENCES `pagePol`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `seventhSectionPol` ADD CONSTRAINT `seventhSectionPol_pageId_fkey` FOREIGN KEY (`pageId`) REFERENCES `pagePol`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `eighthSectionPol` ADD CONSTRAINT `eighthSectionPol_pageId_fkey` FOREIGN KEY (`pageId`) REFERENCES `pagePol`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ninethSectionPol` ADD CONSTRAINT `ninethSectionPol_pageId_fkey` FOREIGN KEY (`pageId`) REFERENCES `pagePol`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `tenthSectionPol` ADD CONSTRAINT `tenthSectionPol_pageId_fkey` FOREIGN KEY (`pageId`) REFERENCES `pagePol`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
