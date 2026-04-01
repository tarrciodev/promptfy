"use client";

import React, { useState, useEffect } from "react";
import { 
    Save, 
    X, 
    Sparkles, 
    Loader2 
} from "lucide-react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface SavePromptDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (name: string, description: string) => Promise<boolean>;
    isSaving: boolean;
    initialName?: string;
    initialDescription?: string;
}

export function SavePromptDialog({
    isOpen,
    onClose,
    onSave,
    isSaving,
    initialName = "",
    initialDescription = "",
}: SavePromptDialogProps) {
    const [name, setName] = useState(initialName);
    const [description, setDescription] = useState(initialDescription);
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);

    useEffect(() => {
        if (isOpen) {
            setName(initialName);
            setDescription(initialDescription);
        }
    }, [isOpen, initialName, initialDescription]);

    if (!mounted || !isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const success = await onSave(name, description);
        if (success) {
            onClose();
        }
    };

    return createPortal(
        <div
            className='fixed inset-0 z-9999 flex items-center justify-center p-4'
            role='dialog'
            aria-modal='true'
        >
            <div
                className='absolute inset-0 bg-black/80 backdrop-blur-2xl animate-in fade-in duration-300'
                onClick={onClose}
            />

            <div className='relative w-full max-w-lg animate-in zoom-in-95 slide-in-from-bottom-5 fade-in duration-400'>
                <div className='bg-linear-to-b from-slate-900 to-slate-950 rounded-[2.5rem] border border-white/10 shadow-[0_0_80px_rgba(6,182,212,0.15)] overflow-hidden'>
                    <div className='p-8 space-y-8'>
                        <div className='flex items-center justify-between'>
                            <div className='flex items-center gap-4'>
                                <div className='h-12 w-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.2)]'>
                                    <Sparkles className='h-6 w-6' />
                                </div>
                                <div>
                                    <h2 className='text-2xl font-black text-white tracking-tight'>
                                        Salvar Prompt
                                    </h2>
                                    <p className='text-cyan-400/50 text-[10px] font-bold uppercase tracking-widest mt-1'>
                                        Adicionar ao seu cofre
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={onClose}
                                className='h-10 w-10 flex items-center justify-center rounded-xl text-slate-500 hover:text-white hover:bg-white/5 transition-all'
                            >
                                <X className='h-5 w-5' />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className='space-y-6'>
                            <div className='space-y-2'>
                                <label className='text-xs font-bold text-slate-400 uppercase tracking-widest pl-1'>
                                    Nome do Prompt
                                </label>
                                <Input
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder='Ex: Tradutor de SQL para Inglês'
                                    required
                                    className='h-12 bg-white/5 border-white/10 rounded-2xl focus:border-cyan-500/50 focus:ring-cyan-500/20 placeholder:text-slate-600'
                                />
                            </div>

                            <div className='space-y-2'>
                                <label className='text-xs font-bold text-slate-400 uppercase tracking-widest pl-1'>
                                    Breve Descrição
                                </label>
                                <Textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder='Para que serve este prompt?'
                                    className='bg-white/5 border-white/10 rounded-2xl focus:border-cyan-500/50 focus:ring-cyan-500/20 placeholder:text-slate-600 resize-none'
                                    rows={3}
                                />
                            </div>

                            <div className='flex gap-3 pt-2'>
                                <Button
                                    type='button'
                                    variant='ghost'
                                    onClick={onClose}
                                    className='flex-1 h-12 rounded-2xl text-slate-400 hover:text-white hover:bg-white/5 font-bold'
                                >
                                    Cancelar
                                </Button>
                                <Button
                                    type='submit'
                                    disabled={isSaving || !name}
                                    className='flex-2 h-12 rounded-2xl bg-linear-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-black shadow-[0_0_30px_rgba(6,182,212,0.3)] border-none'
                                >
                                    {isSaving ? (
                                        <Loader2 className='h-5 w-5 animate-spin mr-2' />
                                    ) : (
                                        <Save className='h-5 w-5 mr-2' />
                                    )}
                                    Salvar no Cofre
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
}
