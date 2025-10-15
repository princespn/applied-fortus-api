import express from "express";
import authRoutes from "./auth/auth.controller.js";
import userRoutes from "./user/user.contoller.js";
import adminRoutes from "./admin/admin.controller.js";
import autoRoutes from "./auto/auto.controller.js";

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/user", userRoutes);
router.use("/admin", adminRoutes);
router.use("/auto", autoRoutes);

export default router;
