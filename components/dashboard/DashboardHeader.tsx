"use client";

import React from "react";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { User } from "@/hooks/use-auth";

interface DashboardHeaderProps {
    user: User | null;
    onLogout: () => void;
}

export function DashboardHeader({ user, onLogout }: DashboardHeaderProps) {
    return (
        <header className='flex items-center justify-between pb-8 mb-8 border-b border-white/5'>
            <div className='flex items-center gap-4'>
                <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-linear-to-tr from-cyan-500/20 to-blue-500/20 shadow-[0_0_20px_rgba(6,182,212,0.15)] border border-cyan-500/30 shrink-0">
                    <span className="text-cyan-400 font-extrabold text-lg sm:text-xl font-mono">P</span>
                </div>
                <div className="min-w-0">
                    <h1 className='text-lg sm:text-2xl font-bold tracking-tight text-white truncate'>
                        Olá, <span className="text-cyan-400">{user?.name?.split(' ')[0] || "Explorador"}</span>
                    </h1>
                    <p className='text-[10px] sm:text-sm text-slate-400 mt-0.5 truncate'>
                        Bem-vindo ao seu ambiente.
                    </p>
                </div>
            </div>
            <Button 
                variant='ghost' 
                onClick={onLogout} 
                className="group flex flex-row items-center text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl text-sm font-medium transition-colors border border-transparent hover:border-red-500/20"
            >
                <LogOut className="h-4 w-4 mr-2 transition-transform group-hover:-translate-x-1" />
                Logout
            </Button>
        </header>
    );
}
