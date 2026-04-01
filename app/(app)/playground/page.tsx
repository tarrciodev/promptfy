"use client";

import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Technique, useFetchTechniques } from "@/hooks/useFetchTechniques";
import { usePlaygroundStore } from "@/store/usePlaygroundStore";
import {
    ArrowLeft,
    CheckCircle2,
    Code2,
    Info,
    Layout,
    Lightbulb,
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { TechniqueExplanation } from "@/components/playground/TechniqueExplanation";
import { TechniqueTemplate } from "@/components/playground/TechniqueTemplate";
import { AIWorkspace } from "@/components/playground/AIWorkspace";
import { SavePromptDialog } from "@/components/playground/SavePromptDialog";
import { usePlayground } from "@/hooks/use-playground";

function PlaygroundContent() {
    const searchParams = useSearchParams();
    const techId = searchParams.get("load_tech") || searchParams.get("tech") || "zero-shot";

    const { setLastPrompt, setLastResult } = usePlaygroundStore();
    const { data: techniques } = useFetchTechniques();

    const [selectedTech, setSelectedTech] = useState<Technique | null>(null);
    const [showSaveDialog, setShowSaveDialog] = useState(false);
    
    const { 
        isGenerating, 
        isSaving, 
        generateAIResponse, 
        savePrompt 
    } = usePlayground();

    useEffect(() => {
        if (techniques) {
            const tech =
                techniques.find((t: Technique) => t.id === techId) || techniques[0];
            setSelectedTech(tech);
            setLastPrompt(tech.example);
            setLastResult("");
        }
    }, [techniques, techId, setLastPrompt, setLastResult]);

    if (!selectedTech) {
        return (
            <div className='flex h-full items-center justify-center min-h-screen bg-transparent relative z-10'>
                <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500' />
            </div>
        );
    }

    return (
        <div className='flex flex-col min-h-screen relative z-10 w-full bg-slate-950 overflow-x-hidden'>
            <div className='absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(6,182,212,0.15),transparent_70%)] pointer-events-none' />

            <div className='p-4 md:p-10 space-y-8 md:space-y-12 max-w-7xl mx-auto w-full'>
                <div className='space-y-8 animate-in fade-in slide-in-from-top-4 duration-700'>
                    <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-6'>
                        <div className='space-y-4'>
                            <Breadcrumb>
                                <BreadcrumbList className='text-slate-400 font-medium'>
                                    <BreadcrumbItem>
                                        <BreadcrumbLink
                                            href='/dashboard'
                                            className='hover:text-cyan-400 transition-colors flex items-center'
                                        >
                                            <ArrowLeft className='h-3 w-3 mr-1' />
                                            Início
                                        </BreadcrumbLink>
                                    </BreadcrumbItem>
                                    <BreadcrumbSeparator className='opacity-20' />
                                    <BreadcrumbItem>
                                        <BreadcrumbPage className='text-cyan-400 font-black tracking-wide'>
                                            PLAYGROUND PRO
                                        </BreadcrumbPage>
                                    </BreadcrumbItem>
                                </BreadcrumbList>
                            </Breadcrumb>
                            <div className='flex flex-col sm:flex-row sm:items-center gap-4'>
                                <div className='h-12 w-12 sm:h-16 sm:w-16 rounded-[1.5rem] bg-linear-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-[0_0_40px_rgba(6,182,212,0.3)] border border-white/20 transform -rotate-3 hover:rotate-0 transition-transform duration-500'>
                                    <Code2 className='h-6 w-6 sm:h-8 sm:w-8' />
                                </div>
                                <div>
                                    <h1 className='text-3xl sm:text-5xl font-black text-white tracking-tighter leading-none'>
                                        {selectedTech.name}
                                    </h1>
                                    <p className='text-cyan-500/60 text-xs sm:text-sm font-black uppercase tracking-[0.3em] mt-2'>
                                        Laboratório de Engenharia de Prompt
                                    </p>
                                </div>
                            </div>
                        </div>

                        <Link href='/dashboard'>
                            <Button
                                variant='outline'
                                className='group rounded-2xl border-white/10 bg-white/5 hover:bg-white/10 hover:border-cyan-500/50 text-slate-300 hover:text-white transition-all duration-300'
                            >
                                <ArrowLeft className='mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform' />
                                Outras Técnicas
                            </Button>
                        </Link>
                    </div>

                    <Tabs
                        defaultValue='playground'
                        className='w-full space-y-10'
                    >
                        <div className='relative w-full group'>
                            <div className='absolute inset-0 bg-cyan-500/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity' />
                            <div className='relative overflow-x-auto pb-4 sm:pb-0 hide-scrollbar'>
                                <TabsList className='inline-flex bg-slate-900/50 backdrop-blur-2xl p-1.5 rounded-[1.75rem] border border-white/8 w-full sm:w-auto h-14 sm:h-auto'>
                                    <TabsTrigger
                                        value='playground'
                                        className='h-12 px-6 sm:px-10 rounded-[1.25rem] text-sm sm:text-base font-black data-[state=active]:bg-linear-to-r data-[state=active]:from-cyan-600 data-[state=active]:to-blue-600 data-[state=active]:text-white transition-all duration-500 space-x-3'
                                    >
                                        <div className='h-6 w-6 rounded-lg bg-white/10 flex items-center justify-center'>
                                            <Code2 className='h-3.5 w-3.5' />
                                        </div>
                                        <span>LABORATÓRIO</span>
                                    </TabsTrigger>
                                    <TabsTrigger
                                        value='explanation'
                                        className='h-12 px-6 sm:px-10 rounded-[1.25rem] text-sm sm:text-base font-black data-[state=active]:bg-linear-to-r data-[state=active]:from-cyan-600 data-[state=active]:to-blue-600 data-[state=active]:text-white transition-all duration-500 space-x-3'
                                    >
                                        <div className='h-6 w-6 rounded-lg bg-white/10 flex items-center justify-center'>
                                            <Info className='h-3.5 w-3.5' />
                                        </div>
                                        <span>CONCEITO</span>
                                    </TabsTrigger>
                                    <TabsTrigger
                                        value='template'
                                        className='h-12 px-6 sm:px-10 rounded-[1.25rem] text-sm sm:text-base font-black data-[state=active]:bg-linear-to-r data-[state=active]:from-cyan-600 data-[state=active]:to-blue-600 data-[state=active]:text-white transition-all duration-500 space-x-3'
                                    >
                                        <div className='h-6 w-6 rounded-lg bg-white/10 flex items-center justify-center'>
                                            <Layout className='h-3.5 w-3.5' />
                                        </div>
                                        <span>ESTRUTURA</span>
                                    </TabsTrigger>
                                </TabsList>
                            </div>
                            <div className='absolute right-0 top-0 bottom-0 w-8 bg-linear-to-l from-slate-950 to-transparent sm:hidden pointer-events-none' />
                        </div>

                        <TabsContent
                            value='playground'
                            className='focus-visible:ring-0 m-0'
                        >
                            <AIWorkspace 
                                isGenerating={isGenerating} 
                                onRun={generateAIResponse}
                                onSaveClick={() => setShowSaveDialog(true)}
                            />
                        </TabsContent>

                        <TabsContent
                            value='explanation'
                            className='focus-visible:ring-0 m-0'
                        >
                            <TechniqueExplanation technique={selectedTech} />
                        </TabsContent>

                        <TabsContent
                            value='template'
                            className='focus-visible:ring-0 m-0'
                        >
                            <TechniqueTemplate technique={selectedTech} />
                        </TabsContent>
                    </Tabs>
                </div>
            </div>

            <SavePromptDialog
                isOpen={showSaveDialog}
                onClose={() => setShowSaveDialog(false)}
                onSave={savePrompt}
                isSaving={isSaving}
                initialName={selectedTech.name}
                initialDescription={selectedTech.description.substring(0, 100) + "..."}
            />
        </div>
    );
}

export default function PlaygroundPage() {
    return (
        <Suspense
            fallback={
                <div className='flex h-64 items-center justify-center bg-transparent relative z-10'>
                    <div className='animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-500' />
                </div>
            }
        >
            <PlaygroundContent />
        </Suspense>
    );
}
