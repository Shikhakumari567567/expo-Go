import { Router } from "express";
import { createMessage, listMessages } from "../controllers/messageController.js";
import { protect } from "../middleware/authMiddleware.js";
const router = Router();
router.use(protect);
router.post("/", createMessage);
router.get("/:projectId", listMessages);
export default router;
