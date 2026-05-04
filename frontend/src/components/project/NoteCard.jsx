// src/components/project/NoteCard.jsx
import { useState } from "react";
import { Edit3, Trash2, Loader2, Link, ArrowRightToLine, Calendar, FileText, ClipboardCheck, BookOpen, StickyNote, User, CheckCircle2, Circle, ExternalLink } from "lucide-react";
import { TEAL_DARK, GOLD, BROWN_MUTED, MEMBER_COLORS } from "../../config/projectConstants";

const CATEGORY_CONFIG = {
  meeting_notes: { label: "Meeting Notes", icon: Calendar, color: "#3b82f6", bg: "rgba(59,130,246,0.06)", gradient: "linear-gradient(135deg, rgba(59,130,246,0.03) 0%, transparent 100%)" },
  technical_spec: { label: "Technical Spec", icon: FileText, color: "#a855f7", bg: "rgba(168,85,247,0.06)", gradient: "linear-gradient(135deg, rgba(168,85,247,0.03) 0%, transparent 100%)" },
  decision_log: { label: "Decision Log", icon: ClipboardCheck, color: "#f97316", bg: "rgba(249,115,22,0.06)", gradient: "linear-gradient(135deg, rgba(249,115,22,0.03) 0%, transparent 100%)" },
  project_brief: { label: "Project Brief", icon: BookOpen, color: "#10b981", bg: "rgba(16,185,129,0.06)", gradient: "linear-gradient(135deg, rgba(16,185,129,0.03) 0%, transparent 100%)" },
  general: { label: "General Note", icon: StickyNote, color: "#6b7280", bg: "rgba(107,114,128,0.06)", gradient: "linear-gradient(135deg, rgba(107,114,128,0.03) 0%, transparent 100%)" },
};

export default function NoteCard({ note, tasks, members, index, onUpdate, onDelete, onConvertAction, onClick }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: note.title,
    content: note.content,
    category: note.category,
    linkedTasks: note.linkedTasks || [],
  });
  const [expanded, setExpanded] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [convertingIndex, setConvertingIndex] = useState(null);

  const catConfig = CATEGORY_CONFIG[note.category] || CATEGORY_CONFIG.general;
  const CatIcon = catConfig.icon;
  const color = MEMBER_COLORS[index % MEMBER_COLORS.length];
  const author = note.createdBy;
  
  // Get full task objects from linked task IDs
  const linkedTasksFull = tasks?.filter(t => note.linkedTasks?.includes(t._id)) || [];
  
  // Separate action items by status
  const pendingActionItems = note.actionItems?.filter(a => a.status === "pending") || [];
  const convertedActionItems = note.actionItems?.filter(a => a.status === "converted") || [];
  const completedActionItems = note.actionItems?.filter(a => a.status === "completed") || [];

  const handleSave = async () => {
    setIsSubmitting(true);
    await onUpdate({ noteId: note._id, ...editData });
    setIsSubmitting(false);
    setIsEditing(false);
  };

  const handleConvert = async (idx, item) => {
    setConvertingIndex(idx);
    await onConvertAction(note._id, idx, item);
    setConvertingIndex(null);
  };

  return (
    <div 
      onClick={onClick}
      className="animate-fade-in-up stagger-${Math.min(index + 1, 6)}" 
      style={{
        background: 'white', borderRadius: 16, border: '2px solid #f0ebe0', overflow: 'hidden',
        transition: 'all 0.2s', cursor: 'pointer',
      }}
      onMouseEnter={e => { 
        e.currentTarget.style.borderColor = catConfig.color; 
        e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.08)';
      }}
      onMouseLeave={e => { 
        e.currentTarget.style.borderColor = '#f0ebe0'; 
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Category banner */}
      <div style={{
        padding: '10px 20px', background: catConfig.bg,
        borderBottom: '1px solid #f5f0e8',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <CatIcon size={14} color={catConfig.color} />
          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: catConfig.color }}>
            {catConfig.label}
          </span>
          {/* Action items count badge */}
          {pendingActionItems.length > 0 && (
            <span style={{
              fontSize: '0.65rem', fontWeight: 700, padding: '2px 8px', borderRadius: 12,
              background: '#f97316', color: 'white',
            }}>
              {pendingActionItems.length} action{pendingActionItems.length !== 1 ? 's' : ''}
            </span>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: '0.7rem', color: BROWN_MUTED, fontWeight: 500 }}>
            {new Date(note.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
          <div style={{ display: 'flex', gap: 2 }} onClick={e => e.stopPropagation()}>
            <button onClick={() => { setIsEditing(true); setEditData({ title: note.title, content: note.content, category: note.category, linkedTasks: note.linkedTasks || [] }); }} style={{
              padding: 4, borderRadius: 6, border: 'none', cursor: 'pointer',
              background: 'transparent', color: BROWN_MUTED,
            }}>
              <Edit3 size={13} />
            </button>
            <button onClick={() => onDelete(note._id)} style={{
              padding: 4, borderRadius: 6, border: 'none', cursor: 'pointer',
              background: 'transparent', color: '#ef4444',
            }}>
              <Trash2 size={13} />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '20px 22px' }}>
        {isEditing ? (
          <div onClick={e => e.stopPropagation()}>
            <input 
              value={editData.title} 
              onChange={e => setEditData(prev => ({ ...prev, title: e.target.value }))} 
              style={{
                width: '100%', padding: '10px 14px', borderRadius: 8, marginBottom: 12,
                border: '2px solid #e8ddd0', background: '#fef9ef',
                fontSize: '0.95rem', fontWeight: 600, color: '#3d2b1f',
                outline: 'none', fontFamily: 'inherit',
              }} 
            />
            <textarea 
              value={editData.content} 
              onChange={e => setEditData(prev => ({ ...prev, content: e.target.value }))} 
              style={{
                width: '100%', padding: '12px 14px', borderRadius: 8, marginBottom: 12,
                border: '2px solid #e8ddd0', background: '#fef9ef',
                fontSize: '0.85rem', color: '#3d2b1f', outline: 'none',
                fontFamily: 'inherit', resize: 'vertical', minHeight: 100,
              }} 
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <button onClick={() => setIsEditing(false)} style={{
                padding: '8px 16px', borderRadius: 8, border: '2px solid #e8ddd0',
                background: 'white', color: '#3d2b1f', fontWeight: 600, fontSize: '0.8rem',
                cursor: 'pointer', fontFamily: 'inherit',
              }}>Cancel</button>
              <button onClick={handleSave} disabled={isSubmitting} style={{
                padding: '8px 16px', borderRadius: 8, border: 'none',
                background: TEAL_DARK, color: GOLD, fontWeight: 700, fontSize: '0.8rem',
                cursor: 'pointer', fontFamily: 'inherit', opacity: isSubmitting ? 0.6 : 1,
              }}>
                {isSubmitting ? <Loader2 className="animate-spin" size={14} /> : "Save"}
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Title */}
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#3d2b1f', marginBottom: 8 }}>
              {note.title}
            </h3>

            {/* Content preview */}
            <p style={{
              fontSize: '0.875rem', lineHeight: 1.6, color: '#5c4a3a',
              whiteSpace: 'pre-wrap',
              maxHeight: expanded ? 'none' : '80px',
              overflow: 'hidden',
            }}>
              {note.content}
            </p>
            {note.content?.length > 150 && (
              <button onClick={(e) => { e.stopPropagation(); setExpanded(!expanded); }} style={{
                fontSize: '0.78rem', color: catConfig.color, fontWeight: 600,
                background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                marginTop: 4,
              }}>
                {expanded ? 'Show less' : 'Read more'}
              </button>
            )}

            {/* Linked Tasks Section - Visual Relationship */}
            {linkedTasksFull.length > 0 && (
              <div style={{ marginTop: 16, padding: '14px', borderRadius: 12, background: '#f0fdf4', border: '1px solid #bbf7d0' }}>
                <p style={{ fontSize: '0.7rem', fontWeight: 700, color: '#166534', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Link2 size={12} /> Linked Tasks ({linkedTasksFull.length})
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {linkedTasksFull.map(task => {
                    const statusColors = {
                      todo: { bg: '#fef3c7', color: '#92400e', label: 'To Do' },
                      in_progress: { bg: '#dbeafe', color: '#1e40af', label: 'In Progress' },
                      done: { bg: '#dcfce7', color: '#166534', label: 'Done' },
                    };
                    const status = statusColors[task.status] || statusColors.todo;
                    return (
                      <div key={task._id} style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '8px 12px', borderRadius: 8, background: 'white',
                        border: '1px solid #e8ddd0',
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
                          <div style={{ width: 6, height: 6, borderRadius: '50%', background: status.color }} />
                          <span style={{ fontSize: '0.8rem', fontWeight: 500, color: '#3d2b1f' }}>{task.title}</span>
                        </div>
                        <span style={{
                          fontSize: '0.65rem', fontWeight: 600, padding: '2px 8px', borderRadius: 12,
                          background: status.bg, color: status.color,
                        }}>
                          {status.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Action Items Section - The Star Feature */}
            {note.actionItems?.length > 0 && (
              <div style={{ marginTop: 16, padding: '14px', borderRadius: 12, background: '#fff7ed', border: '1px solid #fed7aa' }}>
                <p style={{ fontSize: '0.7rem', fontWeight: 700, color: '#9a3412', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <ArrowRightToLine size={12} /> Action Items
                  {pendingActionItems.length > 0 && (
                    <span style={{
                      marginLeft: 4, fontSize: '0.65rem', fontWeight: 600,
                      padding: '1px 6px', borderRadius: 10, background: '#f97316', color: 'white',
                    }}>
                      {pendingActionItems.length} pending
                    </span>
                  )}
                </p>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {/* Pending Action Items */}
                  {pendingActionItems.map((item, idx) => {
                    const assignedUser = members?.find(m => m.user?._id === item.assignedTo)?.user;
                    const isConverting = convertingIndex === idx;
                    return (
                      <div key={`pending-${idx}`} style={{
                        display: 'flex', alignItems: 'center', gap: 10,
                        padding: '10px 12px', borderRadius: 10, background: 'white',
                        border: '1px solid #fed7aa',
                      }}>
                        <Circle size={14} color="#f97316" />
                        <span style={{ flex: 1, fontSize: '0.82rem', fontWeight: 500, color: '#3d2b1f' }}>
                          {item.description}
                        </span>
                        {assignedUser && (
                          <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.7rem', color: BROWN_MUTED }}>
                            <User size={10} />
                            {assignedUser.username}
                          </div>
                        )}
                        <button
                          onClick={(e) => { e.stopPropagation(); handleConvert(idx, item); }}
                          disabled={isConverting}
                          style={{
                            padding: '4px 12px', borderRadius: 6, border: 'none',
                            background: TEAL_DARK, color: GOLD, fontWeight: 600,
                            fontSize: '0.7rem', cursor: 'pointer', fontFamily: 'inherit',
                            display: 'flex', alignItems: 'center', gap: 4,
                            opacity: isConverting ? 0.6 : 1,
                          }}
                        >
                          {isConverting ? <Loader2 className="animate-spin" size={10} /> : <ExternalLink size={10} />}
                          Convert to Task
                        </button>
                      </div>
                    );
                  })}

                  {/* Converted Action Items */}
                  {convertedActionItems.map((item, idx) => (
                    <div key={`converted-${idx}`} style={{
                      display: 'flex', alignItems: 'center', gap: 10,
                      padding: '10px 12px', borderRadius: 10, background: '#f0fdf4',
                      border: '1px solid #bbf7d0', opacity: 0.7,
                    }}>
                      <CheckCircle2 size={14} color="#10b981" />
                      <span style={{ flex: 1, fontSize: '0.82rem', color: '#166534', textDecoration: 'line-through' }}>
                        {item.description}
                      </span>
                      {item.convertedTaskId && (
                        <span style={{ fontSize: '0.65rem', color: '#3b82f6', fontWeight: 600 }}>
                          ✓ Converted to Task
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Author Footer */}
            <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: 8,
                  background: color, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontSize: '0.7rem', fontWeight: 700,
                }}>
                  {author?.username?.[0]?.toUpperCase() || "U"}
                </div>
                <span style={{ fontSize: '0.75rem', color: BROWN_MUTED, fontWeight: 500 }}>
                  {author?.fullName || author?.username}
                </span>
              </div>
              
              {/* Stats badges */}
              <div style={{ display: 'flex', gap: 8 }}>
                {linkedTasksFull.length > 0 && (
                  <span style={{ fontSize: '0.65rem', color: '#166534', background: '#f0fdf4', padding: '2px 8px', borderRadius: 12 }}>
                    {linkedTasksFull.length} linked task{linkedTasksFull.length !== 1 ? 's' : ''}
                  </span>
                )}
                {note.actionItems?.length > 0 && (
                  <span style={{ fontSize: '0.65rem', color: '#9a3412', background: '#fff7ed', padding: '2px 8px', borderRadius: 12 }}>
                    {convertedActionItems.length}/{note.actionItems.length} completed actions
                  </span>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}