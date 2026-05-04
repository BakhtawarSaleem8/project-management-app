// src/routes/activity.routes.js
import { Router } from "express";
import { getProjectActivities } from "../controllers/activity.controllers.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

// All activity routes require authentication
router.use(verifyJWT);

// Get activities for a specific project
router.route("/:projectId/activity")
  .get(getProjectActivities);

export default router;