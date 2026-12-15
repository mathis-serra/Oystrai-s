import { Express } from "express";
import { createUser } from "../services/UserServices";


const express = require('express') as typeof import('express');

const app: Express = express();

app.post("/users", async (req, res) => {
  try {
    const { name, surname } = req.body;
    const user = await createUser(name, surname);
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ error: "Failed to create user" });
  }
});