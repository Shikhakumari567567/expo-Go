import { Router } from "express";
import { listServices, createService } from "../controllers/serviceController.js";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
const router = Router();
router.get("/", listServices);
router.post("/", protect, allowRoles("admin"), createService);
export default router;
