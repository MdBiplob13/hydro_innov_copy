/*
  Warnings:

  - You are about to drop the column `pageId` on the `eighthsectionpol` table. All the data in the column will be lost.
  - You are about to drop the column `pageId` on the `fifthsectionpol` table. All the data in the column will be lost.
  - You are about to drop the column `pageId` on the `firstsectionpol` table. All the data in the column will be lost.
  - You are about to drop the column `pageId` on the `fourthsectionpol` table. All the data in the column will be lost.
  - You are about to drop the column `pageId` on the `ninethsectionpol` table. All the data in the column will be lost.
  - You are about to drop the column `pageId` on the `secondsectionpol` table. All the data in the column will be lost.
  - You are about to drop the column `pageId` on the `seventhsectionpol` table. All the data in the column will be lost.
  - You are about to drop the column `pageId` on the `sixthsectionpol` table. All the data in the column will be lost.
  - You are about to drop the column `pageId` on the `tenthsectionpol` table. All the data in the column will be lost.
  - You are about to drop the column `pageId` on the `thirdsectionpol` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[pagepolId]` on the table `eighthSectionPol` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[pagepolId]` on the table `fifthSectionPol` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[pagepolId]` on the table `firstSectionPol` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[pagepolId]` on the table `ninethSectionPol` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[pagepolId]` on the table `secondSectionPol` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[pagepolId]` on the table `seventhSectionPol` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[pagepolId]` on the table `thirdSectionPol` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `pagepolId` to the `eighthSectionPol` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pagepolId` to the `fifthSectionPol` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pagepolId` to the `firstSectionPol` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pagepolId` to the `fourthSectionPol` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pagepolId` to the `ninethSectionPol` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pagepolId` to the `secondSectionPol` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pagepolId` to the `seventhSectionPol` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pagepolId` to the `sixthSectionPol` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pagepolId` to the `tenthSectionPol` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pagepolId` to the `thirdSectionPol` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `eighthsectionpol` DROP FOREIGN KEY `eighthSectionPol_pageId_fkey`;

-- DropForeignKey
ALTER TABLE `fifthsectionpol` DROP FOREIGN KEY `fifthSectionPol_pageId_fkey`;

-- DropForeignKey
ALTER TABLE `firstsectionpol` DROP FOREIGN KEY `firstSectionPol_pageId_fkey`;

-- DropForeignKey
ALTER TABLE `fourthsectionpol` DROP FOREIGN KEY `fourthSectionPol_pageId_fkey`;

-- DropForeignKey
ALTER TABLE `ninethsectionpol` DROP FOREIGN KEY `ninethSectionPol_pageId_fkey`;

-- DropForeignKey
ALTER TABLE `secondsectionpol` DROP FOREIGN KEY `secondSectionPol_pageId_fkey`;

-- DropForeignKey
ALTER TABLE `seventhsectionpol` DROP FOREIGN KEY `seventhSectionPol_pageId_fkey`;

-- DropForeignKey
ALTER TABLE `sixthsectionpol` DROP FOREIGN KEY `sixthSectionPol_pageId_fkey`;

-- DropForeignKey
ALTER TABLE `tenthsectionpol` DROP FOREIGN KEY `tenthSectionPol_pageId_fkey`;

-- DropForeignKey
ALTER TABLE `thirdsectionpol` DROP FOREIGN KEY `thirdSectionPol_pageId_fkey`;

-- DropIndex
DROP INDEX `eighthSectionPol_pageId_key` ON `eighthsectionpol`;

-- DropIndex
DROP INDEX `fifthSectionPol_pageId_key` ON `fifthsectionpol`;

-- DropIndex
DROP INDEX `firstSectionPol_pageId_key` ON `firstsectionpol`;

-- DropIndex
DROP INDEX `ninethSectionPol_pageId_key` ON `ninethsectionpol`;

-- DropIndex
DROP INDEX `secondSectionPol_pageId_key` ON `secondsectionpol`;

-- DropIndex
DROP INDEX `seventhSectionPol_pageId_key` ON `seventhsectionpol`;

-- DropIndex
DROP INDEX `thirdSectionPol_pageId_key` ON `thirdsectionpol`;

-- AlterTable
ALTER TABLE `eighthsectionpol` DROP COLUMN `pageId`,
    ADD COLUMN `pagepolId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `fifthsectionpol` DROP COLUMN `pageId`,
    ADD COLUMN `pagepolId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `firstsectionpol` DROP COLUMN `pageId`,
    ADD COLUMN `pagepolId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `fourthsectionpol` DROP COLUMN `pageId`,
    ADD COLUMN `pagepolId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `ninethsectionpol` DROP COLUMN `pageId`,
    ADD COLUMN `pagepolId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `secondsectionpol` DROP COLUMN `pageId`,
    ADD COLUMN `pagepolId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `seventhsectionpol` DROP COLUMN `pageId`,
    ADD COLUMN `pagepolId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `sixthsectionpol` DROP COLUMN `pageId`,
    ADD COLUMN `pagepolId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `tenthsectionpol` DROP COLUMN `pageId`,
    ADD COLUMN `pagepolId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `thirdsectionpol` DROP COLUMN `pageId`,
    ADD COLUMN `pagepolId` INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX `eighthSectionPol_pagepolId_key` ON `eighthSectionPol`(`pagepolId`);

-- CreateIndex
CREATE UNIQUE INDEX `fifthSectionPol_pagepolId_key` ON `fifthSectionPol`(`pagepolId`);

-- CreateIndex
CREATE UNIQUE INDEX `firstSectionPol_pagepolId_key` ON `firstSectionPol`(`pagepolId`);

-- CreateIndex
CREATE UNIQUE INDEX `ninethSectionPol_pagepolId_key` ON `ninethSectionPol`(`pagepolId`);

-- CreateIndex
CREATE UNIQUE INDEX `secondSectionPol_pagepolId_key` ON `secondSectionPol`(`pagepolId`);

-- CreateIndex
CREATE UNIQUE INDEX `seventhSectionPol_pagepolId_key` ON `seventhSectionPol`(`pagepolId`);

-- CreateIndex
CREATE UNIQUE INDEX `thirdSectionPol_pagepolId_key` ON `thirdSectionPol`(`pagepolId`);

-- AddForeignKey
ALTER TABLE `firstSectionPol` ADD CONSTRAINT `firstSectionPol_pagepolId_fkey` FOREIGN KEY (`pagepolId`) REFERENCES `pagePol`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `secondSectionPol` ADD CONSTRAINT `secondSectionPol_pagepolId_fkey` FOREIGN KEY (`pagepolId`) REFERENCES `pagePol`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `thirdSectionPol` ADD CONSTRAINT `thirdSectionPol_pagepolId_fkey` FOREIGN KEY (`pagepolId`) REFERENCES `pagePol`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fourthSectionPol` ADD CONSTRAINT `fourthSectionPol_pagepolId_fkey` FOREIGN KEY (`pagepolId`) REFERENCES `pagePol`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fifthSectionPol` ADD CONSTRAINT `fifthSectionPol_pagepolId_fkey` FOREIGN KEY (`pagepolId`) REFERENCES `pagePol`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `sixthSectionPol` ADD CONSTRAINT `sixthSectionPol_pagepolId_fkey` FOREIGN KEY (`pagepolId`) REFERENCES `pagePol`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `seventhSectionPol` ADD CONSTRAINT `seventhSectionPol_pagepolId_fkey` FOREIGN KEY (`pagepolId`) REFERENCES `pagePol`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `eighthSectionPol` ADD CONSTRAINT `eighthSectionPol_pagepolId_fkey` FOREIGN KEY (`pagepolId`) REFERENCES `pagePol`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ninethSectionPol` ADD CONSTRAINT `ninethSectionPol_pagepolId_fkey` FOREIGN KEY (`pagepolId`) REFERENCES `pagePol`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `tenthSectionPol` ADD CONSTRAINT `tenthSectionPol_pagepolId_fkey` FOREIGN KEY (`pagepolId`) REFERENCES `pagePol`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
