//api/src/index.ts


import "reflect-metadata";
import { AppDataSource } from "./data-source";
import userRoutes from "./routes/userRoutes";

const express = require('express') as typeof import('express');

async function main() {
  await AppDataSource.initialize();
  console.log("Connecté à la base de données");

  const app = express();

  app.use(express.json());
  app.use(userRoutes);

  

  app.listen(3000, () => {
    console.log("API en écoute sur le port 3000");
  });
}

main().catch((err) => {
  console.error("Échec du démarrage :", err);
  process.exit(1);
});
