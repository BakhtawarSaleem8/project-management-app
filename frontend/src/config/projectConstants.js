// src/config/projectConstants.js

export const TEAL_DARK = 'rgb(8, 94, 83)';
export const GOLD = 'rgb(197, 187, 107)';
export const CREAM_BG = '#fef9ef';
export const BROWN_MUTED = '#b18164';
export const TEXT_DARK = '#3d2b1f';

export const STATUS_CONFIG = {
  todo: { 
    label: "To-do", 
    color: "#3b82f6", 
    bg: "rgba(59,130,246,0.08)", 
    bgSolid: "rgba(59,130,246,0.12)",
    icon: "Circle",
    gradient: "linear-gradient(135deg, #eff6ff, #dbeafe)"
  },
  in_progress: { 
    label: "In Progress", 
    color: "#f97316", 
    bg: "rgba(249,115,22,0.08)", 
    bgSolid: "rgba(249,115,22,0.12)",
    icon: "Zap",
    gradient: "linear-gradient(135deg, #fff7ed, #ffedd5)"
  },
  review: { 
    label: "In Review", 
    color: "#a855f7", 
    bg: "rgba(168,85,247,0.08)", 
    bgSolid: "rgba(168,85,247,0.12)",
    icon: "Eye",
    gradient: "linear-gradient(135deg, #faf5ff, #f3e8ff)"
  },
  done: { 
    label: "Done", 
    color: "#10b981", 
    bg: "rgba(16,185,129,0.08)", 
    bgSolid: "rgba(16,185,129,0.12)",
    icon: "CheckSquare",
    gradient: "linear-gradient(135deg, #ecfdf5, #d1fae5)"
  },
};

// export const PRIORITY_CONFIG = {
//   urgent: { label: "Urgent", color: "#ef4444", bg: "rgba(239,68,68,0.1)" },
//   high: { label: "High", color: "#f97316", bg: "rgba(249,115,22,0.1)" },
//   medium: { label: "Medium", color: "#eab308", bg: "rgba(234,179,8,0.1)" },
//   low: { label: "Low", color: "#6b7280", bg: "rgba(107,114,128,0.1)" },
// };

export const ROLE_CONFIG = {
  admin: { label: "Admin", color: "#f97316", icon: "Crown" },
  project_admin: { label: "Project Admin", color: "#3b82f6", icon: "Shield" },
  member: { label: "Member", color: "#10b981", icon: "User" },
};

export const TABS = [
  { key: "board", label: "Board", icon: "Layout" },
  // { key: "timeline", label: "Timeline", icon: "Calendar" },
  { key: "notes", label: "Notes", icon: "MessageSquare" },
  { key: "members", label: "Members", icon: "Users" },
  { key: "activity", label: "Activity", icon: "Activity" },
];

export const MEMBER_COLORS = [
  '#f06595', '#ff8d37', '#ae6eed', '#097ee6', 
  '#1aae39', '#2a9d99', '#f78975', '#ffd272'
];

// export const TEAL_DARK = "#085e53";
// export const GOLD = "#f5c518";
// export const BROWN_MUTED = "#b18164";
// export const CREAM_BG = "#fffaf0";

// export const MEMBER_COLORS = [
//   "#085e53", "#0d9488", "#14b8a6", "#2dd4bf", "#5eead4",
//   "#f59e0b", "#f97316", "#ef4444", "#8b5cf6", "#a855f7",
// ];

// export const STATUS_CONFIG = {
//   todo: { 
//     label: "To Do", 
//     color: "#f59e0b", 
//     bg: "rgba(245,158,11,0.08)",
//     bgSolid: "#fef3c7",
//     gradient: "linear-gradient(135deg, rgba(245,158,11,0.05) 0%, transparent 100%)"
//   },
//   in_progress: { 
//     label: "In Progress", 
//     color: "#3b82f6", 
//     bg: "rgba(59,130,246,0.08)",
//     bgSolid: "#dbeafe",
//     gradient: "linear-gradient(135deg, rgba(59,130,246,0.05) 0%, transparent 100%)"
//   },
//   in_review: { 
//     label: "In Review", 
//     color: "#8b5cf6", 
//     bg: "rgba(139,92,246,0.08)",
//     bgSolid: "#ede9fe",
//     gradient: "linear-gradient(135deg, rgba(139,92,246,0.05) 0%, transparent 100%)"
//   },
//   done: { 
//     label: "Done", 
//     color: "#10b981", 
//     bg: "rgba(16,185,129,0.08)",
//     bgSolid: "#d1fae5",
//     gradient: "linear-gradient(135deg, rgba(16,185,129,0.05) 0%, transparent 100%)"
//   },
// };

export const PRIORITY_CONFIG = {
  low: { label: "Low", color: "#6b7280", bg: "#f3f4f6" },
  medium: { label: "Medium", color: "#f59e0b", bg: "#fef3c7" },
  high: { label: "High", color: "#ef4444", bg: "#fee2e2" },
  urgent: { label: "Urgent", color: "#dc2626", bg: "#fee2e2" },
};

export const AvailableUserRole = ["admin", "project_admin", "member", "viewer"];
export const UserRolesEnum = {
  ADMIN: "admin",
  PROJECT_ADMIN: "project_admin",
  MEMBER: "member",
  VIEWER: "viewer",
};