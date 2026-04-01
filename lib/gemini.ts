import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

export async function generateResponse(prompt: string) {
    if (!apiKey) {
        throw new Error("GEMINI_API_KEY não configurada no .env.local");
    }

    try {
        const model = genAI.getGenerativeModel({
            model: "gemini-3-flash-preview",
        });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Gemini API Error:", error);
        const message =
            error instanceof Error ? error.message : "Falha desconhecida";
        throw new Error(`Falha ao gerar resposta da IA (Gemini 3 Flash): ${message}`);
    }
}
