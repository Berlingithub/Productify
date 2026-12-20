import dotenv from "dotenv";

dotenv.config({quiet: true});

// OR import "dotenv/config"

export const ENV = {
    PORT: Number(process.env.PORT) || 3000,
    DATABASE_URL: process.env.DATABASE_URL,
    NODE_ENV: process.env.NODE_ENV || "development",
    FRONTEND_URL: process.env.FRONTEND_URL,
    CLERK_PUBLISHABLE_KE: process.env.CLERK_PUBLISHABLE_KE,
    CLERK_SECRET_KEY: process.env.CLERK_SECRET_KEY,
     
};