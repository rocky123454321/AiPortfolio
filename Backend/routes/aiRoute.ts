import { Router } from "express";
import {
    Chats,
    About,
    Projects,
    Community,
    Settings
} from "../controllers/aiControllers.js";

const router = Router();

router.post("/chats",   Chats);
router.get("/about",   About);
router.get("/projects",   Projects);
router.get("/community",   Community);
router.get("/settings",   Settings);

export default router;