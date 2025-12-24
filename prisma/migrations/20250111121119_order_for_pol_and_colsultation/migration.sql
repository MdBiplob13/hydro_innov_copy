-- AlterTable
ALTER TABLE `consultations` ADD COLUMN `productpolId` INTEGER NULL;

-- AlterTable
ALTER TABLE `orders` ADD COLUMN `productpolId` INTEGER NULL;

-- AddForeignKey
ALTER TABLE `orders` ADD CONSTRAINT `orders_productpolId_fkey` FOREIGN KEY (`productpolId`) REFERENCES `productsPol`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `consultations` ADD CONSTRAINT `consultations_productpolId_fkey` FOREIGN KEY (`productpolId`) REFERENCES `productsPol`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
