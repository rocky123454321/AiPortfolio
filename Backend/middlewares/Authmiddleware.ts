import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
    userId?: string;
    userName?: string;
    userProfile?: number;
}

export const authenticate = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
): Promise<void> => {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
        res.status(401).json({ message: "No token provided." });
        return;
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as {
            id: string;
            name: string;
            profile: number;
        };
        req.userId = decoded.id;
        req.userName = decoded.name;
        req.userProfile = decoded.profile;
        next();
    } catch {
        res.status(401).json({ message: "Invalid or expired token." });
    }
};