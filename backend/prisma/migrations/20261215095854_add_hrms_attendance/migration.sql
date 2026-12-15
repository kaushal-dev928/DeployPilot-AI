-- CreateTable
CREATE TABLE "HRMSAttendance" (
    "id" TEXT NOT NULL,
    "employeeId" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,
    "attendanceDate" TIMESTAMP(3) NOT NULL,
    "checkIn" TIMESTAMP(3),
    "checkOut" TIMESTAMP(3),
    "status" TEXT NOT NULL DEFAULT 'PRESENT',
    "remarks" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "HRMSAttendance_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "HRMSAttendance_organizationId_idx" ON "HRMSAttendance"("organizationId");

-- CreateIndex
CREATE INDEX "HRMSAttendance_employeeId_idx" ON "HRMSAttendance"("employeeId");

-- CreateIndex
CREATE INDEX "HRMSAttendance_attendanceDate_idx" ON "HRMSAttendance"("attendanceDate");

-- CreateIndex
CREATE UNIQUE INDEX "HRMSAttendance_organizationId_employeeId_attendanceDate_key" ON "HRMSAttendance"("organizationId", "employeeId", "attendanceDate");

-- AddForeignKey
ALTER TABLE "HRMSAttendance" ADD CONSTRAINT "HRMSAttendance_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "HRMSEmployee"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HRMSAttendance" ADD CONSTRAINT "HRMSAttendance_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
