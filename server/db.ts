import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
import * as schema from "@shared/schema";
import path from "path";

// Initialiser la base de données locale
const sqlite = new Database(path.join(process.cwd(), "sqlite.db"));
export const db = drizzle(sqlite, { schema });
