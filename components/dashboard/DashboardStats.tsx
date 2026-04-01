"use client";

import React from "react";
import { MessageSquare, BookOpen } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/card";

interface DashboardStatsProps {
    promptsCount: number;
}

export function DashboardStats({ promptsCount }: DashboardStatsProps) {
    return (
        <div className="col-span-1 md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <Card className="flex flex-col items-center justify-center p-6 border-white/10 bg-linear-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-3xl text-center shadow-lg hover:border-cyan-500/20 transition-all">
                <div className="p-3 bg-cyan-500/10 rounded-2xl mb-4 text-cyan-400 ring-1 ring-cyan-500/20">
                    <MessageSquare className="h-6 w-6" />
                </div>
                <div className="text-3xl font-extrabold text-white mb-1">{promptsCount}</div>
                <div className="text-xs font-semibold uppercase tracking-widest text-slate-500">Prompts Salvos</div>
            </Card>

            <Card className="flex flex-col items-center justify-center p-6 border-white/10 bg-linear-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-3xl text-center shadow-lg group hover:border-cyan-500/30 transition-all">
                <div className="p-3 bg-blue-500/10 rounded-2xl mb-4 text-blue-400 ring-1 ring-blue-500/20 group-hover:bg-blue-500/20 transition-all">
                    <BookOpen className="h-6 w-6" />
                </div>
                <div className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">Técnicas Aprendidas</div>
                <Link 
                    href="/blog" 
                    className="text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                    Ler Acervo &rarr;
                </Link>
            </Card>
        </div>
    );
}
