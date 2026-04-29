import { useState, useEffect, useRef } from 'react';
import { Paperclip, Mic, ArrowUp, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown'; // Import Markdown parser
import { AuthModal } from '../components/AuthModal';
import { useAuthStore } from '../stores/useAuthStore';
import { useAiStore } from '../stores/AiStore';

const Chatpage = () => {
    // Zustand Stores
    const { isAuthenticated } = useAuthStore();
    const { messages, sendMessage, isLoading } = useAiStore();
    
    // Local UI States
    const [input, setInput] = useState("");
    const [haveChat, setHaveChat] = useState(true);
    const [showAuth, setShowAuth] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Auto-scroll logic
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isLoading]);

    // Check auth status
    useEffect(() => {
        if (!isAuthenticated) {
            setShowAuth(true);
        }
    }, [isAuthenticated]);

    // Hide suggestions if there is existing history
    useEffect(() => {
        if (messages.length > 0) {
            setHaveChat(false);
        }
    }, [messages]);

    const handleSuggest = (text: string) => {
        setInput(text);
    };

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const msgToSend = input.trim();
        setInput("");
        setHaveChat(false);

        await sendMessage(msgToSend);
    };

    return (
        <div className="flex flex-col items-center justify-start h-[95vh] bg-white overflow-hidden font-sans">

            {/* --- HEADER (VISIBLE ONLY ON START) --- */}
            {haveChat && (
                <div className="flex flex-col items-center text-center mt-52 mb-12 animate-in fade-in duration-700">
                    <div className="mb-6">
                        <Sparkles size={32} className="text-gray-900" />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-medium text-gray-800 tracking-tight">
                        Ask our AI anything about me..
                    </h1>
                </div>
            )}

            {/* --- CHAT BUBBLES AREA --- */}
            {!haveChat && (
                <div 
                    ref={scrollRef}
                    className="w-full max-w-3xl flex-1 overflow-y-auto px-4 py-10 space-y-6 scrollbar-hide"
                >
                    {messages.map((msg, index) => (
                        <div 
                            key={index} 
                            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2`}
                        >
                            <div className={`max-w-[85%] rounded-2xl px-6 py-4 ${
    msg.role === 'user' 
    ? 'bg-gray-100 text-gray-800' 
    : 'bg-white border border-gray-100 shadow-sm'
}`}>
    {msg.role === 'assistant' ? (
        <div className="prose prose-sm max-w-none prose-p:leading-relaxed prose-li:my-0">
            <ReactMarkdown>{msg.content}</ReactMarkdown>
        </div>
    ) : (
        <p className="text-base">{msg.content}</p>
    )}
</div>
                        </div>
                    ))}

                    {/* Typing Indicator */}
                    {isLoading && (
                        <div className="flex justify-start animate-pulse">
                            <div className="bg-white border border-gray-100 px-5 py-3 rounded-2xl rounded-tl-none shadow-sm italic text-gray-400">
                                Rocky AI Studio is thinking...
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* --- MESSAGE INPUT BAR --- */}
            <div className={`w-full max-w-2xl px-4 transition-all duration-500 ${haveChat ? "relative mb-10" : "pb-8 pt-4 bg-white"}`}>
                <form 
                    onSubmit={handleSend}
                    className="flex items-center bg-white border border-gray-200 rounded-full px-5 py-3 shadow-sm focus-within:shadow-md focus-within:border-gray-300 transition-all"
                >
                    <button type="button" className="text-gray-400 hover:text-gray-600 transition-colors mr-3 focus:outline-none">
                        <Paperclip size={20} />
                    </button>

                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Message Me..."
                        disabled={isLoading}
                        className="flex-1 bg-transparent border-none outline-none text-gray-700 text-base placeholder-gray-400 disabled:cursor-not-allowed"
                    />

                    <div className="flex items-center gap-3">
                        <button type="button" className="text-gray-400 hover:text-gray-600 transition-colors focus:outline-none">
                            <Mic size={20} />
                        </button>
                        <button
                            type="submit"
                            disabled={!input.trim() || isLoading}
                            className="bg-[#D94E28] text-white p-2 rounded-full hover:bg-[#BF3F1D] transition-colors shadow-sm disabled:bg-gray-300 disabled:shadow-none"
                        >
                            <ArrowUp size={20} strokeWidth={3} />
                        </button>
                    </div>
                </form>
            </div>

            {/* --- SUGGESTIONS --- */}
            {haveChat && (
                <div className="w-full max-w-2xl px-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
                    <p className="text-[#D94E28] font-semibold text-sm mb-5 uppercase tracking-wide">
                        Suggestions on what to ask Our AI
                    </p>

                    <div className="flex flex-col items-start gap-4">
                        {[
                            "Send me the whole project that you have",
                            "Show your skills",
                            "How can you help my business?",
                            "Generate website idea"
                        ].map((text) => (
                            <button
                                key={text}
                                onClick={() => handleSuggest(text)}
                                className="text-gray-600 hover:text-black text-lg font-normal transition-colors duration-200 text-left hover:translate-x-1 transform transition-transform"
                            >
                                {text}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* --- AUTH MODAL --- */}
            <AuthModal
                isOpen={showAuth}
                onClose={() => {
                    if (isAuthenticated) setShowAuth(false);
                }}
            />
        </div>
    );
};

export default Chatpage;