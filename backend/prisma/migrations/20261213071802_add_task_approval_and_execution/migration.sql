-- AlterTable
ALTER TABLE "ImplementationTask" ADD COLUMN     "approvalStatus" TEXT NOT NULL DEFAULT 'PENDING',
ADD COLUMN     "approvedAt" TIMESTAMP(3),
ADD COLUMN     "approvedBy" TEXT,
ADD COLUMN     "executedAt" TIMESTAMP(3),
ADD COLUMN     "executionResult" JSONB;

-- CreateIndex
CREATE INDEX "ImplementationTask_approvalStatus_idx" ON "ImplementationTask"("approvalStatus");
