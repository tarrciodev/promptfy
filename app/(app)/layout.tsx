"use client";

import { MobileHeader, Sidebar } from "@/components/Sidebar";

export default function AppLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className='relative flex h-[100dvh] w-full flex-col md:flex-row bg-slate-950 text-white overflow-hidden font-sans'>
            {/* Background Glows (Pro Max) Compartilhados por todo o App */}
            <div className="absolute top-0 right-0 z-0 w-[600px] h-[600px] bg-cyan-600/10 blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 z-0 w-[800px] h-[800px] bg-blue-800/10 blur-[180px] rounded-full pointer-events-none" />
            
            {/* Grid Overlay */}
            <div className="absolute inset-0 z-0 bg-[url('https://res.cloudinary.com/dzl9yxixg/image/upload/v1714041797/grid_h2w0f4.svg')] opacity-[0.03] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] pointer-events-none" />

            <div className="relative z-20 flex-shrink-0">
                <Sidebar />
            </div>
            
            <div className='relative z-10 flex-1 flex flex-col min-w-0 overflow-hidden'>
                <MobileHeader />
                <main className='flex-1 overflow-y-auto w-full'>
                    {children}
                </main>
            </div>
        </div>
    );
}
