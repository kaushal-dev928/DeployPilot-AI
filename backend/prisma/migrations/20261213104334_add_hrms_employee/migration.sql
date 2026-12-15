-- CreateTable
CREATE TABLE "HRMSEmployee" (
    "id" TEXT NOT NULL,
    "employeeCode" TEXT NOT NULL,
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "department" TEXT NOT NULL,
    "designation" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'ACTIVE',
    "organizationId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "HRMSEmployee_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "HRMSEmployee_organizationId_idx" ON "HRMSEmployee"("organizationId");

-- CreateIndex
CREATE INDEX "HRMSEmployee_status_idx" ON "HRMSEmployee"("status");

-- CreateIndex
CREATE UNIQUE INDEX "HRMSEmployee_organizationId_employeeCode_key" ON "HRMSEmployee"("organizationId", "employeeCode");

-- CreateIndex
CREATE UNIQUE INDEX "HRMSEmployee_organizationId_email_key" ON "HRMSEmployee"("organizationId", "email");

-- AddForeignKey
ALTER TABLE "HRMSEmployee" ADD CONSTRAINT "HRMSEmployee_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
