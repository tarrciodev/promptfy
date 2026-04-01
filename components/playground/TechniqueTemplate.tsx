"use client";

import React from "react";
import { Layout } from "lucide-react";
import { Technique } from "@/hooks/useFetchTechniques";

interface TechniqueTemplateProps {
    technique: Technique;
}

export function TechniqueTemplate({ technique }: TechniqueTemplateProps) {
    return (
        <div className='bg-slate-900/40 backdrop-blur-xl rounded-[2rem] p-6 md:p-8 border border-white/5 shadow-2xl space-y-6 animate-in fade-in-50 zoom-in-[0.98] duration-300'>
            <div className='flex items-center gap-3'>
                <Layout className='h-5 w-5 text-cyan-400' />
                <h3 className='font-bold text-xl text-white'>
                    Estrutura Base (Template Reutilizável)
                </h3>
            </div>
            <div className='p-6 rounded-2xl bg-slate-950 border border-dashed border-cyan-500/20 font-mono text-sm tracking-wide text-cyan-100 whitespace-pre-wrap overflow-x-auto selection:bg-cyan-500/30 relative'>
                <div className="absolute top-2 right-2 text-[10px] uppercase font-bold text-cyan-500/50">ESTRUTURA</div>
                <div className="pt-4">{technique.template}</div>
            </div>
        </div>
    );
}
