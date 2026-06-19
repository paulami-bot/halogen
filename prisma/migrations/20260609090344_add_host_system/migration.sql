-- AlterTable
ALTER TABLE "Package" ADD COLUMN     "hostId" TEXT;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "isHost" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "isVerifiedHost" BOOLEAN NOT NULL DEFAULT false;

-- AddForeignKey
ALTER TABLE "Package" ADD CONSTRAINT "Package_hostId_fkey" FOREIGN KEY ("hostId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
