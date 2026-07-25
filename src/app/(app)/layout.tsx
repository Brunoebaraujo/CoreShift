import { AppShell } from "@/components/app-shell";
import { getCurrentUser } from "@/application/auth/dal";

export default async function DashboardLayout({children}:{children:React.ReactNode}) {
  const user = await getCurrentUser();
  return <AppShell userName={user.name ?? "CoreShift"}>{children}</AppShell>;
}
