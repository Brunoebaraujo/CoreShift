import { redirect } from "next/navigation";
import { getCurrentUser } from "@/application/auth/dal";
import { OnboardingForm } from "@/components/onboarding-form";

export default async function OnboardingPage() {
  const user = await getCurrentUser();
  if (user.onboardingCompleted) redirect("/hoje");
  return (
    <main className="mx-auto max-w-2xl px-5 py-10">
      <div className="flex items-center justify-between">
        <span className="font-bold">Core<span className="text-brand">Shift</span></span>
        <span className="text-sm text-muted">Configuração pessoal</span>
      </div>
      <OnboardingForm />
    </main>
  );
}
