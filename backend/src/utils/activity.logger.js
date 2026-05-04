// src/utils/activityLogger.js
import mongoose from "mongoose";
import { Activity } from "../models/activity.models.js";

// Core logging function - this should be separate from controller
export const logActivity = async ({ projectId, userId, action, entity, entityId, details }) => {
  try {
    if (!projectId || !userId) {
      console.error("Missing required fields for activity log:", { projectId, userId });
      return;
    }
    
    await Activity.create({
      project: new mongoose.Types.ObjectId(projectId),
      user: new mongoose.Types.ObjectId(userId),
      action,
      entity,
      entityId: entityId ? new mongoose.Types.ObjectId(entityId) : undefined,
      details: details || {},
    });
  } catch (error) {
    console.error("Failed to log activity:", error);
  }
};

// Helper functions for specific entity types
export const logTaskActivity = async (req, task, action, details = {}) => {
  await logActivity({
    projectId: req.params.projectId || task.project,
    userId: req.user._id,
    action,
    entity: "task",
    entityId: task._id,
    details: {
      title: task.title,
      ...details
    }
  });
};

export const logNoteActivity = async (req, note, action, details = {}) => {
  await logActivity({
    projectId: req.params.projectId || note.project,
    userId: req.user._id,
    action,
    entity: "note",
    entityId: note._id,
    details: {
      title: note.title,
      ...details
    }
  });
};

export const logMemberActivity = async (req, memberEmail, action, role = null) => {
  await logActivity({
    projectId: req.params.projectId,
    userId: req.user._id,
    action,
    entity: "member",
    details: {
      memberEmail,
      role
    }
  });
};