//api/src/data-sources.ts


import "reflect-metadata";
import { existsSync } from "node:fs";
import { DataSource } from "typeorm";


import { User } from "./entities/User";

if (existsSync(".env")) {
  process.loadEnvFile(".env");
}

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
  username: requireEnv("POSTGRES_USER"),
  password: requireEnv("POSTGRES_PASSWORD"),
  database: requireEnv("POSTGRES_NAME"),
  synchronize: process.env.POSTGRES_SYNCHRONIZE === "true",
  logging: false,
  entities: [User],
  subscribers: [],
  migrations: [],
});
