-- CreateTable
CREATE TABLE "HRMSUser" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'ACTIVE',
    "organizationId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "HRMSUser_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "HRMSUser_organizationId_idx" ON "HRMSUser"("organizationId");

-- CreateIndex
CREATE INDEX "HRMSUser_status_idx" ON "HRMSUser"("status");

-- CreateIndex
CREATE UNIQUE INDEX "HRMSUser_organizationId_email_key" ON "HRMSUser"("organizationId", "email");

-- AddForeignKey
ALTER TABLE "HRMSUser" ADD CONSTRAINT "HRMSUser_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
