import { create } from 'zustand';
import axios from 'axios';

interface Message {
    role: 'user' | 'assistant';
    content: string;
}

interface AiState {
    messages: Message[];
    isLoading: boolean;
    sendMessage: (msg: string) => Promise<void>;
    clearChat: () => void;
}

export const useAiStore = create<AiState>((set, get) => ({
    messages: [],
    isLoading: false,

    clearChat: () => set({ messages: [] }),

    sendMessage: async (userContent: string) => {
        if (!userContent.trim() || get().isLoading) return;

        set({ isLoading: true });

        // 1. Local Update: Ipakita agad yung message ng user sa UI
        const currentMessages = get().messages;
        const updatedMessages: Message[] = [
            ...currentMessages,
            { role: 'user', content: userContent }
        ];

        set({ messages: updatedMessages });

        try {
            // 2. API Call sa iyong specific route
            const response = await axios.post("http://localhost:3000/ai/chats", 
                { message: userContent },
                { 
                    headers: { 
                        "Content-Type": "application/json",
                        // Isama ito kung kailangan ng token sa backend
                        "Authorization": `Bearer ${localStorage.getItem("token")}` 
                    } 
                }
            );

            const aiReply = response.data.reply;

            // 3. Update State sa reply ni Rocky AI
            set({
                messages: [...updatedMessages, { role: 'assistant', content: aiReply }],
                isLoading: false
            });

        } catch (error: any) {
            console.error("AI Store Error:", error);
            
            // Error handling: Para alam ng user kung bakit tumigil
            set({
                messages: [
                    ...updatedMessages,
                    { 
                        role: 'assistant', 
                        content: "Rocky AI is currently optimizing. Please check your connection or the server. 🚀" 
                    }
                ],
                isLoading: false
            });
        }
    }
}));