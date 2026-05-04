// src/controllers/note.controllers.js
import { ProjectNote } from "../models/note.models.js";
import { Project } from "../models/project.models.js";
import { ApiResponse } from "../utils/api-response.js";
import { ApiError } from "../utils/api-error.js";
import { asyncHandler } from "../utils/async-handler.js";
import mongoose from "mongoose";
import { logActivity } from "./activity.controller.js";
import { logNoteActivity } from "../utils/activity.helper.js";

const createNote = asyncHandler(async (req, res) => {
  const { projectId } = req.params;
  const { title, content, category, linkedTasks, actionItems, tags } = req.body;

  if (!title || !content) {
    throw new ApiError(400, "Title and content are required");
  }

  const project = await Project.findById(projectId);
  if (!project) {
    throw new ApiError(404, "Project not found");
  }

  const note = await ProjectNote.create({
    project: new mongoose.Types.ObjectId(projectId),
    createdBy: req.user._id,
    title: title.trim(),
    content: content.trim(),
    category: category || "general",
    linkedTasks: linkedTasks || [],
    actionItems: actionItems || [],
    tags: tags || [],
  });

  const populatedNote = await ProjectNote.findById(note._id)
    .populate("createdBy", "username fullName avatar")
    .populate("linkedTasks", "title status")
    .populate("actionItems.assignedTo", "username fullName");

    await logNoteActivity(req, populatedNote, "created_note");
  return res.status(201).json(new ApiResponse(201, populatedNote, "Note created successfully"));
});

const getNotes = asyncHandler(async (req, res) => {
  const { projectId } = req.params;
  const { category } = req.query;

  const filter = { project: projectId };
  if (category && category !== "all") {
    filter.category = category;
  }

  const notes = await ProjectNote.find(filter)
    .populate("createdBy", "username fullName avatar")
    .populate("linkedTasks", "title status")
    .populate("actionItems.assignedTo", "username fullName")
    .sort({ createdAt: -1 });

  return res.status(200).json(new ApiResponse(200, notes, "Notes fetched successfully"));
});

const getNoteById = asyncHandler(async (req, res) => {
  const { noteId } = req.params;
  const note = await ProjectNote.findById(noteId)
    .populate("createdBy", "username fullName avatar")
    .populate("linkedTasks", "title status description")
    .populate("actionItems.assignedTo", "username fullName")
    .populate("actionItems.convertedTaskId", "title status");

  if (!note) {
    throw new ApiError(404, "Note not found");
  }
  return res.status(200).json(new ApiResponse(200, note, "Note fetched successfully"));
});

const updateNote = asyncHandler(async (req, res) => {
  const { noteId } = req.params;
  const { title, content, category, linkedTasks, actionItems, tags } = req.body;

  const note = await ProjectNote.findById(noteId);
  if (!note) throw new ApiError(404, "Note not found");

  // Only update fields that are provided
  if (title !== undefined) note.title = title;
  if (content !== undefined) note.content = content;
  if (category !== undefined) note.category = category;
  if (linkedTasks !== undefined) note.linkedTasks = linkedTasks;
  if (actionItems !== undefined) note.actionItems = actionItems;
  if (tags !== undefined) note.tags = tags;
  
  note.updatedBy = req.user._id;
  await note.save();

  const updatedNote = await ProjectNote.findById(note._id)
    .populate("createdBy", "username fullName avatar")
    .populate("linkedTasks", "title status")
    .populate("actionItems.assignedTo", "username fullName");

    await logNoteActivity(req, note, "updated_note");
  return res.status(200).json(new ApiResponse(200, updatedNote, "Note updated successfully"));
});

const deleteNote = asyncHandler(async (req, res) => {
  const { noteId } = req.params;
  const note = await ProjectNote.findByIdAndDelete(noteId);
  if (!note) throw new ApiError(404, "Note not found");

  await logNoteActivity(req, note, "deleted_note");
  return res.status(200).json(new ApiResponse(200, {}, "Note deleted successfully"));
});

// Convert action item to task
const convertActionItemToTask = asyncHandler(async (req, res) => {
  const { noteId, actionItemIndex } = req.params;
  
  const note = await ProjectNote.findById(noteId);
  if (!note) throw new ApiError(404, "Note not found");

  const actionItem = note.actionItems[actionItemIndex];
  if (!actionItem) throw new ApiError(404, "Action item not found");
  if (actionItem.status === "converted") throw new ApiError(400, "Action item already converted to task");

  // Create task from action item
  const Task = mongoose.model("Task");
  const task = await Task.create({
    project: note.project,
    title: actionItem.description,
    description: `Created from note: ${note.title}`,
    assignedTo: actionItem.assignedTo,
    status: "todo",
    createdBy: req.user._id,
  });

  // Update action item status
  actionItem.status = "converted";
  actionItem.convertedTaskId = task._id;
  await note.save();

  await logActivity({
  projectId: note.project,
  userId: req.user._id,
  action: "converted_action_item",
  entity: "action_item",
  entityId: note._id,
  details: {
    actionItemDescription: actionItem.description,
    convertedTaskId: task._id
  }
});
  return res.status(201).json(new ApiResponse(201, { note, task }, "Action item converted to task"));
});

export { createNote, getNotes, getNoteById, updateNote, deleteNote, convertActionItemToTask };