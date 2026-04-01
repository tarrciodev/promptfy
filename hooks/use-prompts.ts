import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { promptService, CreatePromptData, UpdatePromptData, SavedPrompt } from "@/lib/services/prompt-service";

export function usePrompts(userId?: string) {
    const queryClient = useQueryClient();

    const fetchPrompts = useQuery({
        queryKey: ["prompts", userId],
        queryFn: () => promptService.getAll(userId),
    });

    const createMutation = useMutation({
        mutationFn: (data: CreatePromptData) => promptService.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["prompts"] });
            toast.success("Prompt criado com sucesso!");
        },
        onError: (err) => {
            toast.error("Erro ao criar prompt: " + (err as Error).message);
        },
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: string; data: UpdatePromptData }) => 
            promptService.update(id, data),
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ["prompts"] });
            queryClient.invalidateQueries({ queryKey: ["prompts", data.id] });
            toast.success("Prompt atualizado!");
        },
        onError: (err) => {
            toast.error("Erro ao atualizar: " + (err as Error).message);
        },
    });

    const deleteMutation = useMutation({
        mutationFn: (id: string) => promptService.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["prompts"] });
            toast.success("Prompt removido!");
        },
        onError: (err) => {
            toast.error("Erro ao remover: " + (err as Error).message);
        },
    });

    return {
        prompts: fetchPrompts.data || [],
        isLoading: fetchPrompts.isLoading,
        isError: fetchPrompts.isError,
        createPrompt: createMutation.mutateAsync,
        updatePrompt: updateMutation.mutateAsync,
        deletePrompt: deleteMutation.mutateAsync,
        isCreating: createMutation.isPending,
        isUpdating: updateMutation.isPending,
        isDeleting: deleteMutation.isPending,
    };
}

export function usePrompt(id: string | null) {
    return useQuery({
        queryKey: ["prompts", id],
        queryFn: () => (id ? promptService.getById(id) : null),
        enabled: !!id,
    });
}
