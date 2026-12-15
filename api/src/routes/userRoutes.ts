import { Router } from "express";
import { createUserController } from "../Controllers/UserControllers";

const router = Router();
router.post("/", createUserController);
export default router;