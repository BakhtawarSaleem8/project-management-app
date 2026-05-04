// src/models/note.model.js
import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
  project: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Project",
    required: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  content: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ["meeting_notes", "technical_spec", "decision_log", "project_brief", "general"],
    default: "general",
  },
  // Link to specific tasks this note references
  linkedTasks: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Task",
  }],
  // Action items from meetings that can become tasks
  actionItems: [{
    description: { type: String, required: true },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    status: {
      type: String,
      enum: ["pending", "converted", "completed"],
      default: "pending",
    },
    convertedTaskId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Task",
    },
  }],
  tags: [String],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
}, { timestamps: true });

export const ProjectNote = mongoose.model("Note", noteSchema);