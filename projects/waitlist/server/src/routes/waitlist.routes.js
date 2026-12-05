// Author: Vulcan CodeWorks
// Routes map an HTTP method + URL to middleware and a controller action.
// They do not contain SQL or business rules.
import { Router } from "express";
import { createWaitlistController } from "../controllers/waitlist.controller.js";
import { waitlistRepository } from "../repositories/waitlist.repository.js";
import { createWaitlistService } from "../services/waitlist.service.js";
import { validateRequest } from "../middleware/validate-request.js";
import { joinWaitlistSchema } from "../validators/waitlist.validator.js";

const router = Router();
const service = createWaitlistService(waitlistRepository);
const controller = createWaitlistController(service);

router.post("/",
  validateRequest(joinWaitlistSchema),
  controller.join
);

export default router;
