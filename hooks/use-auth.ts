import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export interface User {
    id: string;
    name: string;
    email: string;
}

export function useAuth() {
    const router = useRouter();
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const res = await fetch("/api/users/me");
                if (!res.ok) {
                    setUser(null);
                    return;
                }
                const data = await res.json();
                if (data.user) {
                    setUser(data.user);
                } else {
                    setUser(null);
                }
            } catch (error) {
                setUser(null);
            } finally {
                setIsLoading(false);
            }
        };

        checkAuth();
    }, []);

    const logout = async () => {
        try {
            await fetch("/api/users/logout", { method: "POST" });
            toast.success("Até logo!");
            setUser(null);
            router.push("/login");
            router.refresh();
        } catch (error) {
            toast.error("Erro ao deslogar.");
        }
    };

    const requireAuth = () => {
        if (!isLoading && !user) {
            router.push("/login");
        }
    };

    return {
        user,
        isLoading,
        logout,
        requireAuth,
    };
}
