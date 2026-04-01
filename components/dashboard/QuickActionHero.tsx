"use client";

import React from "react";
import { Plus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";

export function QuickActionHero() {
    return (
        <Card className="col-span-1 md:col-span-2 group overflow-hidden border-white/10 bg-slate-900/50 backdrop-blur-xl hover:bg-slate-900/70 transition-all rounded-3xl relative min-h-[220px]">
            {/* Hover Sweep */}
            <div className="absolute inset-0 bg-linear-to-r from-transparent via-cyan-400/5 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]" />
            
            <CardHeader className="relative z-10 space-y-4 pt-6 sm:pt-8 h-full flex flex-col justify-center">
                <div className="space-y-2">
                    <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Crie seu Próximo Prompt</h2>
                    <p className="text-sm text-slate-400">Laboratório isolado para comandos de IA de alta performance.</p>
                </div>
                <Button asChild className="w-full sm:w-auto h-11 sm:h-12 px-8 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold transition-all">
                    <Link href="/playground">
                        <Plus className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                        Abrir Playground
                    </Link>
                </Button>
            </CardHeader>
        </Card>
    );
}
