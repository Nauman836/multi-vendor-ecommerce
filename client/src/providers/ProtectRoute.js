"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import userStore from "@/store/userStore";

export default function ProtectRoute({ children }) {
    const { user } = userStore();
    const router = useRouter();

    useEffect(() => {
        switch (user.role?.name) {
            case "customer":
                router.push("/"); // customers go to home
                break;

            case "vendor":
                router.push("/seller");
                break;

            case "admin":
                router.push("/admin");
                break;

            case "content_manager":
                router.push("/manager");
                break;

            case "delivery_manager":
                router.push("/delivery");
                break;

            case "finance_manager":
                router.push("/finance/");
                break;

            case "support":
                router.push("/support/");
                break;

            default:
                router.push("/"); // fallback route
        }
    }, [user, router]);

    return children;
}