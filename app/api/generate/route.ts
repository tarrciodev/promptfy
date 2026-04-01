import { generateResponse } from "@/lib/gemini";

export async function POST(req: Request) {
    try {
        const { prompt } = await req.json();
        if (!prompt) {
            return new Response(
                JSON.stringify({ error: "Prompt é obrigatório" }),
                { status: 400 }
            );
        }

        const text = await generateResponse(prompt);
        return new Response(JSON.stringify({ text }), { status: 200 });
    } catch (error: unknown) {
        const errorMessage =
            error instanceof Error ? error.message : "Erro desconhecido";
        return new Response(JSON.stringify({ error: errorMessage }), {
            status: 500,
        });
    }
}
