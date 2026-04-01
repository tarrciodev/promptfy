"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    ArrowRight,
    Zap,
    LayoutDashboard,
    FileText,
    ShieldCheck,
    MessageSquare,
    ChevronRight,
    Star
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function LandingPage() {
    return (
        <div className='min-h-screen bg-[#020617] text-white selection:bg-primary/30'>
            {/* Minimalist Navbar */}
            <nav className='fixed top-0 w-full z-50 border-b border-white/5 bg-[#020617]/80 backdrop-blur-md px-6 md:px-12 h-16 md:h-20 flex items-center justify-between'>
                <div className='flex items-center gap-2'>
                    <div className='w-8 h-8 rounded-lg bg-linear-to-br from-primary to-sky-400 flex items-center justify-center shadow-lg shadow-primary/20'>
                        <Zap className='w-5 h-5 text-white fill-white' />
                    </div>
                    <span className='text-xl font-bold tracking-tight'>Promptify</span>
                </div>
                <div className='hidden md:flex items-center gap-8 text-sm font-medium text-slate-300'>
                    <Link href='#features' className='hover:text-white transition-colors'>Recursos</Link>
                    <Link href='/blog' className='hover:text-white transition-colors'>Blog</Link>
                    <Link href='/library' className='hover:text-white transition-colors'>Biblioteca</Link>
                </div>
                <div className='flex items-center gap-2 sm:gap-4'>
                    <Link href='/login'>
                        <Button variant='ghost' className='text-slate-300 hover:text-white hover:bg-white/5 font-medium rounded-full px-3 sm:px-5 text-sm sm:text-base'>
                            Entrar
                        </Button>
                    </Link>
                    <Link href='/signup'>
                        <Button className='bg-cyan-600 hover:bg-cyan-500 text-white rounded-full px-4 sm:px-6 font-bold shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all border border-cyan-500/30 text-xs sm:text-sm'>
                            Começar
                        </Button>
                    </Link>
                </div>
            </nav>

            <main className='pt-20'>
                {/* Hero Section */}
                <section className='relative px-6 md:px-12 pt-20 pb-32 overflow-hidden'>
                    {/* Background Blobs */}
                    <div className='absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none' />
                    <div className='absolute top-40 right-[-10%] w-[400px] h-[400px] bg-sky-500/10 rounded-full blur-[100px] pointer-events-none' />

                    <div className='max-w-6xl mx-auto text-center space-y-10 relative z-10'>

                        <motion.h1 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className='text-4xl sm:text-5xl md:text-8xl font-black tracking-tight leading-[1.1] md:leading-[1.05]'
                        >
                            Domine a Era da <br />
                            <span className='bg-clip-text text-transparent bg-linear-to-r from-primary via-sky-400 to-primary animate-gradient'>Comunicação com IA</span>
                        </motion.h1>

                        <motion.p 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className='text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-medium'
                        >
                            A plataforma definitiva para engenharia de prompts. Crie, teste e gerencie seus modelos com a velocidade e precisão do Gemini 3 Flash.
                        </motion.p>

                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className='flex flex-col md:flex-row items-center justify-center gap-6 pt-6'
                        >
                            <Link href='/signup'>
                                <Button size='lg' className='h-14 px-10 text-lg font-extrabold tracking-wide rounded-full bg-linear-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-[0_0_30px_rgba(6,182,212,0.35)] hover:shadow-[0_0_40px_rgba(6,182,212,0.5)] border border-white/10 group transition-all duration-300'>
                                    Criar Conta Grátis
                                    <ArrowRight className='ml-2 w-5 h-5 transition-transform group-hover:translate-x-1.5' />
                                </Button>
                            </Link>
                            <Link href='/library'>
                                <Button size='lg' variant='outline' className='h-14 px-10 text-lg font-bold tracking-wide rounded-full border border-white/10 bg-white/5 hover:bg-white/15 hover:border-white/20 text-slate-200 transition-all duration-300 backdrop-blur-md ring-1 ring-white/5 hover:ring-white/10'>
                                    Ver Biblioteca
                                </Button>
                            </Link>
                        </motion.div>
                    </div>
                </section>

                {/* Features Section */}
                <section id='features' className='px-6 md:px-12 py-32 bg-[#020617] border-t border-white/5'>
                    <div className='max-w-6xl mx-auto'>
                        <div className='text-center space-y-4 mb-20'>
                            <h2 className='text-3xl md:text-5xl font-bold'>Tudo o que você precisa</h2>
                            <p className='text-slate-400 max-w-xl mx-auto'>Ferramentas profissionais para levar seus prompts ao próximo nível.</p>
                        </div>

                        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                            {/* Feature 1 */}
                            <div className='group p-8 rounded-[2rem] bg-white/5 border border-white/10 hover:border-primary/50 transition-all duration-300'>
                                <div className='w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform'>
                                    <MessageSquare className='w-7 h-7' />
                                </div>
                                <h3 className='text-xl font-bold mb-3'>Playground de Testes</h3>
                                <p className='text-slate-400 text-sm leading-relaxed mb-6'>
                                    Experimente 14 técnicas de alto nível no nosso ambiente interativo. Veja resultados em tempo real.
                                </p>
                                <Link href='/playground' className='text-primary text-sm font-semibold flex items-center gap-2 hover:gap-3 transition-all'>
                                    Abrir Playground <ChevronRight className='w-4 h-4' />
                                </Link>
                            </div>

                            {/* Feature 2 */}
                            <div className='group p-8 rounded-[2rem] bg-white/5 border border-white/10 hover:border-primary/50 transition-all duration-300'>
                                <div className='w-14 h-14 rounded-2xl bg-sky-500/10 flex items-center justify-center text-sky-400 mb-6 group-hover:scale-110 transition-transform'>
                                    <LayoutDashboard className='w-7 h-7' />
                                </div>
                                <h3 className='text-xl font-bold mb-3'>Dashboard Pessoal</h3>
                                <p className='text-slate-400 text-sm leading-relaxed mb-6'>
                                    Salve seus melhores prompts em uma biblioteca privada organizada. Acesse de qualquer lugar.
                                </p>
                                <Link href='/dashboard' className='text-sky-400 text-sm font-semibold flex items-center gap-2 hover:gap-3 transition-all'>
                                    Ir para o Dashboard <ChevronRight className='w-4 h-4' />
                                </Link>
                            </div>

                            {/* Feature 3 */}
                            <div className='group p-8 rounded-[2rem] bg-white/5 border border-white/10 hover:border-primary/50 transition-all duration-300'>
                                <div className='w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-transform'>
                                    <FileText className='w-7 h-7' />
                                </div>
                                <h3 className='text-xl font-bold mb-3'>Blog & Academy</h3>
                                <p className='text-slate-400 text-sm leading-relaxed mb-6'>
                                    Aprenda com artigos e tutoriais profundos sobre as últimas tendências em Inteligência Artificial.
                                </p>
                                <Link href='/blog' className='text-indigo-400 text-sm font-semibold flex items-center gap-2 hover:gap-3 transition-all'>
                                    Explorar Blog <ChevronRight className='w-4 h-4' />
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Dashboard Preview Section (Simplified) */}
                <section className='px-6 md:px-12 py-32'>
                    <div className='max-w-6xl mx-auto rounded-[3rem] bg-linear-to-br from-primary/20 via-sky-500/5 to-transparent border border-white/10 p-8 md:p-20 overflow-hidden relative'>
                        <div className='absolute top-[-20%] right-[-10%] w-[400px] h-[400px] bg-primary/20 rounded-full blur-[100px] pointer-events-none' />
                        
                        <div className='grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10'>
                            <div className='space-y-8'>
                                <div className='space-y-4'>
                                    <Badge className='bg-primary/20 text-primary border-none text-[10px] uppercase font-bold tracking-wider'>Productivity</Badge>
                                    <h2 className='text-3xl md:text-6xl font-bold leading-tight'>Seu Workspace de <br className="hidden sm:block" /> Inteligência</h2>
                                </div>
                                <div className='space-y-6'>
                                    <div className='flex gap-4'>
                                        <div className='shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary'>
                                            <ShieldCheck className='w-4 h-4' />
                                        </div>
                                        <div>
                                            <h4 className='font-bold mb-1'>Segurança & Privacidade</h4>
                                            <p className='text-slate-400 text-sm'>Seus prompts são armazenados com criptografia e acesso restrito.</p>
                                        </div>
                                    </div>
                                    <div className='flex gap-4'>
                                        <div className='shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary'>
                                            <Zap className='w-4 h-4' />
                                        </div>
                                        <div>
                                            <h4 className='font-bold mb-1'>Velocidade Ultra</h4>
                                            <p className='text-slate-400 text-sm'>Interface otimizada para quem trabalha rápido com IA.</p>
                                        </div>
                                    </div>
                                </div>
                                <Link href='/signup'>
                                    <Button className='rounded-full h-12 px-8'>Experimentar Agora</Button>
                                </Link>
                            </div>

                            <div className='relative mt-12 lg:mt-0'>
                                <div className='rounded-2xl border border-white/10 bg-[#020617]/50 backdrop-blur-xl shadow-2xl p-4 lg:rotate-2 hover:rotate-0 transition-transform duration-500'>
                                    <div className='flex items-center gap-2 mb-4 px-2'>
                                        <div className='w-3 h-3 rounded-full bg-red-500/50' />
                                        <div className='w-3 h-3 rounded-full bg-yellow-500/50' />
                                        <div className='w-3 h-3 rounded-full bg-green-500/50' />
                                    </div>
                                    <div className='space-y-3'>
                                        <div className='h-4 w-3/4 rounded bg-white/5' />
                                        <div className='h-4 w-1/2 rounded bg-white/5' />
                                        <div className='h-24 w-full rounded-xl bg-primary/10 border border-primary/20' />
                                        <div className='h-12 w-full rounded-xl bg-white/5' />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Simple Footer */}
            <footer className='px-6 md:px-12 py-12 border-t border-white/5 bg-[#020617]'>
                <div className='max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8'>
                    <div className='flex items-center gap-2 opacity-50'>
                        <Zap className='w-5 h-5 text-primary fill-primary' />
                        <span className='font-bold'>Promptify</span>
                    </div>
                    <div className='text-slate-500 text-sm font-medium'>
                        © 2026 Promptify Platform. Todos os direitos reservados.
                    </div>
                    <div className='flex gap-6 text-slate-500'>
                        <Link href='#' className='hover:text-white transition-colors capitalize'>Twitter</Link>
                        <Link href='#' className='hover:text-white transition-colors capitalize'>Github</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
