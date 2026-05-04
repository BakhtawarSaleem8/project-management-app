// src/models/activity.models.js
import mongoose, { Schema } from "mongoose";

const activitySchema = new Schema(
  {
    project: { 
      type: Schema.Types.ObjectId, 
      ref: "Project", 
      required: true 
    },
    user: { 
      type: Schema.Types.ObjectId, 
      ref: "User", 
      required: true 
    },
    action: { 
      type: String, 
      required: true,
      enum: [
        "created_task",
        "updated_task", 
        "deleted_task",
        "completed_task",
        "moved_task",
        "created_note",
        "updated_note",
        "deleted_note",
        "converted_action_item",
        "added_member",
        "updated_member_role",
        "removed_member",
        "updated_project",
        "deleted_project"
      ]
    },
    entity: { 
      type: String,
      enum: ["task", "note", "member", "project", "action_item"],
      required: true
    },
    entityId: { 
      type: Schema.Types.ObjectId,
      refPath: "entity"
    },
    details: {
      title: { type: String },
      from: { type: String },
      to: { type: String },
      role: { type: String },
      memberEmail: { type: String },
      actionItemDescription: { type: String }
    },
    metadata: {
      type: Schema.Types.Mixed,
      default: {}
    }
  },
  { timestamps: true }
);

// Add index for faster queries
activitySchema.index({ project: 1, createdAt: -1 });
activitySchema.index({ user: 1 });

export const Activity = mongoose.model("Activity", activitySchema);