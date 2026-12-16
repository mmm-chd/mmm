-- CreateTable
CREATE TABLE "Terrarium" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "biomeId" TEXT NOT NULL,
    "biomeVersion" INTEGER NOT NULL,
    "manifestVersion" INTEGER NOT NULL,
    "formationVersion" INTEGER NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'active',
    "formationStep" INTEGER NOT NULL DEFAULT 0,
    "elementState" JSONB NOT NULL DEFAULT '{}',
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Terrarium_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BiomeAssignment" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "terrariumId" TEXT NOT NULL,
    "biomeId" TEXT NOT NULL,
    "source" TEXT NOT NULL DEFAULT 'gacha',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "BiomeAssignment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BiomePityState" (
    "userId" TEXT NOT NULL,
    "pullsSinceNew" INTEGER NOT NULL DEFAULT 0,
    "totalPulls" INTEGER NOT NULL DEFAULT 0,
    "lastNewBiomeAt" TIMESTAMP(3),
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BiomePityState_pkey" PRIMARY KEY ("userId")
);

-- CreateTable
CREATE TABLE "GachaRoll" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "terrariumId" TEXT NOT NULL,
    "resultBiomeId" TEXT NOT NULL,
    "roll" DOUBLE PRECISION NOT NULL,
    "weights" JSONB NOT NULL,
    "pityBefore" INTEGER NOT NULL,
    "pityAfter" INTEGER NOT NULL,
    "hardPity" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "GachaRoll_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DailySession" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DailySession_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ActivityAssignment" (
    "id" TEXT NOT NULL,
    "dailySessionId" TEXT NOT NULL,
    "activityId" TEXT NOT NULL,
    "position" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ActivityAssignment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ActivityCompletion" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "dailySessionId" TEXT NOT NULL,
    "activityId" TEXT NOT NULL,
    "actionId" TEXT NOT NULL,
    "note" TEXT,
    "completedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ActivityCompletion_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Terrarium_userId_status_idx" ON "Terrarium"("userId", "status");

-- CreateIndex
CREATE INDEX "Terrarium_userId_completedAt_idx" ON "Terrarium"("userId", "completedAt");

-- CreateIndex
CREATE UNIQUE INDEX "Terrarium_id_userId_key" ON "Terrarium"("id", "userId");

-- CreateIndex
CREATE INDEX "BiomeAssignment_userId_biomeId_idx" ON "BiomeAssignment"("userId", "biomeId");

-- CreateIndex
CREATE INDEX "BiomeAssignment_userId_createdAt_idx" ON "BiomeAssignment"("userId", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "BiomeAssignment_terrariumId_userId_key" ON "BiomeAssignment"("terrariumId", "userId");

-- CreateIndex
CREATE INDEX "GachaRoll_userId_createdAt_idx" ON "GachaRoll"("userId", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "GachaRoll_terrariumId_userId_key" ON "GachaRoll"("terrariumId", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "DailySession_userId_date_key" ON "DailySession"("userId", "date");

-- CreateIndex
CREATE UNIQUE INDEX "DailySession_id_userId_key" ON "DailySession"("id", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "ActivityAssignment_dailySessionId_activityId_key" ON "ActivityAssignment"("dailySessionId", "activityId");

-- CreateIndex
CREATE INDEX "ActivityCompletion_userId_completedAt_idx" ON "ActivityCompletion"("userId", "completedAt");

-- CreateIndex
CREATE INDEX "ActivityCompletion_dailySessionId_idx" ON "ActivityCompletion"("dailySessionId");

-- CreateIndex
CREATE UNIQUE INDEX "ActivityCompletion_userId_actionId_key" ON "ActivityCompletion"("userId", "actionId");

-- AddForeignKey
ALTER TABLE "Terrarium" ADD CONSTRAINT "Terrarium_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BiomeAssignment" ADD CONSTRAINT "BiomeAssignment_terrariumId_userId_fkey" FOREIGN KEY ("terrariumId", "userId") REFERENCES "Terrarium"("id", "userId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BiomePityState" ADD CONSTRAINT "BiomePityState_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GachaRoll" ADD CONSTRAINT "GachaRoll_terrariumId_userId_fkey" FOREIGN KEY ("terrariumId", "userId") REFERENCES "Terrarium"("id", "userId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DailySession" ADD CONSTRAINT "DailySession_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ActivityAssignment" ADD CONSTRAINT "ActivityAssignment_dailySessionId_fkey" FOREIGN KEY ("dailySessionId") REFERENCES "DailySession"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ActivityCompletion" ADD CONSTRAINT "ActivityCompletion_dailySessionId_userId_fkey" FOREIGN KEY ("dailySessionId", "userId") REFERENCES "DailySession"("id", "userId") ON DELETE CASCADE ON UPDATE CASCADE;


-- One active Terrarium per user. Prisma cannot model partial indexes.
CREATE UNIQUE INDEX "Terrarium_one_active_per_user"
ON "Terrarium" ("userId") WHERE "status" = 'active';
