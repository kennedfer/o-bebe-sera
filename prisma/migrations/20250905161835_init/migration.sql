/*
  Warnings:

  - You are about to drop the column `momsBaby` on the `Config` table. All the data in the column will be lost.
  - Added the required column `momsName` to the `Config` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Config" DROP COLUMN "momsBaby",
ADD COLUMN     "momsName" TEXT NOT NULL;
