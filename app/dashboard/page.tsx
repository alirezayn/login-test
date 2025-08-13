import DashboardContent from "@/components/Dashboard";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function DashboardPage() {

  const cookie = await cookies()
  const user = cookie.get("auth_user")?.value

  if (!user) {
    return redirect("/auth")
    
  }
    return <DashboardContent />;
}