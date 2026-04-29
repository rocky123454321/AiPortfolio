import { useState, useEffect, useRef } from "react";
import {
  MessageCircle, Heart, Users, TrendingUp,
  Plus, MoreHorizontal, Search, Award, Flame,
  X, Image, Send
} from "lucide-react";
import { useAuthStore } from "../stores/useAuthStore";
import { io, Socket } from "socket.io-client";

const API = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

interface Comment {
  _id: string;
  user: string;
  name: string;
  profile: number;
  text: string;
  createdAt: string;
}

interface Post {
  _id: string;
  user: string;
  name: string;
  profile: number;
  content: string;
  image?: string;
  likes: string[];
  comments: Comment[];
  createdAt: string;
}

const timeAgo = (date: string) => {
  const diff = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
};

const Community = () => {
  const { user, token } = useAuthStore();
  const [posts, setPosts] = useState<Post[]>([]);
  const [search, setSearch] = useState("");
  const [showNewPost, setShowNewPost] = useState(false);
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [commentText, setCommentText] = useState<Record<string, string>>({});
  const [openComments, setOpenComments] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);
  const socketRef = useRef<Socket | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  // Fetch posts
  const fetchPosts = async (q = "") => {
    const res = await fetch(`${API}/community/posts?search=${q}`);
    const data = await res.json();
    setPosts(data);
  };

  useEffect(() => {
    fetchPosts();

    // Socket.io
    socketRef.current = io(API);
    const socket = socketRef.current;

    socket.on("new_post", (post: Post) => {
      setPosts((prev) => [post, ...prev]);
    });

    socket.on("update_likes", ({ postId, likes }: { postId: string; likes: string[] }) => {
      setPosts((prev) =>
        prev.map((p) => (p._id === postId ? { ...p, likes } : p))
      );
    });

    socket.on("new_comment", ({ postId, comment }: { postId: string; comment: Comment }) => {
      setPosts((prev) =>
        prev.map((p) =>
          p._id === postId ? { ...p, comments: [...p.comments, comment] } : p
        )
      );
    });

    return () => { socket.disconnect(); };
  }, []);

  // Search debounce
  useEffect(() => {
    const t = setTimeout(() => fetchPosts(search), 400);
    return () => clearTimeout(t);
  }, [search]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };
  const handlePost = async () => {
    // 1. Basic Validation
    if (!content.trim() || !token) return;
    
    setLoading(true);
  
    // 2. FormData Setup
    const form = new FormData();
    form.append("content", content); // Siguraduhin na string ito
  
    // 3. Image Logic - Isama lang kung may totoong file
    if (imageFile && imageFile instanceof File) {
      form.append("image", imageFile); 
    }
  
    try {
      const res = await fetch(`${API}/community/posts`, {
        method: "POST",
        headers: {
          // IMPORTANT: Huwag maglagay ng 'Content-Type': 'multipart/form-data'
          // Hayaan ang fetch ang mag-calculate ng "boundary"
          Authorization: `Bearer ${token}`,
        },
        body: form,
      });
  
      if (!res.ok) {
        // Para makita natin kung bakit nag-500
        const errorData = await res.json();
        console.error("Backend Error Details:", errorData);
        throw new Error(errorData.message || "Failed to create post.");
      }
  
      // 4. Success - Clear State
      const newPost = await res.json();
      console.log("Post Created:", newPost);
      
      setContent("");
      setImageFile(null);
      setImagePreview(null);
      setShowNewPost(false);
  
    } catch (err) {
      console.error("Frontend Post Error:", err);
      alert("Check your backend console for more details.");
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (postId: string) => {
    if (!token) return;
    await fetch(`${API}/community/posts/${postId}/like`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
  };

  const handleComment = async (postId: string) => {
    const text = commentText[postId];
    if (!text?.trim() || !token) return;
    await fetch(`${API}/community/posts/${postId}/comment`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ text }),
    });
    setCommentText((prev) => ({ ...prev, [postId]: "" }));
  };

  const isLiked = (post: Post) => !!user && post.likes.includes(user.id);

  return (
    <div className="flex-1 bg-[#F9FAFB] min-h-screen p-6 md:p-10 overflow-y-auto">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Community</h1>
            <p className="text-gray-500 text-sm mt-1">Share ideas, get feedback, and grow with other creators.</p>
          </div>
          <div className="flex gap-3">
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search posts..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all w-64"
              />
            </div>
            {user && (
              <button
                onClick={() => setShowNewPost(true)}
                className="flex items-center gap-2 px-6 py-2.5 bg-[#D94E28] text-white rounded-xl font-bold text-sm hover:bg-[#BF3F1D] transition-all shadow-lg shadow-orange-200"
              >
                <Plus size={18} />
                New Post
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Feed */}
          <div className="lg:col-span-8 space-y-6">
            {posts.length === 0 && (
              <div className="text-center py-20 text-gray-400">
                <p className="text-lg font-medium">No posts yet.</p>
                <p className="text-sm mt-1">Be the first to share something!</p>
              </div>
            )}

            {posts.map((post) => (
              <div key={post._id} className="bg-white border border-gray-100 rounded-[28px] p-6 shadow-sm hover:shadow-md transition-all duration-300">
                
                {/* Post Header */}
                <div className="flex justify-between items-start mb-5">
                  <div className="flex gap-4">
                    <div className="relative">
                      <img
                        src={`/assets/profiles/avatar_${post.profile}.png`}
                        alt={post.name}
                        className="w-12 h-12 rounded-full bg-gray-100 object-cover"
                      />
                      <div className="absolute -bottom-1 -right-1 bg-green-500 border-2 border-white w-3.5 h-3.5 rounded-full" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{post.name}</h4>
                      <p className="text-xs text-gray-400 mt-0.5">{timeAgo(post.createdAt)}</p>
                    </div>
                  </div>
                  <button className="text-gray-400 hover:bg-gray-50 p-2 rounded-full">
                    <MoreHorizontal size={20} />
                  </button>
                </div>

                {/* Content */}
                <p className="text-gray-700 leading-relaxed mb-5 text-[15px]">{post.content}</p>

                {post.image && (
                  <div className="mb-5 rounded-[20px] overflow-hidden border border-gray-100">
                    <img src={`${API}${post.image}`} alt="Post" className="w-full max-h-[400px] object-cover" />
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-6 pt-4 border-t border-gray-50">
                  <button
                    onClick={() => handleLike(post._id)}
                    className={`flex items-center gap-2 transition-colors group ${isLiked(post) ? "text-[#D94E28]" : "text-gray-500 hover:text-[#D94E28]"}`}
                  >
                    <div className="p-2 rounded-full group-hover:bg-orange-50">
                      <Heart size={18} fill={isLiked(post) ? "#D94E28" : "none"} />
                    </div>
                    <span className="text-sm font-semibold">{post.likes.length}</span>
                  </button>

                  <button
                    onClick={() => setOpenComments((prev) => ({ ...prev, [post._id]: !prev[post._id] }))}
                    className="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors group"
                  >
                    <div className="p-2 rounded-full group-hover:bg-blue-50">
                      <MessageCircle size={18} />
                    </div>
                    <span className="text-sm font-semibold">{post.comments.length}</span>
                  </button>
                </div>

                {/* Comments */}
                {openComments[post._id] && (
                  <div className="mt-4 space-y-3">
                    {post.comments.map((c) => (
                      <div key={c._id} className="flex gap-3 items-start">
                        <img
                          src={`/assets/profiles/avatar_${c.profile}.png`}
                          className="w-8 h-8 rounded-full object-cover bg-gray-100 flex-shrink-0"
                        />
                        <div className="bg-gray-50 rounded-2xl px-4 py-2.5 flex-1">
                          <p className="text-xs font-bold text-gray-700">{c.name}</p>
                          <p className="text-sm text-gray-600 mt-0.5">{c.text}</p>
                        </div>
                      </div>
                    ))}

                    {user && (
                      <div className="flex gap-3 items-center mt-2">
                        <img
                          src={`/assets/profiles/avatar_${user.profile}.png`}
                          className="w-8 h-8 rounded-full object-cover bg-gray-100 flex-shrink-0"
                        />
                        <div className="flex-1 flex gap-2">
                          <input
                            type="text"
                            placeholder="Write a comment..."
                            value={commentText[post._id] ?? ""}
                            onChange={(e) => setCommentText((prev) => ({ ...prev, [post._id]: e.target.value }))}
                            onKeyDown={(e) => e.key === "Enter" && handleComment(post._id)}
                            className="flex-1 border border-gray-200 bg-gray-50 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-[#D94E28] transition"
                          />
                          <button
                            onClick={() => handleComment(post._id)}
                            className="p-2 bg-[#D94E28] text-white rounded-xl hover:bg-[#BF3F1D] transition"
                          >
                            <Send size={16} />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-gray-100 rounded-[28px] p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Users size={18} className="text-[#D94E28]" />
                Community Stats
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-2xl">
                  <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Posts</p>
                  <p className="text-xl font-black text-gray-800">{posts.length}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-2xl">
                  <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Online</p>
                  <p className="text-xl font-black text-green-600">1</p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-[28px] p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <TrendingUp size={18} className="text-[#D94E28]" />
                Trending Groups
              </h3>
              <div className="space-y-4">
                {[
                  { name: "React Developers", members: "1.2k", icon: <Users size={16} /> },
                  { name: "AI Artists", members: "850", icon: <Flame size={16} /> },
                  { name: "Digital Marketers", members: "2.1k", icon: <TrendingUp size={16} /> },
                ].map((group, i) => (
                  <div key={i} className="flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-orange-50 text-[#D94E28] rounded-xl flex items-center justify-center group-hover:bg-[#D94E28] group-hover:text-white transition-all">
                        {group.icon}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-800">{group.name}</p>
                        <p className="text-[10px] text-gray-400 font-medium">{group.members} members</p>
                      </div>
                    </div>
                    <button className="text-[10px] font-bold text-[#D94E28] hover:underline">JOIN</button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#D94E28] to-orange-600 rounded-[28px] p-6 text-white shadow-lg shadow-orange-200">
              <Award className="mb-3 text-orange-200" size={32} />
              <h3 className="font-bold text-lg mb-1">Pro Membership</h3>
              <p className="text-orange-100 text-xs leading-relaxed mb-4">
                Get exclusive access to premium AI assets and priority support.
              </p>
              <button className="w-full py-2.5 bg-white text-[#D94E28] rounded-xl font-bold text-sm hover:bg-orange-50 transition-colors">
                Upgrade Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* New Post Modal */}
      {showNewPost && (
        <>
          <div className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm" onClick={() => setShowNewPost(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="w-full max-w-lg bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden">
              <div className="h-1 w-full bg-[#D94E28]" />
              <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <img
                    src={`/assets/profiles/avatar_${user?.profile}.png`}
                    className="w-10 h-10 rounded-full object-cover bg-gray-100"
                  />
                  <div>
                    <p className="font-bold text-gray-800 text-sm">{user?.name}</p>
                    <p className="text-xs text-gray-400">Posting to Community</p>
                  </div>
                </div>
                <button onClick={() => setShowNewPost(false)} className="p-1.5 hover:bg-gray-100 rounded-lg border border-gray-200">
                  <X size={16} className="text-gray-500" />
                </button>
              </div>

              <div className="px-6 py-5 space-y-4">
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="What's on your mind?"
                  rows={4}
                  className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#D94E28] focus:bg-white transition resize-none"
                />

                {imagePreview && (
                  <div className="relative rounded-xl overflow-hidden border border-gray-100">
                    <img src={imagePreview} className="w-full max-h-48 object-cover" />
                    <button
                      onClick={() => { setImageFile(null); setImagePreview(null); }}
                      className="absolute top-2 right-2 bg-white border border-gray-200 rounded-full p-1 shadow"
                    >
                      <X size={14} className="text-gray-600" />
                    </button>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <button
                    onClick={() => fileRef.current?.click()}
                    className="flex items-center gap-2 text-gray-500 hover:text-[#D94E28] text-sm font-medium transition"
                  >
                    <Image size={18} />
                    Add Image
                  </button>
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImageChange} />

                  <button
                    onClick={handlePost}
                    disabled={loading || !content.trim()}
                    className="px-6 py-2.5 bg-[#D94E28] text-white rounded-xl font-bold text-sm hover:bg-[#BF3F1D] transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? "Posting..." : "Post"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Community;