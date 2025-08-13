import AuthForm from "@/components/Forms/auth-form";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";


export default async function AuthPage() {
    const cookie = await cookies()
    const user = cookie.get("auth_user")?.value
    
    if (user) {
        return redirect("/dashboard")
    }

    return <AuthForm />;
}