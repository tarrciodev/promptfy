import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { decrypt } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

async function authenticate() {
    const cookieStore = await cookies();
    const token = cookieStore.get("promptfy_session")?.value;
    if (!token) return null;
    const payload = await decrypt(token);
    if (!payload?.id) return null;
    return payload.id as string;
}

export async function GET(
    _req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const userId = await authenticate();
        if (!userId)
            return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

        const { id } = await params;

        const prompt = await prisma.prompt.findFirst({
            where: { id, userId },
        });

        if (!prompt)
            return NextResponse.json({ error: "Prompt não encontrado" }, { status: 404 });

        return NextResponse.json({ prompt }, { status: 200 });
    } catch (error) {
        console.error("Erro no GET /api/saved-prompts/[id]:", error);
        return NextResponse.json({ error: "Erro interno" }, { status: 500 });
    }
}

export async function PUT(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const userId = await authenticate();
        if (!userId)
            return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

        const { id } = await params;
        const body = await req.json();
        const { name, description, content } = body;

        if (!name || !content) {
            return NextResponse.json(
                { error: "Nome e conteúdo são obrigatórios." },
                { status: 400 }
            );
        }

        // Verify ownership
        const existing = await prisma.prompt.findFirst({
            where: { id, userId },
        });

        if (!existing)
            return NextResponse.json({ error: "Prompt não encontrado" }, { status: 404 });

        const prompt = await prisma.prompt.update({
            where: { id },
            data: {
                name,
                description: description || null,
                content,
            },
        });

        return NextResponse.json({ prompt }, { status: 200 });
    } catch (error) {
        console.error("Erro no PUT /api/saved-prompts/[id]:", error);
        return NextResponse.json({ error: "Erro interno" }, { status: 500 });
    }
}

export async function DELETE(
    _req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const userId = await authenticate();
        if (!userId)
            return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

        const { id } = await params;

        // Verify ownership
        const existing = await prisma.prompt.findFirst({
            where: { id, userId },
        });

        if (!existing)
            return NextResponse.json({ error: "Prompt não encontrado" }, { status: 404 });

        await prisma.prompt.delete({ where: { id } });

        return NextResponse.json({ success: true }, { status: 200 });
    } catch (error) {
        console.error("Erro no DELETE /api/saved-prompts/[id]:", error);
        return NextResponse.json({ error: "Erro interno" }, { status: 500 });
    }
}
