// src/components/project/TaskDetailModal.jsx
import { useState } from "react";
import { X, Loader2, Calendar, User, Flag, CheckCircle2, Circle, Plus, Trash2, Edit3, Save, MessageSquare, Paperclip, Clock } from "lucide-react";
import { TEAL_DARK, GOLD, BROWN_MUTED, MEMBER_COLORS } from "../../config/projectConstants";

const STATUS_CONFIG = {
  todo: { label: "To Do", color: "#f59e0b", bg: "#fef3c7", icon: Circle },
  in_progress: { label: "In Progress", color: "#3b82f6", bg: "#dbeafe", icon: Clock },
  in_review: { label: "In Review", color: "#8b5cf6", bg: "#ede9fe", icon: MessageSquare },
  done: { label: "Done", color: "#10b981", bg: "#d1fae5", icon: CheckCircle2 },
};

const PRIORITY_CONFIG = {
  low: { label: "Low", color: "#6b7280", bg: "#f3f4f6" },
  medium: { label: "Medium", color: "#f59e0b", bg: "#fef3c7" },
  high: { label: "High", color: "#ef4444", bg: "#fee2e2" },
  urgent: { label: "Urgent", color: "#dc2626", bg: "#fee2e2" },
};

export default function TaskDetailModal({ 
  task, isOpen, onClose, onUpdateTask, onDeleteTask, 
  onCreateSubtask, onUpdateSubtask, onDeleteSubtask, projectId 
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});
  const [newSubtaskTitle, setNewSubtaskTitle] = useState("");
  const [isCreatingSubtask, setIsCreatingSubtask] = useState(false);
  const [showAddComment, setShowAddComment] = useState(false);
  const [newComment, setNewComment] = useState("");

  if (!isOpen || !task) return null;

  const statusConfig = STATUS_CONFIG[task.status] || STATUS_CONFIG.todo;
  const priorityConfig = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.medium;
  const StatusIcon = statusConfig.icon;
  
  const completedSubtasks = task.subtasks?.filter(s => s.isCompleted).length || 0;
  const totalSubtasks = task.subtasks?.length || 0;
  const progress = totalSubtasks > 0 ? (completedSubtasks / totalSubtasks) * 100 : 0;

  const handleUpdateTask = async () => {
    await onUpdateTask({ taskId: task._id, data: editData });
    setIsEditing(false);
  };

  const handleStatusChange = async (newStatus) => {
    await onUpdateTask({ taskId: task._id, data: { status: newStatus } });
  };

  const handleCreateSubtask = async () => {
    if (!newSubtaskTitle.trim()) return;
    setIsCreatingSubtask(true);
    await onCreateSubtask({ taskId: task._id, title: newSubtaskTitle });
    setNewSubtaskTitle("");
    setIsCreatingSubtask(false);
  };

  const handleToggleSubtask = async (subtask) => {
    await onUpdateSubtask({ 
      subTaskId: subtask._id, 
      data: { isCompleted: !subtask.isCompleted } 
    });
  };

  const handleDeleteSubtask = async (subtaskId) => {
    if (confirm("Delete this subtask?")) {
      await onDeleteSubtask(subtaskId);
    }
  };

  const dueDate = task.dueDate ? new Date(task.dueDate) : null;
  const isOverdue = dueDate && dueDate < new Date() && task.status !== 'done';
  const createdDate = new Date(task.createdAt);

  return (
    <div className="animate-fade-in" onClick={onClose} style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)',
      zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '32px 24px', overflowY: 'auto',
    }}>
      <div className="animate-scale-in" onClick={e => e.stopPropagation()} style={{
        background: 'white', borderRadius: 24, width: '100%', maxWidth: 720,
        maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 32px 64px rgba(0,0,0,0.2)',
      }}>
        {/* Header */}
        <div style={{
          position: 'sticky', top: 0, background: 'white', zIndex: 10,
          padding: '20px 28px', borderBottom: '2px solid #f0ebe0',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: statusConfig.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <StatusIcon size={20} color={statusConfig.color} />
            </div>
            <div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 4 }}>
                <span style={{
                  fontSize: '0.7rem', fontWeight: 600, padding: '2px 10px', borderRadius: 20,
                  background: statusConfig.bg, color: statusConfig.color,
                }}>
                  {statusConfig.label}
                </span>
                <span style={{
                  fontSize: '0.7rem', fontWeight: 600, padding: '2px 10px', borderRadius: 20,
                  background: priorityConfig.bg, color: priorityConfig.color,
                }}>
                  {priorityConfig.label} Priority
                </span>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => setIsEditing(!isEditing)} style={{
              padding: 8, borderRadius: 10, border: '1px solid #e8ddd0',
              background: 'white', cursor: 'pointer',
            }}>
              {isEditing ? <Save size={16} onClick={handleUpdateTask} /> : <Edit3 size={16} />}
            </button>
            <button onClick={() => { if (confirm("Delete this task?")) onDeleteTask(task._id); }} style={{
              padding: 8, borderRadius: 10, border: '1px solid #fee2e2',
              background: 'white', cursor: 'pointer', color: '#ef4444',
            }}>
              <Trash2 size={16} />
            </button>
            <button onClick={onClose} style={{
              padding: 8, borderRadius: 10, border: '1px solid #e8ddd0',
              background: 'white', cursor: 'pointer',
            }}>
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: '28px' }}>
          {/* Title & Status Dropdown */}
          {isEditing ? (
            <>
              <input
                value={editData.title || task.title}
                onChange={e => setEditData(prev => ({ ...prev, title: e.target.value }))}
                style={{
                  width: '100%', fontSize: '1.3rem', fontWeight: 700, color: '#3d2b1f',
                  padding: '8px 0', border: 'none', borderBottom: '2px solid #e8ddd0',
                  outline: 'none', marginBottom: 16, fontFamily: 'inherit',
                }}
              />
              <textarea
                value={editData.description || task.description}
                onChange={e => setEditData(prev => ({ ...prev, description: e.target.value }))}
                rows={4}
                style={{
                  width: '100%', padding: '12px', borderRadius: 12,
                  border: '2px solid #e8ddd0', background: '#fef9ef',
                  fontSize: '0.9rem', lineHeight: 1.6, color: '#5c4a3a',
                  fontFamily: 'inherit', outline: 'none', resize: 'vertical',
                  marginBottom: 20,
                }}
              />
            </>
          ) : (
            <>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 12 }}>
                <h1 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#3d2b1f' }}>{task.title}</h1>
                <select
                  value={task.status}
                  onChange={e => handleStatusChange(e.target.value)}
                  style={{
                    fontSize: '0.75rem', fontWeight: 600, padding: '6px 12px', borderRadius: 20,
                    border: `1px solid ${statusConfig.color}40`, background: statusConfig.bg,
                    color: statusConfig.color, cursor: 'pointer', outline: 'none',
                  }}
                >
                  <option value="todo">To Do</option>
                  <option value="in_progress">In Progress</option>
                  <option value="in_review">In Review</option>
                  <option value="done">Done</option>
                </select>
              </div>
              {task.description && (
                <p style={{
                  fontSize: '0.95rem', lineHeight: 1.7, color: '#5c4a3a',
                  marginBottom: 24, whiteSpace: 'pre-wrap',
                }}>
                  {task.description}
                </p>
              )}
            </>
          )}

          {/* Meta Info */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap',
            padding: '14px 0', borderTop: '1px solid #f0ebe0', borderBottom: '1px solid #f0ebe0',
            marginBottom: 24,
          }}>
            {task.assignedTo && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: 8,
                  background: MEMBER_COLORS[0], display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontSize: '0.7rem', fontWeight: 700,
                }}>
                  {task.assignedTo.username?.[0]?.toUpperCase() || "U"}
                </div>
                <span style={{ fontSize: '0.8rem', color: '#3d2b1f' }}>
                  {task.assignedTo.fullName || task.assignedTo.username}
                </span>
              </div>
            )}
            {dueDate && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Calendar size={14} color={isOverdue ? '#ef4444' : BROWN_MUTED} />
                <span style={{ fontSize: '0.8rem', color: isOverdue ? '#ef4444' : '#3d2b1f', fontWeight: isOverdue ? 600 : 400 }}>
                  Due {dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  {isOverdue && " (Overdue)"}
                </span>
              </div>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Clock size={14} color={BROWN_MUTED} />
              <span style={{ fontSize: '0.75rem', color: BROWN_MUTED }}>
                Created {createdDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </span>
            </div>
          </div>

          {/* Subtasks Section */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: TEAL_DARK }}>
                Subtasks ({completedSubtasks}/{totalSubtasks})
              </h3>
              {totalSubtasks > 0 && (
                <div style={{ width: 120, height: 4, background: '#f0ebe0', borderRadius: 2, overflow: 'hidden' }}>
                  <div style={{ width: `${progress}%`, height: '100%', background: TEAL_DARK, transition: 'width 0.3s' }} />
                </div>
              )}
            </div>

            {/* Subtask List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 12 }}>
              {task.subtasks?.map(subtask => (
                <div key={subtask._id} style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '8px 12px', background: '#fef9ef', borderRadius: 10,
                  border: '1px solid #e8ddd0',
                }}>
                  <button onClick={() => handleToggleSubtask(subtask)} style={{
                    border: 'none', background: 'transparent', cursor: 'pointer', padding: 0,
                  }}>
                    {subtask.isCompleted ? (
                      <CheckCircle2 size={18} color="#10b981" />
                    ) : (
                      <Circle size={18} color={BROWN_MUTED} />
                    )}
                  </button>
                  <span style={{
                    flex: 1, fontSize: '0.85rem', color: '#3d2b1f',
                    textDecoration: subtask.isCompleted ? 'line-through' : 'none',
                  }}>
                    {subtask.title}
                  </span>
                  <button onClick={() => handleDeleteSubtask(subtask._id)} style={{
                    padding: 4, borderRadius: 6, border: 'none',
                    background: 'transparent', cursor: 'pointer', color: '#ef4444',
                  }}>
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>

            {/* Add Subtask Input */}
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                value={newSubtaskTitle}
                onChange={e => setNewSubtaskTitle(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') handleCreateSubtask(); }}
                placeholder="Add a subtask..."
                style={{
                  flex: 1, padding: '10px 14px', borderRadius: 10,
                  border: '2px solid #e8ddd0', background: '#fef9ef',
                  fontSize: '0.85rem', color: '#3d2b1f', outline: 'none',
                  fontFamily: 'inherit',
                }}
                onFocus={e => e.target.style.borderColor = TEAL_DARK}
                onBlur={e => e.target.style.borderColor = '#e8ddd0'}
              />
              <button
                onClick={handleCreateSubtask}
                disabled={isCreatingSubtask || !newSubtaskTitle.trim()}
                style={{
                  padding: '0 16px', borderRadius: 10, border: 'none',
                  background: TEAL_DARK, color: GOLD, fontWeight: 600,
                  fontSize: '0.8rem', cursor: 'pointer', fontFamily: 'inherit',
                  display: 'flex', alignItems: 'center', gap: 6,
                  opacity: (!newSubtaskTitle.trim() || isCreatingSubtask) ? 0.5 : 1,
                }}
              >
                {isCreatingSubtask ? <Loader2 className="animate-spin" size={14} /> : <Plus size={14} />}
                Add
              </button>
            </div>
          </div>

          {/* Comments Section (placeholder) */}
          <div>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: TEAL_DARK, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
              <MessageSquare size={14} /> Comments
            </h3>
            {showAddComment ? (
              <div style={{ marginBottom: 12 }}>
                <textarea
                  value={newComment}
                  onChange={e => setNewComment(e.target.value)}
                  rows={3}
                  placeholder="Write a comment..."
                  style={{
                    width: '100%', padding: '12px', borderRadius: 12,
                    border: '2px solid #e8ddd0', background: '#fef9ef',
                    fontSize: '0.85rem', fontFamily: 'inherit', outline: 'none',
                    resize: 'vertical',
                  }}
                />
                <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                  <button onClick={() => setShowAddComment(false)} style={{
                    padding: '6px 12px', borderRadius: 8, border: '1px solid #e8ddd0',
                    background: 'white', fontSize: '0.75rem', cursor: 'pointer',
                  }}>Cancel</button>
                  <button style={{
                    padding: '6px 12px', borderRadius: 8, border: 'none',
                    background: TEAL_DARK, color: GOLD, fontWeight: 600,
                    fontSize: '0.75rem', cursor: 'pointer',
                  }}>Post</button>
                </div>
              </div>
            ) : (
              <button onClick={() => setShowAddComment(true)} style={{
                padding: '10px 16px', borderRadius: 10, border: '2px dashed #e8ddd0',
                background: 'transparent', color: BROWN_MUTED, fontSize: '0.8rem',
                cursor: 'pointer', fontFamily: 'inherit', width: '100%',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              }}>
                <MessageSquare size={14} /> Add a comment...
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}