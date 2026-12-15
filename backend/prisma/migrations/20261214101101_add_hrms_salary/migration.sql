-- CreateTable
CREATE TABLE "HRMSSalary" (
    "id" TEXT NOT NULL,
    "employeeId" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,
    "baseSalary" DECIMAL(12,2) NOT NULL,
    "allowances" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "deductions" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "currency" TEXT NOT NULL DEFAULT 'INR',
    "effectiveFrom" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "HRMSSalary_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "HRMSSalary_employeeId_key" ON "HRMSSalary"("employeeId");

-- CreateIndex
CREATE INDEX "HRMSSalary_organizationId_idx" ON "HRMSSalary"("organizationId");

-- CreateIndex
CREATE UNIQUE INDEX "HRMSSalary_organizationId_employeeId_key" ON "HRMSSalary"("organizationId", "employeeId");

-- AddForeignKey
ALTER TABLE "HRMSSalary" ADD CONSTRAINT "HRMSSalary_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "HRMSEmployee"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HRMSSalary" ADD CONSTRAINT "HRMSSalary_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
