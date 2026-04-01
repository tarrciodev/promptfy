export interface SavedPrompt {
    id: string;
    name: string;
    description?: string;
    content: string;
    updatedAt: string;
    createdAt?: string;
}

export interface CreatePromptData {
    name: string;
    description?: string;
    content: string;
}

export interface UpdatePromptData extends Partial<CreatePromptData> {}

class PromptService {
    private readonly baseUrl = "/api/saved-prompts";

    async getAll(userId?: string): Promise<SavedPrompt[]> {
        let url = this.baseUrl;
        if (userId) {
            url += `?where[owner][equals]=${userId}`;
        }
        try {
            const res = await fetch(url);
            if (!res.ok) throw new Error("Falha ao buscar prompts");
            const data = await res.json();
            const docs = data.docs || data;
            return Array.isArray(docs) ? docs : [];
        } catch (error) {
            console.error("Error in getAll:", error);
            return [];
        }
    }

    async getById(id: string): Promise<SavedPrompt> {
        const res = await fetch(`${this.baseUrl}/${id}`);
        if (!res.ok) throw new Error(`Falha ao buscar prompt ${id}`);
        return res.json();
    }

    async create(data: CreatePromptData): Promise<SavedPrompt> {
        const res = await fetch(this.baseUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Erro ao criar prompt");
        return res.json();
    }

    async update(id: string, data: UpdatePromptData): Promise<SavedPrompt> {
        const res = await fetch(`${this.baseUrl}/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error(`Erro ao atualizar prompt ${id}`);
        return res.json();
    }

    async delete(id: string): Promise<void> {
        const res = await fetch(`${this.baseUrl}/${id}`, {
            method: "DELETE",
        });
        if (!res.ok) throw new Error(`Erro ao deletar prompt ${id}`);
    }
}

export const promptService = new PromptService();
