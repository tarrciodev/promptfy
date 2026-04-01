"use client";

import React from "react";
import { 
    Sparkles, 
    Trash2, 
    Clock 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SavedPrompt } from "@/lib/services/prompt-service";

interface PromptCardProps {
    prompt: SavedPrompt;
    onView: (prompt: SavedPrompt) => void;
    onEdit: (prompt: SavedPrompt) => void;
    onDelete: (prompt: SavedPrompt) => void;
}

export function PromptCard({ prompt, onView, onEdit, onDelete }: PromptCardProps) {
    return (
        <Card
            className="group relative flex flex-col h-[320px] rounded-[32px] border-white/10 bg-linear-to-b from-slate-900/80 to-slate-950/80 backdrop-blur-xl hover:border-cyan-500/30 transition-all duration-500 shadow-xl overflow-hidden"
        >
            <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-cyan-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <CardHeader className="flex flex-row items-center justify-between p-6 pb-2 space-y-0">
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-cyan-500/10 rounded-xl group-hover:scale-110 transition-transform">
                        <Sparkles className="h-4 w-4 text-cyan-400" />
                    </div>
                    <span className="text-[10px] font-bold text-cyan-400/50 uppercase tracking-widest">
                        Template
                    </span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-500 text-[10px] font-medium bg-white/5 py-1 px-2.5 rounded-full border border-white/5">
                    <Clock className="h-3 w-3" />
                    {new Date(prompt.updatedAt).toLocaleDateString()}
                </div>
            </CardHeader>
            
            <CardContent className="p-6 pt-2 flex-1">
                <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors line-clamp-1 mb-2">
                    {prompt.name}
                </h3>
                <p className="text-sm text-slate-400 line-clamp-2 leading-relaxed mb-4">
                    {prompt.description || "Sem descrição disponível."}
                </p>
                
                <div className="relative mt-auto">
                    <div className="h-24 w-full rounded-2xl bg-[#020617]/50 border border-white/5 p-3 overflow-hidden">
                        <div 
                            className="text-[11px] text-slate-500 font-mono leading-tight prose-invert opacity-60"
                            dangerouslySetInnerHTML={{ __html: prompt.content.substring(0, 150) + "..." }}
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-[#020617] to-transparent" />
                    </div>
                    <Badge className="absolute -bottom-2 -right-2 bg-slate-900 border-white/10 text-cyan-400 text-[9px] px-2 py-0">
                        AI READY
                    </Badge>
                </div>
            </CardContent>
            
            <div className="px-6 py-4 border-t border-white/5 bg-white/2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onView(prompt)}
                        className="h-9 px-3 rounded-xl hover:bg-cyan-500/10 text-cyan-400 text-xs font-semibold"
                    >
                        Ver
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEdit(prompt)}
                        className="h-9 px-3 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white text-xs font-semibold"
                    >
                        Editar
                    </Button>
                </div>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(prompt)}
                    className="h-9 w-9 p-0 rounded-xl hover:bg-red-500/10 text-slate-500 hover:text-red-500 transition-colors"
                >
                    <Trash2 className="h-4 w-4" />
                </Button>
            </div>
        </Card>
    );
}
