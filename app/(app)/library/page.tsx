"use client";

import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useFetchTechniques } from "@/hooks/useFetchTechniques";
import {
    ArrowRight,
    CheckCircle2,
    Code2,
    Database,
    GitBranch,
    Layers,
    MessageSquare,
    RefreshCw,
    Search,
    User,
    Zap,
} from "lucide-react";
import Link from "next/link";

const iconMap: Record<string, any> = {
    "zero-shot": MessageSquare,
    "few-shot": Zap,
    "follow-up": MessageSquare,
    "meta-prompt": Code2,
    refinamento: Search,
    "verificacao-cognitiva": CheckCircle2,
    persona: User,
    "role-prompting": User,
    ancoragem: Database,
    "chain-of-thought": GitBranch,
    "dois-passos": Layers,
    layering: Layers,
    "self-consistency": RefreshCw,
    iterative: RefreshCw,
};

export default function LibraryPage() {
    const { data: techniques, isLoading } = useFetchTechniques();

    return (
        <div className='flex flex-col min-h-screen relative z-10'>
            {/* Header Pro Max */}
            <header className='flex h-16 md:h-20 items-center justify-between px-4 md:px-8 border-b border-white/5 bg-slate-950/40 backdrop-blur-3xl sticky top-0 z-50'>
                <div className='flex items-center gap-4 flex-1 max-w-md'>
                    <div className='relative w-full group'>
                        <Search className='absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors' />
                        <Input
                            placeholder='Buscar 14 técnicas de engenharia...'
                            className='pl-10 h-11 bg-slate-900/50 border-white/10 rounded-xl text-white placeholder:text-slate-500 focus-visible:ring-1 focus-visible:ring-cyan-500/50 focus-visible:border-cyan-500/50 transition-all'
                        />
                    </div>
                </div>
            </header>

            <div className='p-4 md:p-8 space-y-8 md:space-y-12 max-w-7xl mx-auto w-full'>
                {/* Hero Section */}
                <section className='relative rounded-[2.5rem] overflow-hidden bg-slate-900/40 backdrop-blur-lg border border-white/5 text-white p-8 md:p-16 min-h-[350px] md:min-h-[450px] flex items-center shadow-2xl'>
                    <div className='absolute inset-0 bg-gradient-to-br from-cyan-600/10 via-transparent to-transparent opacity-80' />
                    <div className='absolute right-[-10%] top-[-20%] w-[600px] h-[600px] bg-blue-600/20 blur-[120px] rounded-full mix-blend-screen pointer-events-none' />

                    <div className='relative z-10 max-w-3xl space-y-6 md:space-y-8'>
                        <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-950/50 border border-cyan-500/20 backdrop-blur-md shadow-[0_0_15px_rgba(6,182,212,0.1)]'>
                            <Badge
                                variant='outline'
                                className='text-cyan-400 border-none bg-transparent p-0 h-auto uppercase text-[10px] sm:text-xs font-bold tracking-widest'
                            >
                                Acervo Oficial
                            </Badge>
                            <div className='w-1 h-1 rounded-full bg-cyan-500/50' />
                            <span className='text-[10px] sm:text-xs font-medium text-cyan-200/60 uppercase tracking-widest'>
                                v1.0.0
                            </span>
                        </div>

                        <h1 className='text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] md:leading-[1.05] text-white'>
                            Domine a <br className='hidden md:block' />
                            <span className='text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 drop-shadow-[0_0_20px_rgba(6,182,212,0.3)]'>
                                Arte da Comunicação
                            </span>{" "}
                            <br className='hidden md:block' />
                            <span className='text-slate-300'>com IA</span>
                        </h1>

                        <p className='text-base md:text-xl text-slate-400 max-w-xl leading-relaxed font-medium'>
                            Prompt Engineering é a ponte entre a intenção humana e a execução da máquina. Explore as 14 técnicas padrão da indústria.
                        </p>
                    </div>
                </section>

                {/* Techniques Grid */}
                <section className='space-y-8'>
                    <div className='flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/5 pb-4'>
                        <div>
                            <h2 className='text-2xl md:text-3xl font-bold tracking-tight text-white mb-2 flex items-center gap-3'>
                                Biblioteca de Fundamentos
                            </h2>
                            <p className='text-sm md:text-base text-slate-400'>
                                Selecione uma técnica para aprender e testá-la no ambiente isolado.
                            </p>
                        </div>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
                        {isLoading
                            ? Array.from({ length: 8 }).map((_, i) => (
                                  <Card
                                      key={`skeleton-${i}`}
                                      className='animate-pulse bg-slate-900/50 h-64 rounded-3xl border-white/5'
                                  />
                              ))
                            : techniques?.map((tech) => {
                                  const Icon = iconMap[tech.id] || Zap;
                                  return (
                                      <Link href={`/playground?load_tech=${tech.id}`} key={tech.id} className="block group">
                                          <Card
                                              className='relative h-full overflow-hidden rounded-3xl border border-white/5 bg-slate-900/40 backdrop-blur-xl hover:bg-slate-900/60 transition-all duration-500 hover:-translate-y-2 hover:border-cyan-500/30 hover:shadow-[0_10px_40px_-10px_rgba(6,182,212,0.15)] flex flex-col justify-between'
                                          >
                                              {/* Glow de Injeção no Hover */}
                                              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-3xl group-hover:bg-cyan-500/20 transition-all duration-500 pointer-events-none" />

                                              <CardHeader className='pb-4 relative z-10'>
                                                  <div className='h-14 w-14 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 flex items-center justify-center mb-5 group-hover:border-cyan-500/50 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all duration-300'>
                                                      <Icon className='h-6 w-6 text-cyan-400' />
                                                  </div>
                                                  <CardTitle className='text-xl font-bold text-white group-hover:text-cyan-100 transition-colors'>
                                                      {tech.name}
                                                  </CardTitle>
                                                  <CardDescription className='line-clamp-3 text-sm leading-relaxed text-slate-400 mt-3'>
                                                      {tech.description}
                                                  </CardDescription>
                                              </CardHeader>
                                              <CardFooter className='pt-6 relative z-10 border-t border-white/5 mt-auto'>
                                                  <div
                                                      className='text-sm font-bold text-cyan-400 flex items-center gap-2 group/link'
                                                  >
                                                      Acessar Módulo
                                                      <ArrowRight className='h-4 w-4 transition-transform group-hover:translate-x-1.5' />
                                                  </div>
                                              </CardFooter>
                                              {tech.id === "self-consistency" && (
                                                  <Badge className='absolute top-5 right-5 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 text-cyan-300 border border-cyan-500/30 text-[9px] px-2.5 py-0.5 rounded-full font-bold tracking-widest backdrop-blur-md shadow-lg shadow-cyan-900/20'>
                                                      AVANÇADO
                                                  </Badge>
                                              )}
                                          </Card>
                                      </Link>
                                  );
                              })}
                    </div>
                </section>
            </div>
        </div>
    );
}
