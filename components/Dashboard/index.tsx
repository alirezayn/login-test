"use client";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/UserContext";
import style from "./Dashboard.module.scss"
export default function Dashboard() {
    const { user, logout } = useAuth();
    const router = useRouter();

    return (
        <div className={style.container}>
            <h1>Welcome to the Dashboard, {user?.name.first}</h1>
            <button onClick={() => { logout(); router.push("/auth"); }}>
                Logout
            </button>
        </div>
    );
}
