import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { decrypt } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get("promptfy_session")?.value;

        if (!token) {
            return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
        }

        const payload = await decrypt(token);

        if (!payload?.id) {
            return NextResponse.json({ error: "Sessão inválida" }, { status: 401 });
        }

        const prompts = await prisma.prompt.findMany({
            where: { userId: payload.id as string },
            orderBy: { createdAt: "desc" },
        });

        return NextResponse.json({ prompts }, { status: 200 });
    } catch (error) {
        console.error("Erro no GET /api/saved-prompts:", error);
        return NextResponse.json({ error: "Erro interno" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get("promptfy_session")?.value;

        if (!token) {
            return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
        }

        const payload = await decrypt(token);

        if (!payload?.id) {
            return NextResponse.json({ error: "Sessão inválida" }, { status: 401 });
        }

        const body = await req.json();
        const { name, description, content, techniqueId } = body;

        if (!name || !content) {
            return NextResponse.json({ error: "Nome e conteúdo são obrigatórios." }, { status: 400 });
        }

        const prompt = await prisma.prompt.create({
            data: {
                name,
                description: description || null,
                content,
                userId: payload.id as string,
                techniqueId: techniqueId || null,
            },
        });

        return NextResponse.json({ prompt }, { status: 201 });
    } catch (error) {
        console.error("Erro no POST /api/saved-prompts:", error);
        return NextResponse.json({ error: "Erro interno ao salvar o prompt" }, { status: 500 });
    }
}
