import { Router } from "express";
import multer from "multer";
import path from "path";
import { getPosts, createPost, likePost, commentPost } from "../controllers/communityController.js";
import { authenticate } from "../middlewares/Authmiddleware.js";

const storage = multer.diskStorage({
    destination: "uploads/",
    filename: (_, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`);
    },
});

const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
    fileFilter: (_, file, cb) => {
        const allowed = /jpeg|jpg|png|webp/;
        const valid = allowed.test(path.extname(file.originalname).toLowerCase());
        cb(null, valid);
    },
});

const router = Router();

router.get("/posts", getPosts);
router.post("/posts", authenticate, upload.single("image"), createPost);
router.post("/posts/:id/like", authenticate, likePost);
router.post("/posts/:id/comment", authenticate, commentPost);

export default router;