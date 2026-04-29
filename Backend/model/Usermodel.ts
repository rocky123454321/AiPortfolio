import mongoose, { Schema ,Document } from "mongoose";

export interface InUser extends Document {
    profile: number;
    name: string;
    password: string;
    createdAt: Date;
    updatedAt: Date;
}

const userSchema = new Schema<InUser>({
    profile:{type: Number , min:1 , max:20},
    name: {type: String, required: true , unique:true},
    password: {type: String, required: true },
},{ timestamps: true });

export default mongoose.model<InUser>("User", userSchema);