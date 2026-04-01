import { getPayload } from "payload";
import configPromise from "@/payload.config";
import { notFound } from "next/navigation";
import { RichText } from "@/components/RichText";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Clock, Share2 } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

export const dynamic = "force-dynamic";

interface PostPageProps {
    params: {
        slug: string;
    };
}

export default async function BlogPostPage({ params }: PostPageProps) {
    const { slug } = await params;
    const payload = await getPayload({ config: configPromise });
    
    const { docs: posts } = await payload.find({
        collection: "posts",
        where: {
            slug: {
                equals: slug,
            },
        },
        depth: 2, // Get more details about the author
    });

    const post = posts[0];

    if (!post) {
        return notFound();
    }

    return (
        <div className="min-h-screen bg-slate-950/20 pb-24">
            {/* Post Header / Hero */}
            <div className="relative pt-12 pb-20 px-4">
                <div className="container mx-auto max-w-4xl space-y-8">
                    <Button asChild variant="ghost" className="text-slate-500 hover:text-white mb-4 -ml-4">
                        <Link href="/blog" className="flex items-center gap-2">
                            <ArrowLeft className="h-4 w-4" />
                            Voltar ao Blog
                        </Link>
                    </Button>

                    <div className="space-y-6">
                        <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-primary uppercase tracking-widest">
                            <span className="bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                                Artigo Técnico
                            </span>
                        </div>
                        
                        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
                            {post.title}
                        </h1>

                        <div className="flex flex-wrap items-center gap-6 text-slate-400 border-y border-white/5 py-6">
                            <div className="flex items-center gap-2">
                                <div className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center font-bold text-primary">
                                    {typeof post.author === 'object' ? post.author.name?.charAt(0) : "A"}
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-sm font-bold text-white">
                                        {typeof post.author === 'object' ? post.author.name : "Admin"}
                                    </span>
                                    <span className="text-[10px] uppercase font-bold text-slate-500">
                                        Autor
                                    </span>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-2 border-l border-white/10 pl-6 h-10">
                                <Calendar className="h-4 w-4 text-slate-500" />
                                <span className="text-sm">
                                    {post.publishedDate 
                                        ? format(new Date(post.publishedDate), "dd 'de' MMMM, yyyy", { locale: ptBR })
                                        : format(new Date(post.createdAt), "dd 'de' MMMM, yyyy", { locale: ptBR })
                                    }
                                </span>
                            </div>

                            <div className="hidden sm:flex items-center gap-2 border-l border-white/10 pl-6 h-10">
                                <Clock className="h-4 w-4 text-slate-500" />
                                <span className="text-sm">5 min de leitura</span>
                            </div>

                            <div className="ml-auto hidden md:block">
                                <Button variant="outline" size="icon" className="rounded-full border-white/10 hover:bg-white/5">
                                    <Share2 className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Post Content */}
            <div className="px-4">
                <article className="container mx-auto max-w-2xl bg-slate-900/30 border border-white/5 rounded-3xl p-8 md:p-12 shadow-2xl backdrop-blur-sm">
                    <RichText content={post.content as any} className="text-lg leading-relaxed" />
                    
                    <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="text-sm text-slate-500 italic">
                            Última atualização em {format(new Date(post.updatedAt), "dd/MM/yyyy")}
                        </div>
                        
                        <div className="flex gap-2">
                            <Button asChild size="sm" className="rounded-xl">
                                <Link href="/playground">Testar no Playground</Link>
                            </Button>
                        </div>
                    </div>
                </article>
            </div>
            
            {/* Newsletter / CTA */}
            <div className="container mx-auto max-w-4xl mt-24 px-4">
                <div className="bg-primary/5 border border-primary/20 rounded-3xl p-8 md:p-12 text-center space-y-6">
                    <h2 className="text-2xl md:text-3xl font-bold text-white">Gostou deste artigo?</h2>
                    <p className="text-slate-400 max-w-md mx-auto">
                        Inscreva-se na nossa newsletter para receber dicas exclusivas de Prompt Engineering diretamente no seu email.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                        <input 
                            placeholder="Seu melhor email" 
                            className="flex-1 bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                        <Button className="rounded-xl px-8 h-12 shadow-lg shadow-primary/20">Quero me inscrever</Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
