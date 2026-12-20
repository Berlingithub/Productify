// this is comming from documentation. You don't have to remember

import {defineConfig} from "drizzle-kit"
import { ENV } from "./src/config/env"

export default defineConfig({
 schema: "./src/db/schema.ts",
 dialect: "postgresql",
 dbCredentials: {
    url: ENV.DATABASE_URL!,
 }
})

