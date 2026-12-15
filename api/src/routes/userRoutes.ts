import { Router } from "express";
import { createUserController } from "../controllers/UserControllers";

const router = Router();
router.post("/", createUserController);
export default router;