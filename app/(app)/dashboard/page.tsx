"use client";

import React, { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { usePrompts } from "@/hooks/use-prompts";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { QuickActionHero } from "@/components/dashboard/QuickActionHero";
import { DashboardStats } from "@/components/dashboard/DashboardStats";
import { RecentPromptsGrid } from "@/components/dashboard/RecentPromptsGrid";

export default function DashboardPage() {
    const { user, logout, isLoading: isAuthLoading } = useAuth();
    const { 
        prompts, 
        isLoading: isPromptsLoading, 
        deletePrompt 
    } = usePrompts(user?.id);
    
    const [searchQuery, setSearchQuery] = useState("");

    const isLoading = isAuthLoading || isPromptsLoading;

    if (isLoading) {
        return (
            <div className="relative z-10 flex flex-col w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
                <header className="flex items-center justify-between pb-8 mb-8 border-b border-white/5">
                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-2xl bg-[#0a1628]/60" />
                        <div className="space-y-2">
                            <div className="h-6 w-48 bg-white/10 rounded-lg" />
                            <div className="h-4 w-64 bg-white/5 rounded-lg" />
                        </div>
                    </div>
                </header>

                <main className="flex-1 space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <div className="col-span-1 md:col-span-2 h-[220px] bg-[#0a1628]/40 rounded-3xl border border-white/5" />
                        <div className="col-span-1 md:col-span-2 grid grid-cols-2 gap-6">
                            <div className="h-[220px] bg-[#0a1628]/40 rounded-3xl border border-white/5" />
                            <div className="h-[220px] bg-[#0a1628]/40 rounded-3xl border border-white/5" />
                        </div>
                    </div>

                    <section className="space-y-6 pt-6">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="h-7 w-48 bg-white/10 rounded-lg" />
                            <div className="h-11 w-full sm:w-[300px] bg-[#0a1628]/40 rounded-xl border border-white/5" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex flex-col h-[280px] p-6 rounded-3xl bg-[#0a1628]/40 border border-white/5">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="h-6 bg-white/5 rounded-lg w-24"></div>
                                        <div className="h-8 w-8 bg-white/5 rounded-full"></div>
                                    </div>
                                    <div className="h-6 bg-white/10 rounded-lg w-3/4 mb-3"></div>
                                    <div className="h-3 bg-white/5 rounded-lg w-full mb-2"></div>
                                    <div className="h-3 bg-white/5 rounded-lg w-5/6 mb-5"></div>
                                    <div className="mt-auto h-20 bg-white/5 rounded-xl border border-white/2"></div>
                                </div>
                            ))}
                        </div>
                    </section>
                </main>
            </div>
        );
    }

    return (
        <div className="relative z-10 flex flex-col w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <DashboardHeader user={user} onLogout={logout} />

            <main className='flex-1 space-y-10'>
                <div className='grid grid-cols-1 md:grid-cols-4 gap-6'>
                    <QuickActionHero />
                    <DashboardStats promptsCount={Array.isArray(prompts) ? prompts.length : 0} />
                </div>

                <RecentPromptsGrid 
                    prompts={prompts} 
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    onDeletePrompt={(id) => {
                        if (confirm("Tem certeza que deseja excluir este prompt?")) {
                            deletePrompt(id);
                        }
                    }}
                />
            </main>
        </div>
    );
}
