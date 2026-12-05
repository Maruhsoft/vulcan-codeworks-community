// Author: Vulcan CodeWorks
// Keep environment access in one place so the rest of the application
// does not need to know how configuration is loaded.
import "dotenv/config";

export const env = {
  port: Number(process.env.PORT || 4000),
  clientOrigin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  databaseFile: process.env.DATABASE_FILE || "./data/waitlist.sqlite",
  nodeEnv: process.env.NODE_ENV || "development"
};
