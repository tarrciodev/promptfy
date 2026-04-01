"use client";

import React, { useState } from "react";
import { 
    Bookmark, 
    Plus, 
    SearchX, 
    Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrompts } from "@/hooks/use-prompts";
import { PromptCard } from "@/components/prompts/PromptCard";
import { PromptModal, ModalMode } from "@/components/prompts/PromptModal";
import { DeletePromptModal } from "@/components/prompts/DeletePromptModal";
import { SavedPrompt } from "@/lib/services/prompt-service";

export default function PromptsPage() {
    const { 
        prompts, 
        isLoading, 
        deletePrompt, 
        isDeleting 
    } = usePrompts();

    const [modalMode, setModalMode] = useState<ModalMode>(null);
    const [selectedPrompt, setSelectedPrompt] = useState<SavedPrompt | null>(null);
    const [promptToDelete, setPromptToDelete] = useState<SavedPrompt | null>(null);

    const openCreate = () => {
        setSelectedPrompt(null);
        setModalMode("create");
    };

    const openView = (prompt: SavedPrompt) => {
        setSelectedPrompt(prompt);
        setModalMode("view");
    };

    const openEdit = (prompt: SavedPrompt) => {
        setSelectedPrompt(prompt);
        setModalMode("edit");
    };

    const closeModal = () => {
        setModalMode(null);
        setSelectedPrompt(null);
    };

    const handleDeleteConfirm = async () => {
        if (!promptToDelete) return;
        await deletePrompt(promptToDelete.id);
        setPromptToDelete(null);
    };

    return (
        <div className="flex flex-col min-h-screen relative z-10 w-full bg-slate-950">
            {/* Header */}
            <header className="flex h-16 md:h-20 items-center justify-between px-4 md:px-8 border-b border-white/5 bg-slate-950/40 backdrop-blur-3xl sticky top-0 z-50">
                <div className="flex items-center gap-4">
                    <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-linear-to-tr from-cyan-500/20 to-blue-500/20 text-cyan-400 border border-cyan-500/30">
                        <Bookmark className="h-5 w-5" />
                    </div>
                    <div>
                        <h1 className="text-lg sm:text-2xl font-bold text-white tracking-tight">
                            Meus Prompts
                        </h1>
                        <p className="text-[10px] sm:text-sm text-cyan-500/70 font-medium uppercase tracking-widest hidden sm:block">
                            Seu cofre pessoal de IA
                        </p>
                    </div>
                </div>
                <Button
                    onClick={openCreate}
                    className="bg-cyan-600 hover:bg-cyan-500 text-white shadow-[0_0_15px_rgba(6,182,212,0.15)] border-none rounded-xl font-bold px-4 sm:px-6 text-xs sm:text-sm"
                >
                    <Plus className="h-4 w-4 mr-1 sm:mr-2" /> Novo <span className="hidden sm:inline">Prompt</span>
                </Button>
            </header>

            {/* Modals */}
            <PromptModal
                mode={modalMode}
                prompt={selectedPrompt}
                onClose={closeModal}
            />

            {promptToDelete && (
                <DeletePromptModal
                    prompt={promptToDelete}
                    onClose={() => setPromptToDelete(null)}
                    onConfirm={handleDeleteConfirm}
                    isDeleting={isDeleting}
                />
            )}

            <div className="p-4 md:p-8 space-y-8 md:space-y-12 max-w-7xl mx-auto w-full">
                <section>
                    {isLoading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[1, 2, 3, 4, 5, 6].map((i) => (
                                <div key={i} className="flex flex-col h-[320px] p-6 rounded-3xl bg-[#0a1628]/40 border border-white/5 animate-pulse">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="h-6 bg-white/5 rounded-lg w-24"></div>
                                        <div className="h-4 bg-white/5 rounded-lg w-16"></div>
                                    </div>
                                    <div className="h-6 bg-white/10 rounded-lg w-3/4 mb-3"></div>
                                    <div className="h-4 bg-white/5 rounded-lg w-full mb-2"></div>
                                    <div className="h-4 bg-white/5 rounded-lg w-5/6 mb-5"></div>
                                    <div className="mt-auto h-24 bg-white/5 rounded-xl border border-white/2"></div>
                                </div>
                            ))}
                        </div>
                    ) : prompts.length === 0 ? (
                        <div className="flex flex-col items-center justify-center p-12 bg-slate-900/20 rounded-3xl border border-white/5 border-dashed text-center">
                             <div className="h-20 w-20 rounded-3xl bg-slate-900/50 flex items-center justify-center mb-6 border border-white/5 shadow-inner">
                                <SearchX className="h-10 w-10 text-slate-500" />
                            </div>
                            <h3 className="text-xl font-bold text-white">Nenhum prompt encontrado</h3>
                            <p className="text-slate-400 mt-2 max-w-md mx-auto">
                                Você ainda não salvou nenhum comando no seu cofre. Comece criando um novo para otimizar seu fluxo.
                            </p>
                            <Button
                                onClick={openCreate}
                                className="mt-8 bg-cyan-600/10 hover:bg-cyan-600/20 text-cyan-400 border border-cyan-500/20 rounded-2xl px-8 h-12 font-bold transition-all"
                            >
                                <Plus className="h-4 w-4 mr-2" />
                                Criar Primeiro Prompt
                            </Button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {prompts.map((p) => (
                                <PromptCard 
                                    key={p.id}
                                    prompt={p}
                                    onView={openView}
                                    onEdit={openEdit}
                                    onDelete={setPromptToDelete}
                                />
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}
