"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { 
    Zap, 
    Copy, 
    RefreshCw, 
    Play, 
    Loader2, 
    Code2, 
    Lightbulb,
    Save
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { usePlaygroundStore } from "@/store/usePlaygroundStore";
import { toast } from "sonner";

interface AIWorkspaceProps {
    isGenerating: boolean;
    onRun: () => void;
    onSaveClick: () => void;
}

export function AIWorkspace({ isGenerating, onRun, onSaveClick }: AIWorkspaceProps) {
    const { lastPrompt, lastResult, setLastPrompt } = usePlaygroundStore();

    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
        toast.success("Copiado para o seu clipboard!");
    };

    return (
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8 h-full animate-in fade-in-50 zoom-in-[0.98] duration-300'>
            {/* Input Column */}
            <div className='flex flex-col h-full space-y-6'>
                <div className='flex-1 bg-slate-900/40 backdrop-blur-xl rounded-[2rem] border border-white/5 shadow-2xl flex flex-col overflow-hidden'>
                    <div className='flex items-center justify-between px-8 py-6 border-b border-white/5 bg-slate-950/20'>
                        <div className='flex items-center gap-3'>
                            <Zap className='h-5 w-5 text-cyan-400' />
                            <h3 className='font-bold text-lg text-white'>
                                Seu Prompt
                            </h3>
                        </div>
                        <div className='flex items-center gap-2'>
                            <Button
                                variant='ghost'
                                size='sm'
                                onClick={() => setLastPrompt("")}
                                className='h-9 px-3 text-xs text-slate-400 hover:text-white rounded-xl'
                            >
                                <RefreshCw className='h-3.5 w-3.5 mr-2' />
                                Limpar
                            </Button>
                            <Button
                                variant='ghost'
                                size='sm'
                                onClick={() => handleCopy(lastPrompt)}
                                className='h-9 px-3 text-xs text-slate-400 hover:text-white rounded-xl'
                            >
                                <Copy className='h-3.5 w-3.5 mr-2' />
                                Copiar
                            </Button>
                        </div>
                    </div>
                    <div className='flex-1 relative group'>
                        <Textarea
                            value={lastPrompt}
                            onChange={(e) => setLastPrompt(e.target.value)}
                            placeholder='Digite ou modifique seu prompt aqui...'
                            className='h-full min-h-[350px] md:min-h-[450px] w-full bg-transparent border-0 focus-visible:ring-0 text-lg resize-none p-8 leading-relaxed selection:bg-cyan-500/30'
                        />
                        <div className='absolute bottom-6 right-8 flex items-center gap-2'>
                            <Button
                                onClick={onSaveClick}
                                variant="outline"
                                className="h-12 px-6 rounded-2xl bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 text-white font-bold"
                            >
                                <Save className="h-5 w-5 mr-2" />
                                Salvar
                            </Button>
                            <Button
                                onClick={onRun}
                                disabled={isGenerating || !lastPrompt}
                                className='h-12 px-8 rounded-2xl bg-linear-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-black shadow-[0_0_30px_rgba(6,182,212,0.3)] border-none transition-all hover:scale-105 active:scale-95 disabled:opacity-50 group/run'
                            >
                                {isGenerating ? (
                                    <Loader2 className='h-5 w-5 animate-spin' />
                                ) : (
                                    <>
                                        <Play className='h-5 w-5 mr-2 fill-current group-hover:scale-110' />
                                        Gerar Resultado
                                    </>
                                )}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Output Column */}
            <div className='flex flex-col h-full space-y-6'>
                <div className='flex-1 bg-slate-900/40 backdrop-blur-xl rounded-[2rem] border border-white/5 shadow-2xl flex flex-col overflow-hidden group/output'>
                    <div className='flex items-center justify-between px-8 py-6 border-b border-white/5 bg-slate-950/20'>
                        <div className='flex items-center gap-3'>
                            <div className='p-2 bg-purple-500/10 rounded-lg'>
                                <Code2 className='h-5 w-5 text-purple-400' />
                            </div>
                            <h3 className='font-bold text-lg text-white'>
                                Resultado da IA
                            </h3>
                        </div>
                        {lastResult && (
                            <Button
                                variant='ghost'
                                size='sm'
                                onClick={() => handleCopy(lastResult)}
                                className='h-9 px-3 text-xs text-slate-400 hover:text-white rounded-xl bg-white/5'
                            >
                                <Copy className='h-3.5 w-3.5 mr-2' />
                                Copiar Tudo
                            </Button>
                        )}
                    </div>
                    <div className='flex-1 p-8 overflow-y-auto custom-scrollbar relative'>
                        {isGenerating && !lastResult && (
                            <div className='absolute inset-0 flex flex-col items-center justify-center p-12 space-y-4 animate-in fade-in duration-500'>
                                <div className='relative'>
                                    <div className='h-16 w-16 rounded-full border-4 border-cyan-500/20 border-t-cyan-500 animate-spin' />
                                    <Zap className='h-6 w-6 text-cyan-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse' />
                                </div>
                                <div className='text-center'>
                                    <p className='text-cyan-400 font-black tracking-widest text-xs uppercase mb-2'>
                                        Processando
                                    </p>
                                    <p className='text-slate-400 text-sm font-medium'>
                                        Sua resposta está sendo moldada pela
                                        IA...
                                    </p>
                                </div>
                            </div>
                        )}
                        {!lastResult && !isGenerating && (
                            <div className='h-full flex flex-col items-center justify-center text-center p-12 space-y-6 opacity-30 group-hover/output:opacity-50 transition-opacity duration-500'>
                                <div className='h-20 w-20 rounded-3xl bg-slate-800 flex items-center justify-center'>
                                    <Lightbulb className='h-10 w-10 text-slate-500' />
                                </div>
                                <div className='space-y-2'>
                                    <p className='text-lg font-bold text-white'>
                                        Aguardando Instruções
                                    </p>
                                    <p className='text-sm text-slate-400 max-w-[250px]'>
                                        Configure seu prompt ao lado e clique
                                        em "Gerar Resultado" para ver a mágica
                                        acontecer.
                                    </p>
                                </div>
                            </div>
                        )}
                        {lastResult && (
                            <div className='prose prose-invert prose-cyan max-w-none animate-in fade-in slide-in-from-bottom-4 duration-500'>
                                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                    {lastResult}
                                </ReactMarkdown>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
