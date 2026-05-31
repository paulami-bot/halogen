/*
  Warnings:

  - You are about to drop the column `cabIncluded` on the `Package` table. All the data in the column will be lost.
  - You are about to drop the column `coverImage` on the `Package` table. All the data in the column will be lost.
  - You are about to drop the column `dosDonts` on the `Package` table. All the data in the column will be lost.
  - You are about to drop the column `emergencyContact` on the `Package` table. All the data in the column will be lost.
  - You are about to drop the column `endDate` on the `Package` table. All the data in the column will be lost.
  - You are about to drop the column `galleryImages` on the `Package` table. All the data in the column will be lost.
  - You are about to drop the column `hostId` on the `Package` table. All the data in the column will be lost.
  - You are about to drop the column `hotelIncluded` on the `Package` table. All the data in the column will be lost.
  - You are about to drop the column `itinerary` on the `Package` table. All the data in the column will be lost.
  - You are about to drop the column `mealIncluded` on the `Package` table. All the data in the column will be lost.
  - You are about to drop the column `pickupIncluded` on the `Package` table. All the data in the column will be lost.
  - You are about to drop the column `rating` on the `Package` table. All the data in the column will be lost.
  - You are about to drop the column `remainingSeats` on the `Package` table. All the data in the column will be lost.
  - You are about to drop the column `startDate` on the `Package` table. All the data in the column will be lost.
  - You are about to drop the column `strangerAllowed` on the `Package` table. All the data in the column will be lost.
  - You are about to drop the column `theme` on the `Package` table. All the data in the column will be lost.
  - You are about to drop the `Booking` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Review` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `User` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `description` to the `Package` table without a default value. This is not possible if the table is not empty.
  - Added the required column `month` to the `Package` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Booking" DROP CONSTRAINT "Booking_packageId_fkey";

-- DropForeignKey
ALTER TABLE "Booking" DROP CONSTRAINT "Booking_userId_fkey";

-- DropForeignKey
ALTER TABLE "Package" DROP CONSTRAINT "Package_hostId_fkey";

-- DropForeignKey
ALTER TABLE "Review" DROP CONSTRAINT "Review_packageId_fkey";

-- DropForeignKey
ALTER TABLE "Review" DROP CONSTRAINT "Review_userId_fkey";

-- AlterTable
ALTER TABLE "Package" DROP COLUMN "cabIncluded",
DROP COLUMN "coverImage",
DROP COLUMN "dosDonts",
DROP COLUMN "emergencyContact",
DROP COLUMN "endDate",
DROP COLUMN "galleryImages",
DROP COLUMN "hostId",
DROP COLUMN "hotelIncluded",
DROP COLUMN "itinerary",
DROP COLUMN "mealIncluded",
DROP COLUMN "pickupIncluded",
DROP COLUMN "rating",
DROP COLUMN "remainingSeats",
DROP COLUMN "startDate",
DROP COLUMN "strangerAllowed",
DROP COLUMN "theme",
ADD COLUMN     "description" TEXT NOT NULL,
ADD COLUMN     "month" TEXT NOT NULL;

-- DropTable
DROP TABLE "Booking";

-- DropTable
DROP TABLE "Review";

-- DropTable
DROP TABLE "User";

-- DropEnum
DROP TYPE "UserRole";
