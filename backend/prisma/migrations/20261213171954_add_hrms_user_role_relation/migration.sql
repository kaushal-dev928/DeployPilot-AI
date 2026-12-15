-- AlterTable
ALTER TABLE "HRMSUser" ADD COLUMN     "roleId" TEXT;

-- CreateIndex
CREATE INDEX "HRMSUser_roleId_idx" ON "HRMSUser"("roleId");

-- AddForeignKey
ALTER TABLE "HRMSUser" ADD CONSTRAINT "HRMSUser_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES "HRMSRole"("id") ON DELETE SET NULL ON UPDATE CASCADE;
