"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authSchema, AuthFormData } from "@/lib/validation";
import { getRandomUser } from "@/services/userService";
import { useAuth } from "@/context/UserContext";
import { Input } from "../Input";
import { Button } from "../Button";
import styles from "./Auth.module.scss";

export default function AuthForm() {
    const [formData, setFormData] = useState<AuthFormData>({ phone: "" });
    const [errors, setErrors] = useState<Partial<Record<keyof AuthFormData, string>>>({});
    const { setUser } = useAuth();
    const router = useRouter();

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    }

    async function handleLogin() {
        const validation = authSchema.safeParse(formData);

        if (!validation.success) {
     
            const fieldErrors: Partial<Record<keyof AuthFormData, string>> = {};
            const parsedErrors = JSON.parse(validation.error.message);
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            parsedErrors.forEach((err: any) => {
                if (err.path.length) {
                    const fieldName = err.path[0] as keyof AuthFormData;
                    fieldErrors[fieldName] = err.message;
                }
            });
            setErrors(fieldErrors);
            return;
        }

        setErrors({});

        try {
            const user = await getRandomUser();
            setUser(user);
            router.push("/dashboard");
        } catch {
            setErrors({ phone: "خطا در دریافت اطلاعات کاربر" });
        }
    }

    return (
        <div className={styles.container}>
            <h1>ورود</h1>
            <Input
                name="phone"
                placeholder="شماره موبایل"
                value={formData.phone}
                onChange={handleChange}
                error={errors.phone}
            />
            <Button label="Login" onClick={handleLogin} />
        </div>
    );
}
