import { Router } from "express";
import * as controller from "../controllers/sweets.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { isAdmin } from "../middlewares/admin.middleware.js";

const router = Router();

router.get("/", authenticate, controller.listSweets);
router.post("/", authenticate, isAdmin, controller.addSweet);
router.put("/:id", authenticate, isAdmin, controller.editSweet);
router.delete("/:id", authenticate, isAdmin, controller.removeSweet);

router.post("/:id/purchase", authenticate, controller.purchase);
router.post("/:id/restock", authenticate, isAdmin, controller.restock);

export default router;