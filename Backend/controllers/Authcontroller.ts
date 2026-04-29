import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import User from "../model/UserModel.js";

const generateToken = (userId: string, name: string, profile: number): string =>
    jwt.sign(
        { id: userId, name, profile }, // ← isama name + profile sa token
        process.env.JWT_SECRET as string,
        { expiresIn: "7d" }
    );

const randomProfile = (): number => Math.floor(Math.random() * 20) + 1;

// POST /auth/signup
export const Signup = async (req: Request, res: Response): Promise<void> => {
    try {
        const { name, password } = req.body;

        if (!name || !password) {
            res.status(400).json({ message: "Name and password are required." });
            return;
        }

        const existing = await User.findOne({ name });
        if (existing) {
            res.status(409).json({ message: "Username already taken." });
            return;
        }

        const profile = randomProfile();
        const user = await User.create({ name, password, profile });
        const token = generateToken(user._id.toString(), user.name, user.profile);

        res.status(201).json({
            token,
            user: { id: user._id, name: user.name, profile: user.profile },
        });
    } catch {
        res.status(500).json({ message: "Server error during signup." });
    }
};

// POST /auth/login
export const Login = async (req: Request, res: Response): Promise<void> => {
    try {
        const { name, password } = req.body;

        if (!name || !password) {
            res.status(400).json({ message: "Name and password are required." });
            return;
        }

        const user = await User.findOne({ name });
        if (!user || user.password !== password) {
            res.status(401).json({ message: "Invalid credentials." });
            return;
        }

        const token = generateToken(user._id.toString(), user.name, user.profile);

        res.status(200).json({
            token,
            user: { id: user._id, name: user.name, profile: user.profile },
        });
    } catch {
        res.status(500).json({ message: "Server error during login." });
    }
};