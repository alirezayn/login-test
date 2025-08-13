import { forwardRef, ButtonHTMLAttributes } from "react";
import styles from "./Button.module.scss";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    label: string;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ label, ...props }, ref) => {
        return (
            <button ref={ref} className={styles.button} {...props}>
                {label}
            </button>
        );
    }
);

Button.displayName = "Button";