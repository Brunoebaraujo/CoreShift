"use server";

import { addMinutes, differenceInMinutes } from "date-fns";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { verifySession } from "@/application/auth/dal";
import { adherencePercentage } from "@/domain/fasting/adjustment";
import { db } from "@/infrastructure/db";

const activeStatuses = ["scheduled", "eating_window", "fasting"] as const;

const onboardingSchema = z.object({
  birthDate: z.coerce.date(),
  height: z.coerce.number().min(100).max(250),
  currentWeight: z.coerce.number().min(30).max(400),
  primaryGoal: z.enum([
    "REDUCE_BODY_FAT", "ORGANIZE_MEALS", "REDUCE_NIGHT_EATING",
    "IMPROVE_CONSISTENCY", "MAINTAIN_WEIGHT",
  ]),
  habitualEatingEndTime: z.string().regex(/^\d{2}:\d{2}$/),
  habitualEatingStartTime: z.string().regex(/^\d{2}:\d{2}$/),
  fastingExperience: z.enum(["NEVER", "BEGINNER", "INTERMEDIATE", "ADVANCED"]),
  weeklyTrainingFrequency: z.coerce.number().int().min(0).max(14),
  habitualTrainingTime: z.string().regex(/^\d{2}:\d{2}$/).optional().or(z.literal("")),
  timezone: z.string().min(1).max(80),
  fastingDurationMinutes: z.coerce.number().int().min(600).max(960),
});

export type ActionState = { message?: string; success?: boolean };

export async function completeOnboardingAction(
  _state: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = onboardingSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { message: "Revise os campos e tente novamente." };
  const { userId } = await verifySession();
  const data = parsed.data;

  await db.$transaction(async (tx) => {
    await tx.user.update({
      where: { id: userId },
      data: {
        birthDate: data.birthDate,
        height: data.height,
        currentWeight: data.currentWeight,
        primaryGoal: data.primaryGoal,
        habitualEatingEndTime: data.habitualEatingEndTime,
        habitualEatingStartTime: data.habitualEatingStartTime,
        fastingExperience: data.fastingExperience,
        weeklyTrainingFrequency: data.weeklyTrainingFrequency,
        habitualTrainingTime: data.habitualTrainingTime || null,
        timezone: data.timezone,
        onboardingCompleted: true,
      },
    });
    await tx.fastingPlan.updateMany({
      where: { userId, active: true },
      data: { active: false, endDate: new Date() },
    });
    await tx.fastingPlan.create({
      data: {
        userId,
        name:
          data.fastingDurationMinutes === 720 ? "Foundation"
          : data.fastingDurationMinutes === 840 ? "Progress"
          : data.fastingDurationMinutes === 960 ? "Advanced" : "Custom",
        fastingDurationMinutes: data.fastingDurationMinutes,
        eatingWindowMinutes: 1440 - data.fastingDurationMinutes,
        plannedEatingEndTime: data.habitualEatingEndTime,
        active: true,
        startDate: new Date(),
        weekdays: [0, 1, 2, 3, 4, 5, 6],
      },
    });
  });
  redirect("/hoje");
}

export async function startFastAction(): Promise<void> {
  const { userId } = await verifySession();
  const plan = await db.fastingPlan.findFirst({
    where: { userId, active: true },
    orderBy: { startDate: "desc" },
  });
  if (!plan) redirect("/onboarding");
  const now = new Date();

  await db.$transaction(async (tx) => {
    const active = await tx.fastingCycle.findFirst({
      where: { userId, status: { in: [...activeStatuses] } },
      select: { id: true },
    });
    if (active) return;
    await tx.fastingCycle.create({
      data: {
        userId,
        fastingPlanId: plan.id,
        plannedStartAt: now,
        actualStartAt: now,
        plannedEndAt: addMinutes(now, plan.fastingDurationMinutes),
        plannedDurationMinutes: plan.fastingDurationMinutes,
        status: "fasting",
        events: { create: { eventType: "FAST_STARTED", eventAt: now } },
      },
    });
  });
  revalidatePath("/hoje");
}

export async function endFastAction(formData: FormData): Promise<void> {
  const intent = z.enum(["complete", "interrupt"]).catch("complete").parse(formData.get("intent"));
  const { userId } = await verifySession();
  const cycle = await db.fastingCycle.findFirst({
    where: { userId, status: "fasting" },
    orderBy: { actualStartAt: "desc" },
  });
  if (!cycle?.actualStartAt) return;
  const now = new Date();
  const actualMinutes = Math.max(0, differenceInMinutes(now, cycle.actualStartAt));
  const status =
    intent === "interrupt" ? "interrupted"
    : actualMinutes >= cycle.plannedDurationMinutes ? "completed" : "ended_early";

  await db.$transaction([
    db.fastingCycle.update({
      where: { id: cycle.id, userId },
      data: {
        actualEndAt: now,
        actualDurationMinutes: actualMinutes,
        adherencePercentage: adherencePercentage(actualMinutes, cycle.plannedDurationMinutes),
        status,
      },
    }),
    db.fastingEvent.create({
      data: {
        fastingCycleId: cycle.id,
        eventType: intent === "interrupt" ? "FAST_INTERRUPTED" : "FAST_ENDED",
        eventAt: now,
      },
    }),
  ]);
  revalidatePath("/hoje");
  revalidatePath("/historico");
}

const measurementSchema = z.object({
  weight: z.coerce.number().min(30).max(400).optional(),
  waist: z.coerce.number().min(30).max(250).optional(),
  notes: z.string().trim().max(500).optional(),
}).refine((data) => data.weight || data.waist, { message: "Informe peso ou cintura." });

export async function addMeasurementAction(
  _state: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = measurementSchema.safeParse({
    weight: formData.get("weight") || undefined,
    waist: formData.get("waist") || undefined,
    notes: formData.get("notes") || undefined,
  });
  if (!parsed.success) return { message: parsed.error.issues[0]?.message };
  const { userId } = await verifySession();
  await db.bodyMeasurement.create({
    data: { userId, measuredAt: new Date(), ...parsed.data },
  });
  revalidatePath("/evolucao");
  return { success: true, message: "Medição registrada." };
}
