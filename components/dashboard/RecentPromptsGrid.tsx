"use client";

import React from "react";
import { Search, Plus, Play, Trash2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { SavedPrompt } from "@/lib/services/prompt-service";

interface RecentPromptsGridProps {
    prompts: SavedPrompt[];
    searchQuery: string;
    onSearchChange: (value: string) => void;
    onDeletePrompt: (id: string) => void;
}

export function RecentPromptsGrid({ 
    prompts = [], 
    searchQuery, 
    onSearchChange, 
    onDeletePrompt 
}: RecentPromptsGridProps) {
    const safePrompts = Array.isArray(prompts) ? prompts : [];
    
    const filteredPrompts = safePrompts.filter(p => 
        p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <section className='space-y-6 pt-6'>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h3 className="text-xl font-bold tracking-tight text-white border-l-4 border-cyan-500 pl-3">
                    Repositório Recente
                </h3>
                
                <div className="relative group w-full lg:min-w-[300px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                    <Input 
                        placeholder="Filtrar prompts..." 
                        className="h-10 sm:h-11 pl-10 bg-slate-900/50 border-white/10 rounded-xl text-white placeholder:text-slate-500 focus-visible:ring-1 focus-visible:ring-cyan-500/50 focus-visible:border-cyan-500/50 text-sm"
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                    />
                </div>
            </div>

            {filteredPrompts.length > 0 ? (
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                    {filteredPrompts.map((prompt) => (
                        <Card
                            key={prompt.id}
                            className='group flex flex-col justify-between overflow-hidden rounded-3xl border-white/10 bg-slate-900/60 backdrop-blur-xl hover:bg-slate-900/80 hover:border-cyan-500/30 hover:shadow-[0_0_30px_rgba(6,182,212,0.1)] transition-all duration-300'
                        >
                            <CardHeader className="pb-4">
                                <div className="flex justify-between items-start mb-4">
                                    <Badge variant="outline" className="border-cyan-500/30 text-cyan-400 bg-cyan-500/5 px-2.5 py-0.5 rounded-full font-semibold">
                                        Salvo
                                    </Badge>
                                    <Button 
                                        variant="ghost" 
                                        size="icon" 
                                        className="h-8 w-8 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-full transition-colors opacity-0 group-hover:opacity-100"
                                        onClick={() => onDeletePrompt(prompt.id)}
                                        title="Excluir"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                                <CardTitle className='text-lg font-bold text-white line-clamp-1 group-hover:text-cyan-100 transition-colors'>
                                    {prompt.name}
                                </CardTitle>
                                <CardDescription className='line-clamp-2 text-xs text-slate-400 mt-2'>
                                    {prompt.description || "Nenhuma descrição fornecida."}
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="pt-0 flex-1 flex flex-col justify-end space-y-4">
                                <div className="bg-slate-950/60 rounded-xl p-3 font-mono text-[11px] leading-relaxed text-slate-500 line-clamp-3 border border-white/5 shadow-inner">
                                    {prompt.content}
                                </div>
                                <Button
                                    asChild
                                    variant="secondary"
                                    className='w-full rounded-xl bg-white/5 hover:bg-cyan-600 hover:text-white border-none text-slate-300 transition-all font-medium h-10'
                                >
                                    <Link href={`/playground?load=${prompt.id}`}>
                                        <Play className='h-4 w-4 mr-2' />
                                        Abrir Workspace
                                    </Link>
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-24 text-slate-500 border border-dashed border-white/10 rounded-3xl bg-slate-900/20 backdrop-blur-sm">
                    <div className="p-4 bg-slate-800/50 rounded-2xl mb-4">
                        <Plus className="h-8 w-8 text-slate-400" />
                    </div>
                    <h4 className="text-lg font-bold text-slate-300 mb-1">Nenhum Registro Encontrado</h4>
                    <p className="text-sm text-slate-500 text-center max-w-sm">Você ainda não possui comandos de IA arquivados na sua coleção pessoal abstrata.</p>
                    <Button asChild variant="link" className="text-cyan-400 hover:text-cyan-300 mt-4 font-semibold">
                        <Link href="/playground">Começar Agora &rarr;</Link>
                    </Button>
                </div>
            )}
        </section>
    );
}
