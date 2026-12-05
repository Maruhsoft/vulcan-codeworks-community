// Author: Vulcan CodeWorks
// Compose the HTTP application here. server.js only starts listening,
// which makes app.js easier to import into automated tests later.
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { env } from "./config/env.js";
import waitlistRoutes from "./routes/waitlist.routes.js";
import { errorHandler } from "./middleware/error-handler.js";

export const app = express();

app.use(helmet());
app.use(cors({ origin: env.clientOrigin }));
app.use(express.json({ limit: "10kb" }));

// A modest limit protects the public form from accidental or automated floods.
// Tune this for the deployment platform and expected traffic.
app.use("/api/", rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-7",
  legacyHeaders: false
}));

app.get("/api/health", (request, response) => {
  response.json({ success: true, message: "Waitlist API is running." });
});

app.use("/api/waitlist", waitlistRoutes);
app.use((request, response) => {
  response.status(404).json({ success: false, message: "Route not found." });
});
app.use(errorHandler);
