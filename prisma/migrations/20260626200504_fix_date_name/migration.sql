/*
  Warnings:

  - You are about to drop the column `Date` on the `PurchaseBill` table. All the data in the column will be lost.
  - You are about to drop the column `Date` on the `SalesBill` table. All the data in the column will be lost.
  - Added the required column `date` to the `PurchaseBill` table without a default value. This is not possible if the table is not empty.
  - Added the required column `date` to the `SalesBill` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "PurchaseBill" DROP COLUMN "Date",
ADD COLUMN     "date" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "SalesBill" DROP COLUMN "Date",
ADD COLUMN     "date" TEXT NOT NULL;
