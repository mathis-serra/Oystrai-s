//api/src/controllers/UserControllers.ts

import { Request, Response } from "express";
import { createUser } from "../services/UserServices";

export async function createUserController(req: Request, res: Response) {
  const { 
    nom, prenom
 } = req.body ?? {};
  if (typeof nom !== "string" || typeof prenom !== "string" || !nom || !prenom) {
    return res.status(400).json({ error: "nom et prenom sont requis" });
  }
  try {
    const user = await createUser(nom, prenom);
    res.status(201).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create user" });
  }
}