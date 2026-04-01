import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { usePlaygroundStore } from "@/store/usePlaygroundStore";
import { usePrompts } from "./use-prompts";

export function usePlayground() {
    const router = useRouter();
    const { lastPrompt, setLastResult } = usePlaygroundStore();
    const { createPrompt } = usePrompts();
    
    const [isGenerating, setIsGenerating] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);

    useEffect(() => {
        const checkUser = async () => {
            try {
                const res = await fetch("/api/users/me");
                const data = await res.json();
                setIsUserLoggedIn(!!data.user);
            } catch (e) {
                setIsUserLoggedIn(false);
            }
        };
        checkUser();
    }, []);

    const generateAIResponse = async () => {
        if (!lastPrompt) return;

        setIsGenerating(true);
        try {
            const response = await fetch("/api/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt: lastPrompt }),
            });

            const data = await response.json();
            if (data.text) {
                setLastResult(data.text);
            } else {
                setLastResult("Erro: " + (data.error || "Falha desconhecida"));
            }
        } catch {
            setLastResult("Erro ao conectar com a API.");
            toast.error("Erro de conexão com a IA.");
        } finally {
            setIsGenerating(false);
        }
    };

    const savePrompt = async (name: string, description: string) => {
        if (!isUserLoggedIn) {
            toast.error("Faça login para salvar prompts.");
            router.push("/login");
            return false;
        }

        setIsSaving(true);
        try {
            await createPrompt({
                name,
                description,
                content: lastPrompt,
            });
            return true;
        } catch (error) {
            return false;
        } finally {
            setIsSaving(false);
        }
    };

    return {
        isGenerating,
        isSaving,
        isUserLoggedIn,
        generateAIResponse,
        savePrompt,
    };
}
