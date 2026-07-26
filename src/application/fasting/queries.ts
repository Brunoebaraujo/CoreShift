import "server-only";
import { startOfMonth, startOfWeek } from "date-fns";
import { verifySession } from "@/application/auth/dal";
import { db } from "@/infrastructure/db";

export async function getTodayData() {
  const { userId } = await verifySession();
  const [user, plan, activeCycle, recentCycles] = await Promise.all([
    db.user.findUnique({
      where: { id: userId },
      select: { name: true, onboardingCompleted: true, timezone: true },
    }),
    db.fastingPlan.findFirst({ where: { userId, active: true }, orderBy: { startDate: "desc" } }),
    db.fastingCycle.findFirst({
      where: { userId, status: { in: ["scheduled", "eating_window", "fasting"] } },
      orderBy: { createdAt: "desc" },
    }),
    db.fastingCycle.findMany({
      where: { userId, actualEndAt: { not: null } },
      include: {
        fastingPlan: {
          select: { eatingWindowMinutes: true },
        },
      },
      orderBy: { actualEndAt: "desc" },
      take: 30,
    }),
  ]);
  return { user, plan, activeCycle, recentCycles };
}

export async function getHistoryData() {
  const { userId } = await verifySession();
  return db.fastingCycle.findMany({
    where: { userId },
    include: { fastingPlan: { select: { name: true } } },
    orderBy: { plannedStartAt: "desc" },
    take: 90,
  });
}

export async function getPlanData() {
  const { userId } = await verifySession();
  return db.fastingPlan.findFirst({
    where: { userId, active: true },
    include: { stages: { orderBy: { stageOrder: "asc" } } },
    orderBy: { startDate: "desc" },
  });
}

export async function getEvolutionData() {
  const { userId } = await verifySession();
  const [measurements, completedThisWeek, completedThisMonth] = await Promise.all([
    db.bodyMeasurement.findMany({ where: { userId }, orderBy: { measuredAt: "desc" }, take: 30 }),
    db.fastingCycle.findMany({
      where: { userId, actualEndAt: { gte: startOfWeek(new Date(), { weekStartsOn: 1 }) } },
    }),
    db.fastingCycle.findMany({
      where: { userId, actualEndAt: { gte: startOfMonth(new Date()) } },
    }),
  ]);
  return { measurements, completedThisWeek, completedThisMonth };
}
