import { neon } from "@neondatabase/serverless"

export function getDb() {
  if (typeof window !== "undefined") {
    throw new Error("Database client cannot be used in the browser.")
  }

  const databaseUrl = process.env.DATABASE_URL
  if (!databaseUrl) {
    throw new Error("DATABASE_URL environment variable is not configured.")
  }

  return neon(databaseUrl)
}
