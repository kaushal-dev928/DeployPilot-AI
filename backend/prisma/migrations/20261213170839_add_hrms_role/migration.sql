-- CreateTable
CREATE TABLE "HRMSRole" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "permissions" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "organizationId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "HRMSRole_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "HRMSRole_organizationId_idx" ON "HRMSRole"("organizationId");

-- CreateIndex
CREATE UNIQUE INDEX "HRMSRole_organizationId_name_key" ON "HRMSRole"("organizationId", "name");

-- AddForeignKey
ALTER TABLE "HRMSRole" ADD CONSTRAINT "HRMSRole_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
