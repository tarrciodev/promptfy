"use client";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Loader2, LockKeyhole, Mail, User, UserPlus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function SignupPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            toast.error("As senhas não coincidem.");
            return;
        }

        setIsLoading(true);

        try {
            const res = await fetch("/api/users/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    password: formData.password,
                }),
            });

            const data = await res.json();

            if (res.ok) {
                toast.success("Conta criada com sucesso! Faça login.");
                router.push("/login");
            } else {
                toast.error(data.errors?.[0]?.message || "Erro ao criar conta.");
            }
        } catch (error) {
            toast.error("Erro de conexão ao servidor.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className='flex min-h-screen items-center justify-center bg-[#020617] p-4 relative overflow-hidden'>
            {/* Background Effects */}
            <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-cyan-900/15 rounded-full blur-[150px] pointer-events-none' />
            <div className='absolute -top-[20%] -right-[10%] w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none' />

            <Card className='w-full max-w-md border-white/10 bg-[#020617]/60 backdrop-blur-2xl shadow-2xl relative z-10 rounded-[2rem] p-2 md:p-4'>
                <CardHeader className='space-y-3 text-center pb-8'>
                    <div className='mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-cyan-500/20 to-blue-500/20 text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.15)] ring-1 ring-white/10'>
                        <UserPlus className='h-8 w-8' />
                    </div>
                    <CardTitle className='text-3xl font-black tracking-tight text-white mb-1'>
                        Criar Conta
                    </CardTitle>
                    <CardDescription className='text-slate-400 font-medium text-base'>
                        Junte-se à comunidade Promptfy
                    </CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className='space-y-5'>
                        <div className='space-y-2.5'>
                            <Label htmlFor='name' className='text-slate-300 font-medium ml-1'>Nome Completo</Label>
                            <div className='relative group'>
                                <div className='absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-cyan-400'>
                                    <User className='h-5 w-5' />
                                </div>
                                <Input
                                    id='name'
                                    placeholder='Seu nome'
                                    type='text'
                                    className='pl-11 bg-black/40 border-white/10 text-white focus-visible:ring-1 focus-visible:ring-cyan-500 focus-visible:border-cyan-500/50 h-12 rounded-xl transition-all placeholder:text-slate-600'
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className='space-y-2.5'>
                            <Label htmlFor='email' className='text-slate-300 font-medium ml-1'>Email</Label>
                            <div className='relative group'>
                                <div className='absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-cyan-400'>
                                    <Mail className='h-5 w-5' />
                                </div>
                                <Input
                                    id='email'
                                    placeholder='seu@email.com'
                                    type='email'
                                    className='pl-11 bg-black/40 border-white/10 text-white focus-visible:ring-1 focus-visible:ring-cyan-500 focus-visible:border-cyan-500/50 h-12 rounded-xl transition-all placeholder:text-slate-600'
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className='space-y-2.5'>
                            <Label htmlFor='password' className='text-slate-300 font-medium ml-1'>Senha</Label>
                            <div className='relative group'>
                                <div className='absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-cyan-400'>
                                    <LockKeyhole className='h-5 w-5' />
                                </div>
                                <Input
                                    id='password'
                                    type='password'
                                    placeholder='••••••••'
                                    className='pl-11 bg-black/40 border-white/10 text-white focus-visible:ring-1 focus-visible:ring-cyan-500 focus-visible:border-cyan-500/50 h-12 rounded-xl transition-all placeholder:text-slate-600'
                                    required
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className='space-y-2.5'>
                            <Label htmlFor='confirmPassword' className='text-slate-300 font-medium ml-1'>Confirmar Senha</Label>
                            <div className='relative group'>
                                <div className='absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-cyan-400'>
                                    <LockKeyhole className='h-5 w-5' />
                                </div>
                                <Input
                                    id='confirmPassword'
                                    type='password'
                                    placeholder='••••••••'
                                    className='pl-11 bg-black/40 border-white/10 text-white focus-visible:ring-1 focus-visible:ring-cyan-500 focus-visible:border-cyan-500/50 h-12 rounded-xl transition-all placeholder:text-slate-600'
                                    required
                                    value={formData.confirmPassword}
                                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                />
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className='flex flex-col space-y-6 pt-4'>
                        <Button 
                            className='w-full h-12 text-[15px] font-bold tracking-wide rounded-xl bg-linear-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-[0_0_20px_rgba(6,182,212,0.25)] hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] border border-white/10 transition-all duration-300 hover:-translate-y-0.5' 
                            disabled={isLoading}
                        >
                            {isLoading ? <Loader2 className='mr-2 h-5 w-5 animate-spin' /> : "Criar sua conta"}
                        </Button>
                        <div className='text-center text-sm text-slate-400'>
                            Já tem uma conta?{" "}
                            <Link
                                href='/login'
                                className='font-semibold text-cyan-400 hover:text-cyan-300 transition-colors hover:underline underline-offset-4'
                            >
                                Entre aqui
                            </Link>
                        </div>
                    </CardFooter>
                </form>
            </Card>

            <Link
                href='/'
                className='fixed bottom-8 flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-white'
            >
                <ArrowLeft className='h-4 w-4' />
                Voltar para home
            </Link>
        </div>
    );
}
