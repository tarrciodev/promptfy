"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
    X, 
    Sparkles, 
    Eye, 
    Pencil, 
    Copy, 
    Save, 
    Loader2, 
    Lightbulb 
} from "lucide-react";
import { createPortal } from "react-dom";
import { toast } from "sonner";
import PromptEditor from "@/components/PromptEditor";
import { SavedPrompt } from "@/lib/services/prompt-service";
import { usePrompts } from "@/hooks/use-prompts";

export type ModalMode = "create" | "edit" | "view" | null;

interface PromptModalProps {
    mode: ModalMode;
    prompt: SavedPrompt | null;
    onClose: () => void;
}

export function PromptModal({ mode, prompt, onClose }: PromptModalProps) {
    const { createPrompt, updatePrompt, isCreating, isUpdating } = usePrompts();
    const [mounted, setMounted] = useState(false);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [content, setContent] = useState("");
    const nameRef = useRef<HTMLInputElement>(null);

    const [currentMode, setCurrentMode] = useState<ModalMode>(mode);

    useEffect(() => setMounted(true), []);

    useEffect(() => {
        if (mode) {
            setCurrentMode(mode);
            if (prompt) {
                setName(prompt.name);
                setDescription(prompt.description || "");
                setContent(prompt.content);
            } else {
                setName("");
                setDescription("");
                setContent("");
            }
        }
    }, [mode, prompt]);

    useEffect(() => {
        if (currentMode === "create" && mounted) {
            nameRef.current?.focus();
        }
    }, [currentMode, mounted]);

    const tips = [
        "Seja específico sobre o papel que a IA deve assumir.",
        "Forneça exemplos de entrada e saída desejada.",
        "Use delimitadores como ### ou \"\"\" para separar instruções de dados.",
        "Defina o tom de voz e o formato da resposta.",
    ];
    const [tip] = useState(() => tips[Math.floor(Math.random() * tips.length)]);

    if (!mounted || !mode) return null;

    const isViewOnly = currentMode === "view";
    const isEditable = currentMode === "create" || currentMode === "edit";
    const isSaving = isCreating || isUpdating;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (currentMode === "edit" && prompt) {
                await updatePrompt({ id: prompt.id, data: { name, description, content } });
            } else {
                await createPrompt({ name, description, content });
            }
            onClose();
        } catch (error) {
            // Error is handled by the hook/toast
        }
    };

    const switchToEdit = () => setCurrentMode("edit");

    const modalTitle =
        currentMode === "create"
            ? "Criar Instrução"
            : currentMode === "edit"
              ? "Editar Instrução"
              : "Visualizar Instrução";

    const modalSubtitle =
        currentMode === "create"
            ? "Molde o comportamento da IA"
            : currentMode === "edit"
              ? "Atualize seu prompt"
              : prompt?.name || "";

    return createPortal(
        <div
            className="fixed inset-0 z-9999 flex items-center justify-center"
            role="dialog"
            aria-modal="true"
        >
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-2xl animate-in fade-in duration-200"
                onClick={onClose}
            />

            <div className="relative w-full max-w-2xl mx-4 my-8 animate-in zoom-in-95 slide-in-from-bottom-3 fade-in duration-300 pointer-events-none">
                <div className="relative bg-linear-to-b from-[#0a1628] to-[#070e1a] rounded-3xl border border-white/8 shadow-[0_0_80px_rgba(6,182,212,0.08),0_30px_60px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col max-h-[90vh] pointer-events-auto">
                    <div className="absolute -top-20 -right-20 w-60 h-60 bg-cyan-500/8 blur-[80px] rounded-full pointer-events-none" />
                    <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-blue-500/6 blur-[80px] rounded-full pointer-events-none" />

                    <div className="relative z-10 flex items-center justify-between px-5 sm:px-7 pt-5 sm:pt-7 pb-4 sm:pb-5 border-b border-white/5">
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <div className="absolute inset-0 bg-cyan-400/25 blur-xl rounded-full scale-150" />
                                <div
                                    className={`relative h-12 w-12 flex items-center justify-center rounded-2xl border shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),0_0_20px_rgba(6,182,212,0.15)] ${
                                        isViewOnly
                                            ? "bg-linear-to-br from-slate-500/20 to-slate-600/20 border-slate-400/20"
                                            : "bg-linear-to-br from-cyan-500/25 to-blue-600/25 border-cyan-400/20"
                                    }`}
                                >
                                    {isViewOnly ? (
                                        <Eye className="h-5 w-5 text-slate-300" />
                                    ) : (
                                        <Sparkles className="h-5 w-5 text-cyan-400" />
                                    )}
                                </div>
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-white tracking-tight">
                                    {modalTitle}
                                </h2>
                                <p className="text-[11px] font-semibold text-cyan-400/50 uppercase tracking-[0.2em] mt-0.5 max-w-[200px] sm:max-w-xs truncate">
                                    {modalSubtitle}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            {prompt && isViewOnly && (
                                <button
                                    onClick={switchToEdit}
                                    className="h-9 px-3 flex items-center gap-2 rounded-xl text-xs font-semibold text-cyan-400 hover:bg-cyan-500/10 transition-all"
                                >
                                    <Pencil className="h-3.5 w-3.5" />
                                    <span className="hidden sm:inline">Editar</span>
                                </button>
                            )}
                            <button
                                onClick={onClose}
                                className="h-10 w-10 flex items-center justify-center rounded-xl text-slate-500 hover:text-white hover:bg-white/5 transition-all duration-200"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                    </div>

                    <form
                        onSubmit={isEditable ? handleSubmit : (e) => e.preventDefault()}
                        className="flex-1 overflow-hidden flex flex-col"
                    >
                        <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8 custom-scrollbar">
                            {isEditable ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="space-y-2.5">
                                        <label className="text-[11px] font-bold text-slate-400/80 uppercase tracking-widest">
                                            Nome <span className="text-cyan-400">*</span>
                                        </label>
                                        <input
                                            ref={nameRef}
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="Ex: Dev Front-end Sênior"
                                            required
                                            className="w-full h-12 px-4 rounded-xl bg-white/4 border border-white/8 text-white text-sm placeholder:text-slate-600 outline-none transition-all duration-300 focus:bg-white/6 focus:border-cyan-500/40 focus:shadow-[0_0_0_3px_rgba(6,182,212,0.08),inset_0_1px_2px_rgba(0,0,0,0.2)]"
                                        />
                                    </div>
                                    <div className="space-y-2.5">
                                        <label className="text-[11px] font-bold text-slate-400/80 uppercase tracking-widest">
                                            Descrição
                                        </label>
                                        <input
                                            value={description}
                                            onChange={(e) => setDescription(e.target.value)}
                                            placeholder="O que esta instrução faz?"
                                            className="w-full h-12 px-4 rounded-xl bg-white/4 border border-white/8 text-white text-sm placeholder:text-slate-600 outline-none transition-all duration-300 focus:bg-white/6 focus:border-cyan-500/40 focus:shadow-[0_0_0_3px_rgba(6,182,212,0.08),inset_0_1px_2px_rgba(0,0,0,0.2)]"
                                        />
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-1">
                                    {description && (
                                        <p className="text-sm text-slate-400">
                                            {description}
                                        </p>
                                    )}
                                </div>
                            )}

                            <div className="space-y-2.5">
                                {isEditable && (
                                    <label className="text-[11px] font-bold text-slate-400/80 uppercase tracking-widest">
                                        Conteúdo do Prompt <span className="text-cyan-400">*</span>
                                    </label>
                                )}
                                <PromptEditor
                                    content={content}
                                    onChange={setContent}
                                    editable={isEditable}
                                    placeholder="Escreva seu prompt aqui..."
                                />

                                {isEditable && (
                                    <div className="flex items-start gap-2 px-1">
                                        <Lightbulb className="h-3 w-3 text-amber-500/40 mt-0.5 shrink-0" />
                                        <p className="text-[11px] text-slate-600 leading-relaxed">
                                            <span className="text-amber-500/60 font-semibold">Dica:</span> {tip}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="relative z-10 flex items-center justify-end px-5 sm:px-7 py-5 border-t border-white/5 bg-slate-900/40">
                            <div className="flex items-center gap-3">
                                {isViewOnly ? (
                                    <>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const tmp = document.createElement("div");
                                                tmp.innerHTML = content;
                                                navigator.clipboard.writeText(
                                                    tmp.textContent || tmp.innerText || ""
                                                );
                                                toast.success("Copiado!");
                                            }}
                                            className="h-11 px-4 sm:px-5 rounded-xl text-xs sm:text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-all flex items-center gap-2"
                                        >
                                            <Copy className="h-4 w-4" />
                                            <span className="hidden sm:inline">Copiar texto</span>
                                            <span className="sm:hidden">Copiar</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={onClose}
                                            className="h-11 px-6 rounded-xl text-sm font-bold text-white bg-white/10 hover:bg-white/15 border border-white/10 transition-all"
                                        >
                                            Fechar
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <button
                                            type="button"
                                            onClick={onClose}
                                            className="h-11 px-5 rounded-xl text-sm font-semibold text-slate-400 hover:text-white hover:bg-white/5 transition-all duration-200"
                                        >
                                            Cancelar
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={isSaving || !name.trim() || !content.trim()}
                                            className="group/save relative h-11 px-6 sm:px-7 rounded-xl text-sm font-bold text-white overflow-hidden transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed bg-linear-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 shadow-[0_0_25px_rgba(6,182,212,0.25)]"
                                        >
                                            <span className="relative z-10 flex items-center gap-2">
                                                {isSaving ? (
                                                    <Loader2 className="h-4 w-4 animate-spin" />
                                                ) : (
                                                    <Save className="h-4 w-4" />
                                                )}
                                                {currentMode === "edit" ? "Salvar" : "Criar"}
                                            </span>
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>,
        document.body
    );
}
