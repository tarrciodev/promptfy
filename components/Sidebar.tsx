"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { 
    ChevronRight, 
    Home, 
    LayoutDashboard, 
    PenTool, 
    LogIn, 
    UserPlus, 
    Menu, 
    LogOut,
    User,
    Loader2,
    Zap,
    Bookmark
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Playground", href: "/playground", icon: Zap },
    { name: "Meus Prompts", href: "/prompts", icon: Bookmark },
    { name: "Blog", href: "/blog", icon: PenTool },
];

function SidebarContent({ onLinkClick }: { onLinkClick?: () => void }) {
    const pathname = usePathname();
    const router = useRouter();
    const [user, setUser] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const checkUser = async () => {
            try {
                const res = await fetch("/api/users/me");
                const data = await res.json();
                setUser(data.user);
            } catch (e) {
                setUser(null);
            } finally {
                setIsLoading(false);
            }
        };
        checkUser();
    }, [pathname]);

    const handleLogout = async () => {
        try {
            await fetch("/api/users/logout", { method: "POST" });
            setUser(null);
            toast.success("Saiu com sucesso!");
            router.push("/");
            if (onLinkClick) onLinkClick();
        } catch (e) {
            toast.error("Erro ao sair.");
        }
    };

    return (
        <div className="flex flex-col h-full bg-slate-950/40 backdrop-blur-3xl border-r border-white/5 relative z-10 w-full overflow-hidden">
            <div className='flex h-20 items-center px-6'>
                <Link
                    href='/library'
                    className='flex items-center gap-3 cursor-pointer group'
                    onClick={onLinkClick}
                >
                    <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500/20 to-blue-500/20 text-cyan-400 border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.15)] group-hover:shadow-[0_0_25px_rgba(6,182,212,0.3)] transition-all'>
                        <Zap className='h-5 w-5' />
                    </div>
                    <div className='flex flex-col'>
                        <span className='text-sm font-bold leading-tight text-white group-hover:text-cyan-100 transition-colors'>
                            Promptify
                        </span>
                        <span className='text-[10px] font-bold tracking-widest uppercase text-cyan-500/70'>
                            AI Powered
                        </span>
                    </div>
                </Link>
            </div>

            <div className='flex-1 overflow-y-auto overflow-x-hidden px-4 py-4'>
                <nav className='space-y-1 block w-full'>
                    {navItems.map((item) => {
                        const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                onClick={onLinkClick}
                                className={cn(
                                    "group flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition-all hover:bg-slate-800/50 hover:text-white cursor-pointer",
                                    isActive
                                        ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-inner"
                                        : "text-slate-400 border border-transparent"
                                )}
                            >
                                <div className='flex items-center gap-3'>
                                    <item.icon
                                        className={cn(
                                            "h-5 w-5 transition-colors",
                                            isActive
                                                ? "text-cyan-400"
                                                : "text-slate-500 group-hover:text-cyan-400"
                                        )}
                                    />
                                    {item.name}
                                </div>
                                {isActive && (
                                    <ChevronRight className='h-4 w-4 text-cyan-400' />
                                )}
                            </Link>
                        );
                    })}

                    {/* Dynamic dashboard link removed, now it is in navItems */}
                </nav>

                <Separator className='my-6 bg-white/5 mx-2 w-auto' />

                <div className="space-y-1 block w-full">
                    <p className="px-3 mb-2 text-[10px] uppercase font-bold tracking-widest text-slate-500">
                        {user ? "Conta" : "Acesso"}
                    </p>
                    {isLoading ? (
                        <div className="flex items-center gap-3 px-3 py-3 mb-2 rounded-xl bg-slate-900/40 border border-white/5 animate-pulse">
                            <div className="h-9 w-9 rounded-full bg-white/5 shadow-[0_0_10px_rgba(6,182,212,0.05)]"></div>
                            <div className="flex flex-col flex-1 gap-1.5 overflow-hidden">
                                <div className="h-3.5 bg-white/10 rounded w-2/3"></div>
                                <div className="h-2.5 bg-white/5 rounded w-1/2"></div>
                            </div>
                        </div>
                    ) : user ? (
                        <>
                            <div className="flex items-center gap-3 px-3 py-3 mb-2 rounded-xl bg-slate-900/40 border border-white/5 shadow-inner">
                                <div className="h-9 w-9 rounded-full bg-cyan-900/50 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold overflow-hidden shadow-[0_0_10px_rgba(6,182,212,0.1)]">
                                    {user.name?.charAt(0) || <User className="h-4 w-4" />}
                                </div>
                                <div className="flex flex-col min-w-0">
                                    <span className="text-sm font-bold text-white truncate">{user.name}</span>
                                    <span className="text-[10px] font-medium text-slate-500 truncate">{user.email}</span>
                                </div>
                            </div>
                            <Button 
                                variant="ghost" 
                                className="w-full justify-start gap-3 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-500/10 h-11 border border-transparent transition-all"
                                onClick={handleLogout}
                            >
                                <LogOut className="h-4 w-4" />
                                Desconectar
                            </Button>
                        </>
                    ) : (
                        <div className="grid grid-cols-1 gap-2">
                            <Button asChild className="w-full justify-start gap-3 rounded-xl h-11 hover:bg-white/5 border border-transparent transition-all text-slate-300" variant="ghost">
                                <Link href="/login" onClick={onLinkClick}>
                                    <LogIn className="h-4 w-4 text-slate-500" />
                                    Login
                                </Link>
                            </Button>
                            <Button asChild className="w-full justify-start gap-3 rounded-xl h-11 bg-cyan-600 hover:bg-cyan-500 text-white shadow-[0_0_15px_rgba(6,182,212,0.15)] border-none">
                                <Link href="/signup" onClick={onLinkClick}>
                                    <UserPlus className="h-4 w-4" />
                                    Cadastrar-se
                                </Link>
                            </Button>
                        </div>
                    )}
                </div>
            </div>
            
            <div className="p-4 mt-auto">
                <div className="rounded-2xl bg-gradient-to-br from-cyan-950/40 to-slate-900/40 border border-cyan-500/20 p-4 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-16 h-16 bg-cyan-500/10 blur-xl rounded-full group-hover:bg-cyan-500/20 transition-all pointer-events-none" />
                    <p className="text-xs font-bold text-cyan-400 mb-1 flex items-center gap-1.5">
                        <Zap className="h-3 w-3" />
                        Dica do dia
                    </p>
                    <p className="text-[10px] text-slate-400 leading-relaxed font-medium">
                        Use o Playground para testar o Gemini 3 Flash integrado.
                    </p>
                </div>
            </div>
        </div>
    );
}

// Mobile Header with hamburger menu
export function MobileHeader() {
    const [open, setOpen] = useState(false);

    return (
        <div className='md:hidden flex h-16 items-center justify-between px-4 border-b border-white/5 bg-slate-950/80 backdrop-blur-xl sticky top-0 z-40'>
            <Link href='/library' className='flex items-center gap-3'>
                <div className='flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500/20 to-blue-500/20 text-cyan-400 border border-cyan-500/30'>
                    <Zap className='h-5 w-5' />
                </div>
                <span className='text-sm font-bold text-white tracking-wide'>Promptify</span>
            </Link>

            <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger asChild>
                    <Button
                        variant='ghost'
                        size='icon'
                        className='cursor-pointer text-slate-400 hover:text-white focus-visible:ring-0'
                    >
                        <Menu className='h-6 w-6' />
                    </Button>
                </SheetTrigger>
                <SheetContent side='left' className='w-72 p-0 border-r border-white/10 bg-slate-950'>
                    <SidebarContent onLinkClick={() => setOpen(false)} />
                </SheetContent>
            </Sheet>
        </div>
    );
}

// Desktop Sidebar
export function Sidebar() {
    return (
        <div className='hidden md:flex flex-col h-full w-64 bg-transparent text-slate-400'>
            <SidebarContent />
        </div>
    );
}
