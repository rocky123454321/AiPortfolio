import { useState, useEffect } from "react";
import { useAuthStore } from "../stores/useAuthStore";
import { X, User, Lock, Sparkles } from "lucide-react";

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
}

type Tab = "login" | "signup";

export const AuthModal = ({ isOpen, onClose }: AuthModalProps) => {
    const { login, signup, isAuthenticated } = useAuthStore();
    const [tab, setTab] = useState<Tab>("login");
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isAuthenticated) onClose();
    }, [isAuthenticated, onClose]);

    useEffect(() => {
        setName("");
        setPassword("");
        setError("");
    }, [tab]);

    const handleSubmit = async () => {
        if (!name.trim() || !password.trim()) {
            setError("Please fill in all fields.");
            return;
        }
        setLoading(true);
        setError("");
        try {
            if (tab === "login") {
                await login(name.trim(), password);
            } else {
                await signup(name.trim(), password);
            }
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : "Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <div className="w-full max-w-sm bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden">

                    {/* Top orange accent — same feel as orange-500 sa sidebar */}
                    <div className="h-1 w-full bg-gradient-to-r from-orange-400 to-orange-600" />

                    {/* Header */}
                    <div className="flex items-start justify-between px-6 pt-6 pb-2">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-orange-50 rounded-xl">
                                <Sparkles size={18} className="text-orange-500" />
                            </div>
                            <div>
                                <h2 className="text-base font-bold text-gray-800">
                                    Rocky AI Studio
                                </h2>
                                <p className="text-xs text-gray-500">
                                    {tab === "login" ? "Welcome back!" : "Create your account"}
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-1 hover:bg-gray-100 rounded-md border border-gray-200 transition-colors"
                        >
                            <X size={16} className="text-gray-500" />
                        </button>
                    </div>

                    {/* Tabs */}
                    <div className="flex mx-6 mt-5 bg-gray-100 rounded-lg p-1 gap-1">
                        {(["login", "signup"] as Tab[]).map((t) => (
                            <button
                                key={t}
                                onClick={() => setTab(t)}
                                className={`flex-1 py-1.5 text-sm font-semibold rounded-md transition-all duration-200 ${
                                    tab === t
                                        ? "bg-white text-gray-800 shadow-sm border border-gray-200"
                                        : "text-gray-500 hover:text-gray-700"
                                }`}
                            >
                                {t === "login" ? "Log In" : "Sign Up"}
                            </button>
                        ))}
                    </div>

                    {/* Form */}
                    <div className="px-6 py-5 flex flex-col gap-3">

                        {/* Username */}
                        <div>
                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1.5 block">
                                Username
                            </label>
                            <div className="flex items-center gap-2.5 border border-gray-200 rounded-lg px-3 py-2.5 focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-50 transition-all">
                                <User size={15} className="text-gray-400 flex-shrink-0" />
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                                    placeholder="e.g. anonymous_fox"
                                    className="flex-1 bg-transparent border-none outline-none text-sm text-gray-700 placeholder-gray-400"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1.5 block">
                                Password
                            </label>
                            <div className="flex items-center gap-2.5 border border-gray-200 rounded-lg px-3 py-2.5 focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-50 transition-all">
                                <Lock size={15} className="text-gray-400 flex-shrink-0" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                                    placeholder="••••••••"
                                    className="flex-1 bg-transparent border-none outline-none text-sm text-gray-700 placeholder-gray-400"
                                />
                            </div>
                        </div>

                        {/* Error */}
                        {error && (
                            <p className="text-red-500 text-xs bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                                {error}
                            </p>
                        )}

                        {/* Signup note */}
                        {tab === "signup" && (
                            <p className="text-gray-400 text-xs flex items-center gap-1.5">
                                <span>🎭</span>
                                A random anonymous avatar will be assigned to you.
                            </p>
                        )}

                        {/* Submit */}
                        <button
                            onClick={handleSubmit}
                            disabled={loading}
                            className="w-full mt-1 bg-[#D94E28] text-white font-semibold text-sm py-2.5 rounded-lg hover:bg-[#BF3F1D] transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading
                                ? "Please wait..."
                                : tab === "login"
                                    ? "Log In"
                                    : "Create Account"}
                        </button>

                        {/* Switch tab hint */}
                        <p className="text-center text-xs text-gray-400">
                            {tab === "login" ? "Don't have an account? " : "Already have an account? "}
                            <button
                                onClick={() => setTab(tab === "login" ? "signup" : "login")}
                                className="text-orange-500 font-semibold hover:underline"
                            >
                                {tab === "login" ? "Sign up" : "Log in"}
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
};