"use client";

import { Badge } from "@/components/ui/badge";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { useFetchTechniques } from "@/hooks/useFetchTechniques";
import { ArrowRight, GitCompare, Loader2 } from "lucide-react";
import Link from "next/link";

export default function ComparisonsPage() {
    const { data: techniques, isLoading } = useFetchTechniques();

    if (isLoading) {
        return (
            <div className='flex h-full items-center justify-center'>
                <Loader2 className='h-8 w-8 animate-spin text-primary' />
            </div>
        );
    }

    return (
        <div className='flex flex-col h-full bg-slate-50/50 dark:bg-transparent'>
            {/* Header Area */}
            <div className='px-4 md:px-8 py-6 md:py-10 space-y-6'>
                <Breadcrumb>
                    <BreadcrumbList>
                        <BreadcrumbItem>
                            <BreadcrumbLink href='/' className='cursor-pointer'>
                                Home
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                            <BreadcrumbPage>Comparisons</BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>

                <div className='flex flex-col md:flex-row md:items-center gap-4'>
                    <div className='h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner'>
                        <GitCompare className='h-6 w-6' />
                    </div>
                    <div className='space-y-1'>
                        <h1 className='text-3xl md:text-4xl font-bold tracking-tight'>
                            Comparativo de Técnicas
                        </h1>
                        <p className='text-muted-foreground max-w-2xl text-sm md:text-base'>
                            Uma visão geral de todas as estratégias de prompting
                            para ajudar você a escolher a melhor abordagem para
                            sua tarefa.
                        </p>
                    </div>
                </div>
            </div>

            {/* Table Content */}
            <div className='flex-1 px-4 md:px-8 pb-12 overflow-y-auto overflow-x-auto'>
                <div className='bg-card rounded-3xl border shadow-sm min-w-[800px] md:min-w-0'>
                    <Table
                        className='table-fixed w-full'
                        style={{ tableLayout: "fixed" }}
                    >
                        <TableHeader className='bg-muted/50'>
                            <TableRow className='hover:bg-transparent border-b'>
                                <TableHead className='w-[20%] font-bold text-foreground py-4 px-4'>
                                    Técnica
                                </TableHead>
                                <TableHead className='w-[45%] font-bold text-foreground py-4 px-4'>
                                    O que é?
                                </TableHead>
                                <TableHead className='w-[30%] font-bold text-foreground py-4 px-4'>
                                    Quando Usar
                                </TableHead>
                                <TableHead className='w-[5%] py-4 px-2'></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {techniques?.map((tech) => (
                                <TableRow
                                    key={tech.id}
                                    className='group border-b last:border-0'
                                >
                                    <TableCell className='py-4 px-4 align-top overflow-hidden'>
                                        <div className='flex flex-col gap-1'>
                                            <span
                                                className='text-sm font-medium'
                                                style={{
                                                    wordBreak: "break-word",
                                                }}
                                            >
                                                {tech.name}
                                            </span>
                                            <Badge
                                                variant='secondary'
                                                className='w-fit text-[10px] h-5 px-1.5 uppercase tracking-wider'
                                            >
                                                {tech.id}
                                            </Badge>
                                        </div>
                                    </TableCell>
                                    <TableCell className='py-4 px-4 align-top overflow-hidden'>
                                        <p
                                            className='text-sm text-muted-foreground'
                                            style={{ wordBreak: "break-word" }}
                                        >
                                            {tech.description
                                                .split("\n\n")[0]
                                                .replace(/\*\*/g, "")
                                                .replace(/\*/g, "")}
                                        </p>
                                    </TableCell>
                                    <TableCell className='py-4 px-4 align-top overflow-hidden'>
                                        <div className='flex flex-col gap-1'>
                                            {tech.whenToUse
                                                .slice(0, 3)
                                                .map((item, i) => (
                                                    <span
                                                        key={i}
                                                        className='text-sm text-muted-foreground'
                                                        style={{
                                                            wordBreak:
                                                                "break-word",
                                                        }}
                                                    >
                                                        • {item}
                                                    </span>
                                                ))}
                                            {tech.whenToUse.length > 3 && (
                                                <span className='text-xs text-muted-foreground/70'>
                                                    +{tech.whenToUse.length - 3}{" "}
                                                    mais
                                                </span>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell className='py-4 px-2 text-right align-top'>
                                        <Link
                                            href={`/playground?tech=${tech.id}`}
                                            className='inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary opacity-0 group-hover:opacity-100 transition-all hover:bg-primary hover:text-primary-foreground cursor-pointer'
                                        >
                                            <ArrowRight className='h-4 w-4' />
                                        </Link>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </div>
    );
}
