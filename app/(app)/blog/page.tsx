import { getPayload } from "payload";
import configPromise from "@/payload.config";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Calendar, User, ArrowRight } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
    return {
        title: "Blog - Promptfy",
        description: "Aprenda as últimas novidades sobre IA, Prompt Engineering e como tirar o melhor proveito do Gemini 3 Flash.",
    };
}

export const dynamic = "force-dynamic";

export default async function BlogPage() {
    const payload = await getPayload({ config: configPromise });
    const { docs: posts } = await payload.find({
        collection: "posts",
        sort: "-publishedDate",
        depth: 1,
    });

    return (
        <div className="container mx-auto px-4 py-12 max-w-6xl">
            <div className="space-y-4 mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
                    Blog <span className="text-primary italic">Promptfy</span>
                </h1>
                <p className="text-lg text-slate-400 max-w-2xl">
                    Aprenda as últimas novidades sobre IA, Prompt Engineering e como tirar o melhor proveito do Gemini 3 Flash.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.length > 0 ? (
                    posts.map((post) => (
                        <Card key={post.id} className="group overflow-hidden border-white/5 bg-slate-900/50 backdrop-blur-sm transition-all hover:border-primary/30 hover:translate-y-[-4px]">
                            <CardHeader className="p-0">
                                <div className="aspect-video w-full bg-slate-800 flex items-center justify-center text-slate-700 overflow-hidden">
                                    {/* Placeholder for featured image if we had one */}
                                    <div className="text-4xl font-bold opacity-20 group-hover:scale-110 transition-transform">
                                        {post.title.charAt(0)}
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="p-6 space-y-4">
                                <CardTitle className="text-xl font-bold text-white line-clamp-2 group-hover:text-primary transition-colors">
                                    {post.title}
                                </CardTitle>
                                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                                    <div className="flex items-center gap-1.5">
                                        <Calendar className="h-3.5 w-3.5" />
                                        {post.publishedDate 
                                            ? format(new Date(post.publishedDate), "dd MMM, yyyy", { locale: ptBR })
                                            : format(new Date(post.createdAt), "dd MMM, yyyy", { locale: ptBR })
                                        }
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <User className="h-3.5 w-3.5" />
                                        {typeof post.author === 'object' ? post.author.name : "Admin"}
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter className="p-6 pt-0">
                                <Button asChild variant="ghost" className="p-0 hover:bg-transparent text-primary group-hover:gap-2 transition-all">
                                    <Link href={`/blog/${post.slug}`} className="flex items-center gap-1">
                                        Ler mais
                                        <ArrowRight className="h-4 w-4" />
                                    </Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    ))
                ) : (
                    <div className="col-span-full py-20 text-center">
                        <p className="text-slate-500 italic">Nenhum post encontrado no momento.</p>
                        <Button asChild variant="outline" className="mt-4 border-white/10">
                            <Link href="/admin">Criar primeiro post</Link>
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}
