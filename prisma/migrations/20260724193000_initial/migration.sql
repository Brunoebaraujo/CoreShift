CREATE TYPE "AdjustmentPreference" AS ENUM ('ASK_ALWAYS', 'PRESERVE_DURATION', 'PRESERVE_ROUTINE');
CREATE TYPE "CycleStatus" AS ENUM ('scheduled', 'eating_window', 'fasting', 'completed', 'completed_adjusted', 'ended_early', 'interrupted', 'missed', 'rest_day', 'cancelled');
CREATE TYPE "AdjustmentType" AS ENUM ('PRESERVE_DURATION', 'PRESERVE_ROUTINE', 'RESUME_NEXT_CYCLE', 'RESTART_FROM_INTERRUPTION', 'MANUAL_CORRECTION');

CREATE TABLE "User" (
  "id" TEXT NOT NULL,
  "name" TEXT,
  "email" TEXT NOT NULL,
  "passwordHash" TEXT NOT NULL,
  "birthDate" TIMESTAMP(3),
  "height" DECIMAL(65,30),
  "currentWeight" DECIMAL(65,30),
  "primaryGoal" TEXT,
  "habitualEatingEndTime" TEXT,
  "habitualEatingStartTime" TEXT,
  "fastingExperience" TEXT,
  "weeklyTrainingFrequency" INTEGER,
  "habitualTrainingTime" TEXT,
  "timezone" TEXT NOT NULL DEFAULT 'America/Sao_Paulo',
  "locale" TEXT NOT NULL DEFAULT 'pt-BR',
  "onboardingCompleted" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "UserGoal" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "goalType" TEXT NOT NULL,
  "targetWeight" DECIMAL(65,30),
  "targetWaist" DECIMAL(65,30),
  "startDate" TIMESTAMP(3) NOT NULL,
  "targetDate" TIMESTAMP(3),
  "active" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "UserGoal_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "FastingPlan" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "fastingDurationMinutes" INTEGER NOT NULL,
  "eatingWindowMinutes" INTEGER NOT NULL,
  "plannedEatingEndTime" TEXT NOT NULL,
  "weekendEatingEndTime" TEXT,
  "active" BOOLEAN NOT NULL DEFAULT true,
  "startDate" TIMESTAMP(3) NOT NULL,
  "endDate" TIMESTAMP(3),
  "weekdays" INTEGER[],
  "adjustmentPreference" "AdjustmentPreference" NOT NULL DEFAULT 'ASK_ALWAYS',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "FastingPlan_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "PlanStage" (
  "id" TEXT NOT NULL,
  "fastingPlanId" TEXT NOT NULL,
  "stageOrder" INTEGER NOT NULL,
  "fastingDurationMinutes" INTEGER NOT NULL,
  "eatingWindowMinutes" INTEGER NOT NULL,
  "startAfterDays" INTEGER NOT NULL,
  "requiresConfirmation" BOOLEAN NOT NULL DEFAULT true,
  "status" TEXT NOT NULL DEFAULT 'pending',
  "confirmedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "PlanStage_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "FastingCycle" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "fastingPlanId" TEXT NOT NULL,
  "plannedStartAt" TIMESTAMP(3) NOT NULL,
  "actualStartAt" TIMESTAMP(3),
  "plannedEndAt" TIMESTAMP(3) NOT NULL,
  "actualEndAt" TIMESTAMP(3),
  "plannedDurationMinutes" INTEGER NOT NULL,
  "actualDurationMinutes" INTEGER,
  "status" "CycleStatus" NOT NULL,
  "adherencePercentage" DECIMAL(65,30),
  "adjustmentType" "AdjustmentType",
  "interruptionReason" TEXT,
  "notes" TEXT,
  "manuallyCorrected" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "FastingCycle_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "FastingEvent" (
  "id" TEXT NOT NULL,
  "fastingCycleId" TEXT NOT NULL,
  "eventType" TEXT NOT NULL,
  "eventAt" TIMESTAMP(3) NOT NULL,
  "plannedAt" TIMESTAMP(3),
  "metadata" JSONB,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "FastingEvent_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "BodyMeasurement" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "weight" DECIMAL(65,30),
  "waist" DECIMAL(65,30),
  "measuredAt" TIMESTAMP(3) NOT NULL,
  "notes" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "BodyMeasurement_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "NotificationPreference" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "notificationType" TEXT NOT NULL,
  "enabled" BOOLEAN NOT NULL DEFAULT true,
  "minutesBefore" INTEGER,
  "weekdays" INTEGER[],
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "NotificationPreference_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "AuditLog" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "entityType" TEXT NOT NULL,
  "entityId" TEXT NOT NULL,
  "action" TEXT NOT NULL,
  "previousValue" JSONB,
  "newValue" JSONB,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "AuditLog_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
CREATE INDEX "UserGoal_userId_active_idx" ON "UserGoal"("userId", "active");
CREATE INDEX "FastingPlan_userId_active_idx" ON "FastingPlan"("userId", "active");
CREATE UNIQUE INDEX "PlanStage_fastingPlanId_stageOrder_key" ON "PlanStage"("fastingPlanId", "stageOrder");
CREATE INDEX "FastingCycle_userId_status_idx" ON "FastingCycle"("userId", "status");
CREATE INDEX "FastingCycle_userId_plannedStartAt_idx" ON "FastingCycle"("userId", "plannedStartAt");
CREATE INDEX "FastingCycle_status_actualEndAt_idx" ON "FastingCycle"("status", "actualEndAt");
CREATE UNIQUE INDEX "FastingCycle_one_active_per_user_key"
  ON "FastingCycle"("userId")
  WHERE "status" IN ('scheduled', 'eating_window', 'fasting');
CREATE INDEX "FastingEvent_fastingCycleId_eventAt_idx" ON "FastingEvent"("fastingCycleId", "eventAt");
CREATE INDEX "BodyMeasurement_userId_measuredAt_idx" ON "BodyMeasurement"("userId", "measuredAt");
CREATE UNIQUE INDEX "NotificationPreference_userId_notificationType_key" ON "NotificationPreference"("userId", "notificationType");
CREATE INDEX "AuditLog_userId_entityType_entityId_idx" ON "AuditLog"("userId", "entityType", "entityId");

ALTER TABLE "UserGoal" ADD CONSTRAINT "UserGoal_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "FastingPlan" ADD CONSTRAINT "FastingPlan_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "PlanStage" ADD CONSTRAINT "PlanStage_fastingPlanId_fkey" FOREIGN KEY ("fastingPlanId") REFERENCES "FastingPlan"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "FastingCycle" ADD CONSTRAINT "FastingCycle_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "FastingCycle" ADD CONSTRAINT "FastingCycle_fastingPlanId_fkey" FOREIGN KEY ("fastingPlanId") REFERENCES "FastingPlan"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "FastingEvent" ADD CONSTRAINT "FastingEvent_fastingCycleId_fkey" FOREIGN KEY ("fastingCycleId") REFERENCES "FastingCycle"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "BodyMeasurement" ADD CONSTRAINT "BodyMeasurement_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "NotificationPreference" ADD CONSTRAINT "NotificationPreference_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "AuditLog" ADD CONSTRAINT "AuditLog_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
