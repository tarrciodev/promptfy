"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Info, Lightbulb, CheckCircle2, TrendingUp } from "lucide-react";
import { Technique } from "@/hooks/useFetchTechniques";

interface TechniqueExplanationProps {
    technique: Technique;
}

export function TechniqueExplanation({ technique }: TechniqueExplanationProps) {
    return (
        <div className='space-y-8 animate-in fade-in-50 zoom-in-[0.98] duration-300'>
            {/* O que é? */}
            <div className='bg-slate-900/40 backdrop-blur-xl rounded-[2rem] p-6 md:p-10 border border-white/5 shadow-2xl relative overflow-hidden'>
                <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-600/10 blur-[80px] rounded-full mix-blend-screen pointer-events-none" />
                <div className='space-y-6 relative z-10'>
                    <div className='flex items-center gap-3'>
                        <div className='h-10 w-10 sm:h-12 sm:w-12 rounded-2xl bg-linear-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.15)]'>
                            <Info className='h-5 w-5 sm:h-6 sm:w-6' />
                        </div>
                        <h3 className='font-extrabold text-xl sm:text-2xl tracking-tight text-white focus:outline-none'>
                            O que é?
                        </h3>
                    </div>
                    <div className='text-lg text-slate-300 leading-relaxed max-w-4xl'>
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                            {technique.description}
                        </ReactMarkdown>
                    </div>
                    <div className='flex items-start gap-4 p-5 rounded-2xl bg-cyan-950/30 border border-cyan-500/10'>
                        <Lightbulb className='h-5 w-5 text-cyan-400 shrink-0 mt-0.5' />
                        <p className='text-sm text-cyan-100/70 leading-relaxed font-medium'>
                            Esta técnica é fundamental para otimizar
                            a interação com modelos de linguagem,
                            permitindo resultados mais precisos e
                            alinhados com seus objetivos
                            específicos.
                        </p>
                    </div>
                </div>
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
                {/* Quando Usar */}
                <div className='bg-slate-900/40 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/5 shadow-2xl space-y-6'>
                    <div className='flex items-center gap-3'>
                        <Lightbulb className='h-5 w-5 text-cyan-400' />
                        <h3 className='font-bold text-xl text-white'>
                            Quando Usar
                        </h3>
                    </div>
                    <div className='grid grid-cols-1 gap-3'>
                        {technique.whenToUse.map((item, i) => (
                            <div
                                key={i}
                                className='flex items-start gap-3 p-4 rounded-xl bg-slate-950/50 border border-white/5'
                            >
                                <CheckCircle2 className='h-5 w-5 text-cyan-400 shrink-0 mt-0.5' />
                                <span className='text-sm text-slate-300 font-medium'>
                                    {item}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Vantagens */}
                <div className='bg-slate-900/40 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/5 shadow-2xl space-y-6'>
                    <div className='flex items-center gap-3'>
                        <TrendingUp className='h-5 w-5 text-cyan-400' />
                        <h3 className='font-bold text-xl text-white'>
                            Vantagens Chave
                        </h3>
                    </div>
                    <div className='grid grid-cols-1 gap-3'>
                        {technique.advantages.map((adv, i) => {
                            const [title, desc] = adv.split(": ");
                            return (
                                <div
                                    key={i}
                                    className='p-4 rounded-xl bg-slate-950/50 border border-white/5 flex items-start gap-3'
                                >
                                    <div className='h-8 w-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0'>
                                        <TrendingUp className='h-4 w-4' />
                                    </div>
                                    <div className='space-y-1'>
                                        <h4 className='font-bold text-sm text-cyan-50'>
                                            {title}
                                        </h4>
                                        <p className='text-xs text-slate-400 font-medium leading-relaxed'>
                                            {desc}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
