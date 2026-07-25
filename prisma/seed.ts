import { hash } from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

async function main() {
  if (process.env.NODE_ENV === "production") {
    throw new Error("O seed não pode ser executado em produção.");
  }
  const email = process.env.OWNER_EMAIL ?? "demo@coreshift.local";
  const password = process.env.OWNER_INITIAL_PASSWORD ?? "CoreShiftDemo!2026";
  const user = await db.user.upsert({
    where: { email },
    update: {},
    create: {
      name: "Usuário CoreShift",
      email,
      passwordHash: await hash(password, 12),
      onboardingCompleted: true,
    },
  });
  const existingPlan = await db.fastingPlan.findFirst({
    where: { userId: user.id, active: true },
  });
  if (!existingPlan) {
    await db.fastingPlan.create({
      data: {
        userId: user.id,
        name: "Progress",
        fastingDurationMinutes: 840,
        eatingWindowMinutes: 600,
        plannedEatingEndTime: "20:00",
        active: true,
        startDate: new Date(),
        weekdays: [0, 1, 2, 3, 4, 5, 6],
      },
    });
  }
  console.log(`Conta local preparada: ${email}`);
}

main()
  .finally(async () => db.$disconnect());
