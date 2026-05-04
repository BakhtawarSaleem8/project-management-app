// src/routes/note.routes.js
import { Router } from "express";
import {
  createNote,
  getNotes,
  getNoteById,
  updateNote,
  deleteNote,
  convertActionItemToTask,
} from "../controllers/note.controllers.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.use(verifyJWT);

router.route("/:projectId")
  .get(getNotes)
  .post(createNote);

router.route("/:projectId/n/:noteId")
  .get(getNoteById)
  .put(updateNote)
  .delete(deleteNote);

// Convert action item to task
router.post("/:projectId/n/:noteId/action-items/:actionItemIndex/convert", convertActionItemToTask);

export default router;