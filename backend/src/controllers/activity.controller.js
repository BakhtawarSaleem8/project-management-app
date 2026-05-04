// src/controllers/activity.controllers.js
import { Activity } from "../models/activity.model.js";
import { ApiResponse } from "../utils/api-response.js";
import { asyncHandler } from "../utils/async-handler.js";
import mongoose from "mongoose";

// Helper function to format activity messages
const formatActivityMessage = (activity) => {
  const userName = activity.user?.fullName || activity.user?.username || "Someone";
  const details = activity.details || {};
  
  const messages = {
    created_task: `${userName} created task "${details.title || 'Untitled'}"`,
    updated_task: `${userName} updated task "${details.title || 'Untitled'}"`,
    deleted_task: `${userName} deleted task "${details.title || 'Untitled'}"`,
    completed_task: `${userName} completed task "${details.title || 'Untitled'}"`,
    moved_task: `${userName} moved task "${details.title}" from ${details.from} to ${details.to}`,
    created_note: `${userName} created note "${details.title || 'Untitled'}"`,
    updated_note: `${userName} updated note "${details.title || 'Untitled'}"`,
    deleted_note: `${userName} deleted note "${details.title || 'Untitled'}"`,
    converted_action_item: `${userName} converted action item "${details.actionItemDescription}" to a task`,
    added_member: `${userName} added ${details.memberEmail || 'a new member'} as ${details.role}`,
    updated_member_role: `${userName} updated member role to ${details.role}`,
    removed_member: `${userName} removed a member from the project`,
    updated_project: `${userName} updated project settings`,
    deleted_project: `${userName} deleted the project`
  };
  
  return messages[activity.action] || `${userName} performed ${activity.action}`;
};

const getIconType = (action) => {
  if (action.includes('task')) return 'task';
  if (action.includes('note')) return 'note';
  if (action.includes('member')) return 'member';
  if (action.includes('project')) return 'project';
  if (action.includes('converted')) return 'conversion';
  return 'default';
};

const getProjectActivities = asyncHandler(async (req, res) => {
  const { projectId } = req.params;
  const { limit = 50, offset = 0 } = req.query;

  const activities = await Activity.aggregate([
    {
      $match: {
        project: new mongoose.Types.ObjectId(projectId),
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "user",
        foreignField: "_id",
        as: "user",
      },
    },
    {
      $unwind: "$user",
    },
    {
      $sort: { createdAt: -1 },
    },
    {
      $skip: parseInt(offset),
    },
    {
      $limit: parseInt(limit),
    },
    {
      $project: {
        action: 1,
        entity: 1,
        entityId: 1,
        details: 1,
        metadata: 1,
        createdAt: 1,
        "user._id": 1,
        "user.username": 1,
        "user.fullName": 1,
        "user.avatar": 1,
      },
    },
  ]);

  // Transform activities into a more readable format for frontend
  const formattedActivities = activities.map(activity => ({
    id: activity._id,
    user: activity.user,
    action: activity.action,
    entity: activity.entity,
    entityId: activity.entityId,
    details: activity.details,
    timestamp: activity.createdAt,
    message: formatActivityMessage(activity),
    iconType: getIconType(activity.action)
  }));

  return res
    .status(200)
    .json(new ApiResponse(200, formattedActivities, "Activities fetched successfully"));
});

export { getProjectActivities };