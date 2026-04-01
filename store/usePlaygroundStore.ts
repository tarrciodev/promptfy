import { create } from "zustand";

interface PlaygroundState {
    lastPrompt: string;
    lastResult: string;
    setLastPrompt: (prompt: string) => void;
    setLastResult: (result: string) => void;
}

export const usePlaygroundStore = create<PlaygroundState>((set) => ({
    lastPrompt: "",
    lastResult: "",
    setLastPrompt: (prompt) => set({ lastPrompt: prompt }),
    setLastResult: (result) => set({ lastResult: result }),
}));
