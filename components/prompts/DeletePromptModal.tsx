"use client";

import React, { useState, useEffect } from "react";
import { Trash2, Loader2 } from "lucide-react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/button";
import { SavedPrompt } from "@/lib/services/prompt-service";

interface DeletePromptModalProps {
    prompt: SavedPrompt;
    onClose: () => void;
    onConfirm: () => void;
    isDeleting: boolean;
}

export function DeletePromptModal({
    prompt,
    onClose,
    onConfirm,
    isDeleting,
}: DeletePromptModalProps) {
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    if (!mounted) return null;

    return createPortal(
        <div
            className="fixed inset-0 z-9999 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
        >
            <div className="absolute inset-0 bg-black/80 backdrop-blur-md animate-in fade-in duration-200" onClick={onClose} />
            
            <div className="relative w-full max-w-sm bg-linear-to-b from-[#0a1628] to-[#070e1a] rounded-3xl border border-white/8 shadow-[0_0_80px_rgba(6,182,212,0.08),0_30px_60px_rgba(0,0,0,0.5)] overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-3 fade-in duration-300">
                <div className="relative z-10 p-6 space-y-5">
                    <div className="flex gap-4">
                        <div className="h-10 w-10 shrink-0 flex items-center justify-center rounded-full bg-red-500/10 border border-red-500/20">
                            <Trash2 className="h-5 w-5 text-red-500" />
                        </div>
                        <div>
                            <h2 className="text-base font-bold text-white tracking-tight">Remover Prompt</h2>
                            <p className="text-sm text-slate-400 mt-1 leading-relaxed">
                                Tem certeza que deseja apagar <span className="text-white font-medium">"{prompt.name}"</span>?
                            </p>
                        </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                        <Button
                            variant="ghost"
                            onClick={onClose}
                            disabled={isDeleting}
                            className="h-10 rounded-xl text-slate-400 hover:text-white hover:bg-white/5"
                        >
                            Cancelar
                        </Button>
                        <Button
                            onClick={onConfirm}
                            disabled={isDeleting}
                            className="h-10 rounded-xl bg-red-500/20 text-red-500 hover:text-red-400 hover:bg-red-500/30 border border-red-500/30 font-medium"
                        >
                            {isDeleting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                            Sim, Remover
                        </Button>
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
}
