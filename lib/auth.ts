import { betterAuth } from "better-auth";
import Database from "better-sqlite3";

const db = new Database("./better-auth.sqlite");

export const auth = betterAuth({
  database: db,
  secret: process.env.BETTER_AUTH_SECRET || "default-secret-change-me",
  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
  basePath: "/api/auth",
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID as string,
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    },
  },
  callbacks: {
    async jwt(data) {
      return data.token;
    },
    async session(data) {
      return data.session;
    },
  },
});
