-- Link completions to the assignment they complete.

-- 1. Add the column without breaking existing rows.
ALTER TABLE "ActivityCompletion" ADD COLUMN "assignmentId" TEXT;

-- 2. Backfill from the matching assignment.
UPDATE "ActivityCompletion" c
SET "assignmentId" = a."id"
FROM "ActivityAssignment" a
WHERE a."dailySessionId" = c."dailySessionId"
  AND a."activityId" = c."activityId";

-- 3. Fail loudly instead of deleting data when a legacy completion has no
--    matching assignment. Resolve those rows (assign or remove) first.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM "ActivityCompletion" WHERE "assignmentId" IS NULL) THEN
    RAISE EXCEPTION 'ActivityCompletion rows without a matching assignment; resolve them before applying 0005';
  END IF;
END $$;

ALTER TABLE "ActivityCompletion" ALTER COLUMN "assignmentId" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "ActivityAssignment_id_dailySessionId_key" ON "ActivityAssignment"("id", "dailySessionId");

-- CreateIndex
CREATE UNIQUE INDEX "ActivityCompletion_assignmentId_dailySessionId_key" ON "ActivityCompletion"("assignmentId", "dailySessionId");

-- AddForeignKey
ALTER TABLE "ActivityCompletion" ADD CONSTRAINT "ActivityCompletion_assignmentId_dailySessionId_fkey" FOREIGN KEY ("assignmentId", "dailySessionId") REFERENCES "ActivityAssignment"("id", "dailySessionId") ON DELETE CASCADE ON UPDATE CASCADE;
