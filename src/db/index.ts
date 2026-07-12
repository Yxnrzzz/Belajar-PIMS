import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema";

const connectionUrl = process.env.DATABASE_URL || "mysql://root@localhost:3306/belajar_pims";

const poolConnection = mysql.createPool(connectionUrl);

export const db = drizzle(poolConnection, { schema, mode: "default" });
