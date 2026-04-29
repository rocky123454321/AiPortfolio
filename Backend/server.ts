import express from "express";
import { createServer } from "http";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import aiRoute from "./routes/aiRoute.js";
import authRouter from "./routes/authRouter.js";
import communityRouter from "./routes/Comunityrouter.js";
import connectDb from "./config/DB.js";
import { initSocket } from "./socket.js";

dotenv.config();

const app = express();
const server = createServer(app); // ← http server para sa socket.io

app.use(cors({
    origin: process.env.CLIENT_URL ?? "http://localhost:5173",
    credentials: true,
}));
//
app.use(express.json());
app.use("/uploads", express.static(path.join(process.cwd(), "uploads"))); // serve uploaded images

app.use("/ai", aiRoute);
app.use("/auth", authRouter);
app.use("/community", communityRouter);

app.get("/", (_, res) => res.send("server work"));

const startServer = async () => {
    try {
        await connectDb();
        initSocket(server); // ← init socket
        server.listen(3000, () => {
            console.log("http://localhost:3000");
        });
    } catch (error) {
        console.error("Server failed to start ❌", error);
    }
};

startServer();