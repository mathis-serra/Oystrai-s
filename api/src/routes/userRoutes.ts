//api/src/routes/UserRoutes.ts

import { Router } from "express";
import { createUserController } from "../controllers/UserControllers";

const router = Router();
router.post("/user", createUserController);
export default router;
