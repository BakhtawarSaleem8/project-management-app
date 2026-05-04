// src/components/project/NoteDetailModal.jsx
import { useState } from "react";
import { X, Calendar, User, Link2, ArrowRightToLine, CheckCircle2, Circle, ExternalLink, Loader2, Edit3, Save, Trash2 } from "lucide-react";
import { TEAL_DARK, GOLD, BROWN_MUTED, MEMBER_COLORS } from "../../config/projectConstants";

const CATEGORY_CONFIG = {
  meeting_notes: { label: "Meeting Notes", color: "#3b82f6", bg: "rgba(59,130,246,0.1)" },
  technical_spec: { label: "Technical Spec", color: "#a855f7", bg: "rgba(168,85,247,0.1)" },
  decision_log: { label: "Decision Log", color: "#f97316", bg: "rgba(249,115,22,0.1)" },
  project_brief: { label: "Project Brief", color: "#10b981", bg: "rgba(16,185,129,0.1)" },
  general: { label: "General Note", color: "#6b7280", bg: "rgba(107,114,128,0.1)" },
};

export default function NoteDetailModal({ isOpen, onClose, note, tasks, members, onUpdate, onConvertAction }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});
  const [convertingIndex, setConvertingIndex] = useState(null);

  if (!isOpen || !note) return null;

  const catConfig = CATEGORY_CONFIG[note.category] || CATEGORY_CONFIG.general;
  const linkedTasksFull = tasks?.filter(t => note.linkedTasks?.includes(t._id)) || [];
  const author = note.createdBy;
  const updatedBy = note.updatedBy;

  const handleSaveEdit = async () => {
    await onUpdate({ noteId: note._id, ...editData });
    setIsEditing(false);
  };

  const handleConvert = async (idx, item) => {
    setConvertingIndex(idx);
    await onConvertAction(note._id, idx, item);
    setConvertingIndex(null);
  };

  return (
    <div className="animate-fade-in" onClick={onClose} style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)',
      zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '32px 24px', overflowY: 'auto',
    }}>
      <div className="animate-scale-in" onClick={e => e.stopPropagation()} style={{
        background: 'white', borderRadius: 24, width: '100%', maxWidth: 800,
        maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 32px 64px rgba(0,0,0,0.2)',
      }}>
        {/* Header */}
        <div style={{
          position: 'sticky', top: 0, background: 'white', zIndex: 10,
          padding: '20px 28px', borderBottom: '2px solid #f0ebe0',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 48, height: 48, borderRadius: 14,
              background: catConfig.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ fontSize: '1.2rem' }}>📝</span>
            </div>
            <div>
              <span style={{
                fontSize: '0.7rem', fontWeight: 700, padding: '2px 10px', borderRadius: 20,
                background: catConfig.bg, color: catConfig.color,
              }}>
                {catConfig.label}
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => setIsEditing(!isEditing)} style={{
              padding: 8, borderRadius: 10, border: '1px solid #e8ddd0',
              background: 'white', cursor: 'pointer',
            }}>
              {isEditing ? <Save size={16} onClick={handleSaveEdit} /> : <Edit3 size={16} />}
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
          {isEditing ? (
            <>
              <input
                value={editData.title || note.title}
                onChange={e => setEditData(prev => ({ ...prev, title: e.target.value }))}
                style={{
                  width: '100%', fontSize: '1.5rem', fontWeight: 700, color: '#3d2b1f',
                  padding: '12px 0', border: 'none', borderBottom: '2px solid #e8ddd0',
                  outline: 'none', marginBottom: 20, fontFamily: 'inherit',
                }}
              />
              <textarea
                value={editData.content || note.content}
                onChange={e => setEditData(prev => ({ ...prev, content: e.target.value }))}
                style={{
                  width: '100%', minHeight: 300, padding: '12px', borderRadius: 12,
                  border: '2px solid #e8ddd0', background: '#fef9ef', fontSize: '0.95rem',
                  lineHeight: 1.7, color: '#5c4a3a', fontFamily: 'inherit', outline: 'none',
                }}
              />
            </>
          ) : (
            <>
              <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#3d2b1f', marginBottom: 16 }}>
                {note.title}
              </h1>
              <div style={{
                fontSize: '1rem', lineHeight: 1.8, color: '#5c4a3a',
                whiteSpace: 'pre-wrap', marginBottom: 24,
              }}>
                {note.content}
              </div>
            </>
          )}

          {/* Meta info */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap',
            padding: '16px 0', borderTop: '1px solid #f0ebe0', borderBottom: '1px solid #f0ebe0',
            marginBottom: 24,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Calendar size={14} color={BROWN_MUTED} />
              <span style={{ fontSize: '0.75rem', color: BROWN_MUTED }}>
                Created {new Date(note.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <User size={14} color={BROWN_MUTED} />
              <span style={{ fontSize: '0.75rem', color: BROWN_MUTED }}>
                By {author?.fullName || author?.username}
              </span>
            </div>
          </div>

          {/* Linked Tasks Section */}
          {linkedTasksFull.length > 0 && (
            <div style={{ marginBottom: 24 }}>
              <h3 style={{
                fontSize: '0.9rem', fontWeight: 700, color: TEAL_DARK,
                display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12,
              }}>
                <Link2 size={16} /> Linked Tasks ({linkedTasksFull.length})
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {linkedTasksFull.map(task => (
                  <div key={task._id} style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '12px 16px', background: '#fef9ef', borderRadius: 12,
                    border: '1px solid #e8ddd0',
                  }}>
                    <div>
                      <p style={{ fontWeight: 600, color: '#3d2b1f', marginBottom: 4 }}>{task.title}</p>
                      {task.description && (
                        <p style={{ fontSize: '0.75rem', color: BROWN_MUTED }}>{task.description.substring(0, 100)}</p>
                      )}
                    </div>
                    <span style={{
                      fontSize: '0.7rem', fontWeight: 600, padding: '4px 12px', borderRadius: 20,
                      background: task.status === 'done' ? '#dcfce7' : task.status === 'in_progress' ? '#dbeafe' : '#fef3c7',
                      color: task.status === 'done' ? '#166534' : task.status === 'in_progress' ? '#1e40af' : '#92400e',
                    }}>
                      {task.status === 'todo' ? 'To Do' : task.status === 'in_progress' ? 'In Progress' : 'Done'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Items Section */}
          {note.actionItems?.length > 0 && (
            <div>
              <h3 style={{
                fontSize: '0.9rem', fontWeight: 700, color: TEAL_DARK,
                display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12,
              }}>
                <ArrowRightToLine size={16} /> Action Items ({note.actionItems.length})
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {note.actionItems.map((item, idx) => {
                  const assignedUser = members?.find(m => m.user?._id === item.assignedTo)?.user;
                  const isConverting = convertingIndex === idx;
                  const isConverted = item.status === "converted";
                  
                  return (
                    <div key={idx} style={{
                      display: 'flex', alignItems: 'center', gap: 12,
                      padding: '14px 16px', background: isConverted ? '#f0fdf4' : '#fff7ed',
                      borderRadius: 12, border: `1px solid ${isConverted ? '#bbf7d0' : '#fed7aa'}`,
                      opacity: isConverted ? 0.7 : 1,
                    }}>
                      {isConverted ? (
                        <CheckCircle2 size={18} color="#10b981" />
                      ) : (
                        <Circle size={18} color="#f97316" />
                      )}
                      <div style={{ flex: 1 }}>
                        <p style={{
                          fontSize: '0.9rem', fontWeight: 500, color: '#3d2b1f',
                          textDecoration: isConverted ? 'line-through' : 'none',
                        }}>
                          {item.description}
                        </p>
                        {assignedUser && (
                          <p style={{ fontSize: '0.7rem', color: BROWN_MUTED, marginTop: 4 }}>
                            Assigned to: {assignedUser.fullName || assignedUser.username}
                          </p>
                        )}
                      </div>
                      {!isConverted && (
                        <button
                          onClick={() => handleConvert(idx, item)}
                          disabled={isConverting}
                          style={{
                            padding: '6px 14px', borderRadius: 8, border: 'none',
                            background: TEAL_DARK, color: GOLD, fontWeight: 600,
                            fontSize: '0.75rem', cursor: 'pointer', fontFamily: 'inherit',
                            display: 'flex', alignItems: 'center', gap: 6,
                            opacity: isConverting ? 0.6 : 1,
                          }}
                        >
                          {isConverting ? <Loader2 className="animate-spin" size={12} /> : <ExternalLink size={12} />}
                          Convert to Task
                        </button>
                      )}
                      {isConverted && item.convertedTaskId && (
                        <span style={{ fontSize: '0.7rem', color: '#3b82f6', fontWeight: 600 }}>
                          ✓ Task created
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}