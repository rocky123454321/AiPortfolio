import mongoose from "mongoose"; // <--- DAGDAGAN MO ITO
import type { Response } from "express";
import type { AuthRequest } from "../middlewares/Authmiddleware.js"; // plural, capital A
import Post from "../model/postModel.js";    
import { getIO } from "../socket.js";

// GET /community/posts
export const getPosts = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { search, tag } = req.query;
        const query: Record<string, unknown> = {};

        if (search) {
            query.content = { $regex: search, $options: "i" };
        }
        if (tag) {
            query.tag = tag;
        }

        const posts = await Post.find(query).sort({ createdAt: -1 });
        res.status(200).json(posts);
    } catch {
        res.status(500).json({ message: "Failed to fetch posts." });
    }
};

// POST /community/posts
export const createPost = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { content } = req.body;
        const image = req.file ? `/uploads/${req.file.filename}` : undefined;

        // ← DAGDAG ITO para makita kung may kulang
        console.log("REQ BODY:", req.body);
        console.log("REQ FILE:", req.file);
        console.log("USER ID:", req.userId);
        console.log("USER NAME:", req.userName);
        console.log("USER PROFILE:", req.userProfile);

        if (!content?.trim()) {
            res.status(400).json({ message: "Content is required." });
            return;
        }
        const post = await Post.create({
            user: req.userId,
            name: req.userName,
            profile: req.userProfile,
            content,
            image,
            likes: [],
            comments: [],
        });

        getIO().emit("new_post", post);
        res.status(201).json(post);
   } catch (error: any) {
    console.error("CREATE_POST ERROR:", error.message);
    res.status(500).json({ message: "Failed to create post.", error: error.message });
}
};

// POST /community/posts/:id/like
export const likePost = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const userId = req.userId;

        if (!userId) {
            res.status(401).json({ message: "Unauthorized." });
            return;
        }

        const post = await Post.findById(id);
        if (!post) {
            res.status(404).json({ message: "Post not found." });
            return;
        }

        // Ngayon, gagana na ang line na ito dahil naka-import na ang mongoose sa taas
        const userObjectId = new mongoose.Types.ObjectId(userId);
        const alreadyLiked = post.likes.some((likeId) => likeId.equals(userObjectId));

        if (alreadyLiked) {
            post.likes = post.likes.filter((likeId) => !likeId.equals(userObjectId)) as any;
        } else {
            post.likes.push(userObjectId as any);
        }

        await post.save();

        if (typeof getIO === 'function') {
            getIO().emit("update_likes", { postId: post._id, likes: post.likes });
        }

        res.status(200).json({ likes: post.likes });
    } catch (error: any) {
        console.error("LIKE_ERROR:", error.message);
        res.status(500).json({ message: "Failed to like post.", error: error.message });
    }
};

// POST /community/posts/:id/comment
export const commentPost = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { text } = req.body;
        if (!text?.trim()) {
            res.status(400).json({ message: "Comment text is required." });
            return;
        }

        const post = await Post.findById(req.params.id);
        if (!post) {
            res.status(404).json({ message: "Post not found." });
            return;
        }

        const comment = {
            user: new mongoose.Types.ObjectId(req.userId!), // Mas safe kung ObjectId rin ito
            name: req.userName!,
            profile: req.userProfile!,
            text: text.trim(),
        };

        post.comments.push(comment as any);
        await post.save();

        const newComment = post.comments[post.comments.length - 1];
        getIO().emit("new_comment", { postId: post._id, comment: newComment });
        res.status(201).json(newComment);
    } catch (error: any) {
        res.status(500).json({ message: "Failed to add comment.", error: error.message });
    }
};