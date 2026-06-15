"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import userStore from "@/store/userStore";
import { getUser } from "@/services/userService";
import Cookies from "js-cookie";

export default function UserProvider({ children }) {
    const router = useRouter();
    const { setUser } = userStore();
    useEffect(() => {
        const verifyUser = async () => {
            try {
                const token = Cookies.get('token');
                if (!token) return; // guest browsing
                const data = await getUser();
                if (data?.user) {
                    setUser(data.user);
                }
            } catch (error) {
                console.log("Auth check failed:", error);
                Cookies.remove('token')
                setUser(null);
            }
        };

        verifyUser();
    }, [router]);

    return children;
}