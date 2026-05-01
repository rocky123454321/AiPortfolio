import { useState, useEffect, useRef } from 'react';
import { Paperclip, Mic, ArrowUp, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { AuthModal } from '../components/AuthModal';
import { useAuthStore } from '../stores/useAuthStore';
import { useAiStore } from '../stores/AiStore';

// ✅ FIXED: Inilabas ang component para hindi ma-recreate sa bawat keystroke
const InputForm = ({ input, setInput, handleSend, isLoading }) => (
    <form 
        onSubmit={handleSend}
        className="flex items-center bg-white border border-gray-200 rounded-full px-5 py-3 shadow-sm focus-within:shadow-md focus-within:border-gray-300 transition-all"
    >
        <button type="button" className="text-gray-400 hover:text-gray-600 mr-3">
            <Paperclip size={20} />
        </button>

        <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Message Me..."
            disabled={isLoading}
            autoFocus // Para kusa nang may focus
            className="flex-1 bg-transparent border-none outline-none text-gray-700 text-base"
        />

        <div className="flex items-center gap-3">
            <button type="button" className="text-gray-400 hover:text-gray-600">
                <Mic size={20} />
            </button>

            <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="bg-[#D94E28] text-white p-2 rounded-full hover:bg-[#BF3F1D] transition-colors disabled:bg-gray-300"
            >
                <ArrowUp size={20} strokeWidth={3} />
            </button>
        </div>
    </form>
);

const Chatpage = () => {
    const { isAuthenticated } = useAuthStore();
    const { messages, sendMessage, isLoading } = useAiStore();
    
    const [input, setInput] = useState("");
    const [showAuth, setShowAuth] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    const haveChat = messages.length === 0;

    useEffect(() => {
        if (scrollRef.current) {
            requestAnimationFrame(() => {
                scrollRef.current!.scrollTop = scrollRef.current!.scrollHeight;
            });
        }
    }, [messages, isLoading]);

    useEffect(() => {
        setShowAuth(!isAuthenticated);
    }, [isAuthenticated]);

    const handleSuggest = (text: string) => setInput(text);

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const msgToSend = input.trim();
        setInput("");
        await sendMessage(msgToSend);
    };

    return (
        <div className="flex flex-col w-full h-[94vh] bg-white overflow-hidden font-sans">
            
            <div 
                ref={scrollRef}
                className="flex-1 overflow-y-auto scrollbar-hide flex flex-col items-center"
            >
                <div className="w-full max-w-3xl px-4 flex flex-col min-h-full">
                    
                    {haveChat ? (
                        <div className="flex-1 flex flex-col justify-center animate-in fade-in duration-700">
                            
                            <div className="flex flex-col items-center text-center mb-10">
                                <div className="mb-6">
                                    <Sparkles size={32} className="text-gray-900" />
                                </div>
                                <h1 className="text-3xl md:text-4xl font-medium text-gray-800 tracking-tight">
                                    Ask our AI anything about me..
                                </h1>
                            </div>

                            <div className="w-full max-w-2xl mx-auto mb-10">
                                {/* ✅ Paggamit ng stable component */}
                                <InputForm input={input} setInput={setInput} handleSend={handleSend} isLoading={isLoading} />
                            </div>

                            <div className="w-full max-w-2xl mx-auto px-4 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
                                <p className="text-[#D94E28] font-semibold text-xs mb-4 uppercase tracking-widest">
                                    Suggestions
                                </p>
                                <div className="flex flex-col items-start gap-3">
                                    {[
                                        "Send me the whole project that you have",
                                        "Show your skills",
                                        "How can you help my business?",
                    
                                    ].map((text) => (
                                        <button
                                            key={text}
                                            onClick={() => handleSuggest(text)}
                                            className="text-gray-500 hover:text-black text-lg font-normal transition-all text-left hover:translate-x-1 transform"
                                        >
                                            {text}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="pt-10 space-y-8 pb-10">
                            {messages.map((msg, index) => (
                                <div 
                                    key={index} 
                                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2`}
                                >
                                    <div className={`max-w-[85%] rounded-2xl px-6 py-4 ${
                                        msg.role === 'user' 
                                        ? 'bg-gray-100 text-gray-800' 
                                        : 'bg-whit'
                                    }`}>
                                        {msg.role === 'assistant' ? (
                                            <div className="prose prose-sm max-w-none prose-p:leading-relaxed">
                                                <ReactMarkdown>{msg.content}</ReactMarkdown>
                                            </div>
                                        ) : (
                                            <p className="text-base">{msg.content}</p>
                                        )}
                                    </div>
                                </div>
                            ))}

                            {isLoading && (
                                <div className="flex justify-start animate-pulse">
                                    <div className="bg-white border border-gray-100 px-5 py-3 rounded-2xl italic text-gray-400">
                                        Rocky AI Studio is thinking...
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {!haveChat && (
                <div className="w-full flex justify-center bg-white pb-8 pt-2 animate-in slide-in-from-bottom-4">
                    <div className="w-full max-w-2xl px-4">
                        {/* ✅ Paggamit ng stable component */}
                        <InputForm input={input} setInput={setInput} handleSend={handleSend} isLoading={isLoading} />
                    </div>
                </div>
            )}

            <AuthModal
                isOpen={showAuth}
                onClose={() => { if (isAuthenticated) setShowAuth(false); }}
            />
        </div>
    );
};

export default Chatpage;