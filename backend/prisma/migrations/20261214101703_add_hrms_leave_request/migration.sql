-- CreateTable
CREATE TABLE "HRMSLeaveRequest" (
    "id" TEXT NOT NULL,
    "employeeId" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,
    "leaveType" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "reason" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "reviewedBy" TEXT,
    "reviewedAt" TIMESTAMP(3),
    "reviewComment" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "HRMSLeaveRequest_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "HRMSLeaveRequest_organizationId_idx" ON "HRMSLeaveRequest"("organizationId");

-- CreateIndex
CREATE INDEX "HRMSLeaveRequest_employeeId_idx" ON "HRMSLeaveRequest"("employeeId");

-- CreateIndex
CREATE INDEX "HRMSLeaveRequest_status_idx" ON "HRMSLeaveRequest"("status");

-- AddForeignKey
ALTER TABLE "HRMSLeaveRequest" ADD CONSTRAINT "HRMSLeaveRequest_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "HRMSEmployee"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HRMSLeaveRequest" ADD CONSTRAINT "HRMSLeaveRequest_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
