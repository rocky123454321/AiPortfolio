
import { Server } from "socket.io";
import type { Server as HTTPServer } from "http";

let io: Server;

export const initSocket = (server: HTTPServer): void => {
    io = new Server(server, {
        cors: {
            origin: process.env.CLIENT_URL ?? "http://localhost:5173",
            methods: ["GET", "POST"],
        },
    });

    io.on("connection", (socket) => {
        console.log(`Socket connected: ${socket.id}`);
        socket.on("disconnect", () => {
            console.log(`Socket disconnected: ${socket.id}`);
        });
    });
};

export const getIO = (): Server => {
    if (!io) throw new Error("Socket.io not initialized.");
    return io;
};