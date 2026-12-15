import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "./entities/User";

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Variable d'environnement manquante : ${name}`);
  }
  return value;
}

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST ?? "localhost",
  port: Number(process.env.DB_PORT ?? 5432),
  username: requireEnv("DB_USER"),
  password: requireEnv("DB_PASSWORD"),
  database: requireEnv("DB_NAME"),
  // Ne créer/modifier le schéma automatiquement qu'en dev local
  synchronize: process.env.DB_SYNCHRONIZE === "true",
  logging: false,
  entities: [User],
  subscribers: [],
  migrations: [],
});
