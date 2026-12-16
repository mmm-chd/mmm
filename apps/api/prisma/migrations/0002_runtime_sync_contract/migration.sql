-- Phase 2: align the runtime and config tables with the API contract.

-- AlterTable
ALTER TABLE "TerrariumConfig" ADD COLUMN     "timezone" TEXT NOT NULL DEFAULT 'Asia/Jakarta';

-- AlterTable
ALTER TABLE "TerrariumRuntime"
ADD COLUMN     "startedAt" TIMESTAMP(3),
ADD COLUMN     "workdayEndsAt" TIMESTAMP(3),
ALTER COLUMN "setIndex" SET DEFAULT 1;

-- Normalize existing rows before removing the old column.
UPDATE "TerrariumRuntime" SET "setIndex" = 1 WHERE "setIndex" = 0;
UPDATE "TerrariumRuntime" SET "phase" = 'focus' WHERE "phase" = 'work';
UPDATE "TerrariumRuntime" SET "startedAt" = "phaseStartedAt" WHERE "startedAt" IS NULL AND "phaseStartedAt" IS NOT NULL;
UPDATE "TerrariumRuntime" SET "workdayEndsAt" = "workEndsAt" WHERE "workdayEndsAt" IS NULL AND "workEndsAt" IS NOT NULL;

-- AlterTable
ALTER TABLE "TerrariumRuntime" DROP COLUMN "workEndsAt";

-- CreateTable
CREATE TABLE "TerrariumAction" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "actionId" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "payload" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TerrariumAction_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "TerrariumAction_createdAt_idx" ON "TerrariumAction"("createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "TerrariumAction_userId_actionId_key" ON "TerrariumAction"("userId", "actionId");

-- AddForeignKey
ALTER TABLE "TerrariumAction" ADD CONSTRAINT "TerrariumAction_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
