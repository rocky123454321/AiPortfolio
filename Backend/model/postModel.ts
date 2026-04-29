import mongoose, { Schema, Document } from "mongoose";

export interface IComment {
    user: mongoose.Types.ObjectId;
    name: string;
    profile: number;
    text: string;
    createdAt: Date;
}

export interface IPost extends Document {
    user: mongoose.Types.ObjectId;
    name: string;
    profile: number;
    content: string;
    image?: string;
    likes: mongoose.Types.ObjectId[];
    comments: IComment[];
    createdAt: Date;
    updatedAt: Date;
}

const commentSchema = new Schema<IComment>(
    {
        user: { type: Schema.Types.ObjectId, ref: "User", required: true },
        name: { type: String, required: true },
        profile: { type: Number, required: true },
        text: { type: String, required: true },
    },
    { timestamps: true }
);

const postSchema = new Schema<IPost>(
    {
        user: { type: Schema.Types.ObjectId, ref: "User", required: true },
        name: { type: String, required: true },
        profile: { type: Number, required: true },
        content: { type: String, required: true },
        image: { type: String },
        likes: [{ type: Schema.Types.ObjectId, ref: "User" }],
        comments: [commentSchema],
    },
    { timestamps: true }
);

export default mongoose.model<IPost>("Post", postSchema);