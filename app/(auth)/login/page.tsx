"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Loader2, LockKeyhole, Mail, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function LoginPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const res = await fetch("/api/users/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (res.ok) {
                toast.success("Login realizado com sucesso!");
                router.push("/dashboard");
            } else {
                toast.error(data.errors?.[0]?.message || "Credenciais inválidas.");
            }
        } catch (error) {
            toast.error("Erro de conexão ao servidor.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950 font-sans">
            {/* Animated Background Elements - Pro Max Vibe (Cyan/Blue without Purple) */}
            <div className="absolute inset-0 z-0">
                <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-600/20 blur-[120px]" />
                <div className="absolute top-[60%] -right-[10%] w-[40%] h-[40%] rounded-full bg-cyan-600/20 blur-[120px]" />
                <div className="absolute top-[20%] left-[40%] w-[30%] h-[30%] rounded-full bg-sky-500/10 blur-[90px]" />
            </div>

            {/* Grid Pattern overlay */}
            <div className="absolute inset-0 z-0 bg-[url('https://res.cloudinary.com/dzl9yxixg/image/upload/v1714041797/grid_h2w0f4.svg')] opacity-[0.05] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

            <div className="relative z-10 w-full max-w-md px-4 py-8 sm:py-0">
                {/* Back Button */}
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-400 hover:text-cyan-400 transition-colors mb-6 sm:mb-8 group"
                >
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                    Voltar para Home
                </Link>

                {/* Glassmorphism Card */}
                <div className="relative rounded-3xl border border-white/10 bg-slate-900/60 p-6 sm:p-8 shadow-2xl backdrop-blur-2xl overflow-hidden before:absolute before:inset-0 before:-z-10 before:rounded-3xl before:bg-gradient-to-b before:from-white/[0.05] before:to-transparent">
                    {/* Top Glow Edge */}
                    <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />

                    <div className="text-center mb-8">
                        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-900/50 to-cyan-900/50 border border-cyan-500/30 text-cyan-400 shadow-[0_0_30px_rgba(6,182,212,0.3)]">
                            <User className="h-8 w-8" />
                        </div>
                        <h1 className="mb-2 text-3xl font-extrabold tracking-tight text-white">
                            Bem-vindo
                        </h1>
                        <p className="text-sm text-slate-400">
                            Acesse sua conta para continuar
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-4">
                            {/* Email Field */}
                            <div className="space-y-2 group">
                                <label
                                    htmlFor="email"
                                    className="text-xs font-medium uppercase tracking-wider text-slate-400 group-focus-within:text-cyan-400 transition-colors"
                                >
                                    Endereço de Email
                                </label>
                                <div className="relative">
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-cyan-400">
                                        <Mail className="h-5 w-5" />
                                    </div>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="seu@email.com"
                                        required
                                        autoCapitalize="none"
                                        autoComplete="email"
                                        autoCorrect="off"
                                        value={formData.email}
                                        onChange={(e) =>
                                            setFormData({ ...formData, email: e.target.value })
                                        }
                                        className="h-12 w-full rounded-xl border-white/10 bg-slate-950/50 pl-11 text-white placeholder:text-slate-600 focus:border-cyan-500/50 focus:bg-slate-900/80 focus:ring-1 focus:ring-cyan-500/50 transition-all font-medium"
                                    />
                                </div>
                            </div>

                            {/* Password Field */}
                            <div className="space-y-2 group">
                                <div className="flex items-center justify-between">
                                    <label
                                        htmlFor="password"
                                        className="text-xs font-medium uppercase tracking-wider text-slate-400 group-focus-within:text-cyan-400 transition-colors"
                                    >
                                        Senha
                                    </label>
                                    <Link
                                        href="/forgot-password"
                                        className="text-xs font-medium text-slate-500 hover:text-cyan-400 transition-colors"
                                    >
                                        Esqueceu a senha?
                                    </Link>
                                </div>
                                <div className="relative">
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-cyan-400">
                                        <LockKeyhole className="h-5 w-5" />
                                    </div>
                                    <Input
                                        id="password"
                                        type="password"
                                        required
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={(e) =>
                                            setFormData({ ...formData, password: e.target.value })
                                        }
                                        className="h-12 w-full rounded-xl border-white/10 bg-slate-950/50 pl-11 text-white placeholder:text-slate-600 focus:border-cyan-500/50 focus:bg-slate-900/80 focus:ring-1 focus:ring-cyan-500/50 transition-all font-medium"
                                    />
                                </div>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            disabled={isLoading}
                            className="group relative w-full h-12 overflow-hidden rounded-xl bg-cyan-600 font-semibold text-white transition-all hover:bg-cyan-500 active:scale-[0.98] disabled:opacity-70 disabled:hover:bg-cyan-600 disabled:active:scale-100"
                        >
                            <span className="relative z-10 flex items-center justify-center gap-2">
                                {isLoading ? (
                                    <>
                                        <Loader2 className="h-5 w-5 animate-spin" />
                                        <span>Autenticando...</span>
                                    </>
                                ) : (
                                    <span>Entrar na Plataforma</span>
                                )}
                            </span>
                            {/* Subtle button glow hover effect */}
                            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
                        </Button>

                        <div className="mt-8 text-center text-sm text-slate-400 font-medium">
                            Ainda não tem uma conta?{" "}
                            <Link
                                href="/signup"
                                className="text-cyan-400 transition-colors hover:text-cyan-300 hover:underline hover:underline-offset-4"
                            >
                                Registrar agora
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
