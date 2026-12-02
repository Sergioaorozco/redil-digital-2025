import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { TURSO_URL, TURSO_TOKEN } from "astro:env/server";
import * as schema from "../../drizzle/schema";

const client = createClient({
    url: TURSO_URL,
    authToken: TURSO_TOKEN,
});

export const db = drizzle(client, { schema});