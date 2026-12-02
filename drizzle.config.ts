import { defineConfig } from "drizzle-kit";

const tursoUrl = process.env.TURSO_URL;

if (!tursoUrl) {
    throw new Error("TURSO_URL environment variable is required");
}

export default defineConfig({
    schema: "./drizzle/schema.ts",
    out: "./drizzle",
    dialect: "turso",
    dbCredentials: {
        url: tursoUrl,
        authToken: process.env.TURSO_TOKEN
    }
})