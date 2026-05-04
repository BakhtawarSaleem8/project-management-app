// src/components/project/TaskCard.jsx
import { Trash2, Calendar, MessageSquare, Paperclip, User } from "lucide-react";
import { STATUS_CONFIG, PRIORITY_CONFIG, MEMBER_COLORS } from "../../config/projectConstants";

export default function TaskCard({ task, onClick, onStatusChange, onDelete }) {
  const statusConfig = STATUS_CONFIG[task.status] || STATUS_CONFIG.todo;
  const priorityConfig = task.priority ? PRIORITY_CONFIG[task.priority] : null;
  const hasSubtasks = task.subtasks?.length > 0;
  const completedSubtasks = task.subtasks?.filter(s => s.isCompleted).length || 0;
  const dueDate = task.dueDate ? new Date(task.dueDate) : null;
  const isOverdue = dueDate && dueDate < new Date() && task.status !== 'done';

  return (
    <div
      onClick={onClick}
      className="group"
      style={{
        background: 'white',
        borderRadius: 12,
        padding: 14,
        border: '1px solid #f0ebe0',
        cursor: 'pointer',
        transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
        position: 'relative',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = statusConfig.color;
        e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.05)';
        e.currentTarget.style.transform = 'translateY(-1px)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = '#f0ebe0';
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {/* Priority indicator */}
      {priorityConfig && (
        <div style={{
          position: 'absolute', top: 0, left: 0, width: 3, height: '100%',
          background: priorityConfig.color, borderRadius: '3px 0 0 3px',
        }} />
      )}

      {/* Title */}
      <p style={{
        fontSize: '0.875rem', fontWeight: 600, color: '#3d2b1f',
        marginBottom: task.description ? 4 : 8,
        overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
      }}>
        {task.title}
      </p>

      {/* Description preview */}
      {task.description && (
        <p style={{
          fontSize: '0.75rem', color: '#b18164', marginBottom: 10,
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
          overflow: 'hidden', lineHeight: 1.4,
        }}>
          {task.description}
        </p>
      )}

      {/* Subtask progress */}
      {hasSubtasks && (
        <div style={{ marginBottom: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
            <span style={{ fontSize: '0.65rem', color: '#b18164', fontWeight: 500 }}>
              Subtasks
            </span>
            <span style={{ fontSize: '0.65rem', color: '#3d2b1f', fontWeight: 600 }}>
              {completedSubtasks}/{task.subtasks.length}
            </span>
          </div>
          <div style={{ height: 3, borderRadius: 99, background: '#f0ebe0', overflow: 'hidden' }}>
            <div style={{
              height: '100%', borderRadius: 99,
              width: `${(completedSubtasks / task.subtasks.length) * 100}%`,
              background: statusConfig.color,
              transition: 'width 0.3s',
            }} />
          </div>
        </div>
      )}

      {/* Footer */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        borderTop: '1px solid #f5f0e8', paddingTop: 10,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {/* Due date */}
          {dueDate && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: 4,
              fontSize: '0.7rem', fontWeight: 600,
              color: isOverdue ? '#ef4444' : '#b18164',
            }}>
              <Calendar size={11} />
              {dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </div>
          )}

          {/* Attachments indicator */}
          {task.attachments?.length > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: '0.7rem', color: '#b18164' }}>
              <Paperclip size={11} />
              {task.attachments.length}
            </div>
          )}

          {/* Comments indicator */}
          {task.comments?.length > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: '0.7rem', color: '#b18164' }}>
              <MessageSquare size={11} />
              {task.comments.length}
            </div>
          )}
        </div>

        {/* Assignee avatar */}
        {task.assignedTo && (
          <div style={{
            width: 22, height: 22, borderRadius: '50%',
            background: MEMBER_COLORS[task.assignedTo.length % MEMBER_COLORS.length],
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', fontSize: '0.55rem', fontWeight: 700,
          }}>
            {task.assignedTo[0]?.toUpperCase()}
          </div>
        )}
      </div>

      {/* Status change dropdown + Delete (on hover) */}
      <div className="group-hover:opacity-100" style={{
        position: 'absolute', top: 8, right: 8, opacity: 0, transition: 'opacity 0.15s',
        display: 'flex', gap: 2,
      }}>
        <select
          value={task.status}
          onChange={(e) => { e.stopPropagation(); onStatusChange(e.target.value); }}
          onClick={e => e.stopPropagation()}
          style={{
            fontSize: '0.65rem', fontWeight: 600, borderRadius: 6, padding: '3px 6px',
            border: `1px solid ${statusConfig.color}20`, background: statusConfig.bg,
            color: statusConfig.color, cursor: 'pointer', outline: 'none',
          }}
        >
          <option value="todo">To-do</option>
          <option value="in_progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <button onClick={(e) => { e.stopPropagation(); onDelete(); }}
          style={{
            padding: 4, borderRadius: 6, border: 'none', cursor: 'pointer',
            background: 'rgba(239,68,68,0.1)', color: '#ef4444',
          }}>
          <Trash2 size={12} />
        </button>
      </div>
    </div>
  );
}