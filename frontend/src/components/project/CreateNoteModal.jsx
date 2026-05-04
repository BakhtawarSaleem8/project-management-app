// src/components/project/CreateNoteModal.jsx
import { useState } from "react";
import { Loader2, X, Link, ArrowRightToLine, User, Calendar, FileText, ClipboardCheck, BookOpen, StickyNote, Lightbulb } from "lucide-react";
import { TEAL_DARK, GOLD, BROWN_MUTED } from "../../config/projectConstants";

const NOTE_CATEGORIES = [
  { value: "meeting_notes", label: "Meeting Notes", icon: Calendar, color: "#3b82f6", description: "Team syncs, standups, planning sessions" },
  { value: "technical_spec", label: "Technical Spec", icon: FileText, color: "#a855f7", description: "Architecture, API designs, implementation details" },
  { value: "decision_log", label: "Decision Log", icon: ClipboardCheck, color: "#f97316", description: "Key decisions, trade-offs, rationale" },
  { value: "project_brief", label: "Project Brief", icon: BookOpen, color: "#10b981", description: "Goals, scope, timeline, stakeholders" },
  { value: "general", label: "General Note", icon: StickyNote, color: "#6b7280", description: "Ideas, research, references" },
];

export default function CreateNoteModal({ isOpen, onClose, onSubmit, onConvertToTask, tasks, members, isCreating }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("meeting_notes");
  const [linkedTasks, setLinkedTasks] = useState([]);
  const [actionItems, setActionItems] = useState([]);
  const [newActionDesc, setNewActionDesc] = useState("");
  const [newActionAssignee, setNewActionAssignee] = useState("");

  const resetForm = () => {
    setTitle("");
    setContent("");
    setCategory("meeting_notes");
    setLinkedTasks([]);
    setActionItems([]);
    setNewActionDesc("");
    setNewActionAssignee("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    
    onSubmit({
      title: title.trim(),
      content: content.trim(),
      category,
      linkedTasks,
      actionItems: actionItems.filter(a => a.description.trim()),
    });
    
    resetForm();
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const addActionItem = () => {
    if (!newActionDesc.trim()) return;
    setActionItems(prev => [...prev, { 
      description: newActionDesc.trim(), 
      assignedTo: newActionAssignee || null,
      status: "pending" 
    }]);
    setNewActionDesc("");
    setNewActionAssignee("");
  };

  const removeActionItem = (index) => {
    setActionItems(prev => prev.filter((_, i) => i !== index));
  };

  const toggleLinkedTask = (taskId) => {
    setLinkedTasks(prev => 
      prev.includes(taskId) 
        ? prev.filter(id => id !== taskId)
        : [...prev, taskId]
    );
  };

  if (!isOpen) return null;

  return (
    <div className="animate-fade-in" onClick={handleClose} style={{
      position: 'fixed', inset: 0,
      background: 'rgba(8, 94, 83, 0.6)', backdropFilter: 'blur(8px)',
      zIndex: 50, display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
      padding: '32px 24px', overflowY: 'auto',
    }}>
      <div className="animate-scale-in" onClick={e => e.stopPropagation()} style={{
        background: 'white', borderRadius: 20, width: '100%', maxWidth: 780,
        boxShadow: '0 32px 64px rgba(0,0,0,0.15)', margin: '0 auto',
      }}>
        {/* Header */}
        <div style={{ padding: '24px 28px', borderBottom: '1px solid #f0ebe0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: `${TEAL_DARK}10`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FileText size={20} color={TEAL_DARK} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#3d2b1f' }}>Create New Note</h2>
              <p style={{ fontSize: '0.72rem', color: BROWN_MUTED }}>{NOTE_CATEGORIES.find(c => c.value === category)?.description}</p>
            </div>
          </div>
          <button onClick={handleClose} style={{ padding: 8, borderRadius: 10, border: 'none', cursor: 'pointer', background: 'transparent', color: BROWN_MUTED }}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ padding: '24px 28px' }}>
            {/* Category selector */}
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#3d2b1f', marginBottom: 10, display: 'block' }}>Category</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 8 }}>
                {NOTE_CATEGORIES.map(cat => {
                  const CatIcon = cat.icon;
                  const isSelected = category === cat.value;
                  return (
                    <button key={cat.value} type="button" onClick={() => setCategory(cat.value)} style={{
                      display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', borderRadius: 10,
                      background: isSelected ? `${cat.color}10` : '#fef9ef',
                      border: isSelected ? `2px solid ${cat.color}` : '2px solid #e8ddd0',
                      color: isSelected ? cat.color : BROWN_MUTED,
                      fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
                    }}>
                      <CatIcon size={17} /> {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Title */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#3d2b1f', marginBottom: 8 }}>Title *</label>
              <input type="text" required value={title} onChange={e => setTitle(e.target.value)}
                style={{ width: '100%', padding: '12px 16px', borderRadius: 10, border: '2px solid #e8ddd0', background: '#fef9ef', fontSize: '0.9rem', color: '#3d2b1f', outline: 'none', fontFamily: 'inherit' }}
                placeholder="E.g., Sprint 12 Planning Notes"
                onFocus={e => { e.target.style.borderColor = TEAL_DARK; e.target.style.background = 'white'; }}
                onBlur={e => { e.target.style.borderColor = '#e8ddd0'; e.target.style.background = '#fef9ef'; }} />
            </div>

            {/* Content */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#3d2b1f', marginBottom: 8 }}>Content *</label>
              <textarea required value={content} onChange={e => setContent(e.target.value)}
                style={{ width: '100%', padding: '14px 16px', borderRadius: 10, border: '2px solid #e8ddd0', background: '#fef9ef', fontSize: '0.9rem', color: '#3d2b1f', outline: 'none', fontFamily: 'inherit', resize: 'vertical', minHeight: 160 }}
                placeholder="Write your notes here..."
                onFocus={e => { e.target.style.borderColor = TEAL_DARK; e.target.style.background = 'white'; }}
                onBlur={e => { e.target.style.borderColor = '#e8ddd0'; e.target.style.background = '#fef9ef'; }} />
            </div>

            {/* Link Tasks */}
            {tasks?.length > 0 && (
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', fontWeight: 600, color: '#3d2b1f', marginBottom: 8 }}>
                  <Link size={14} color={TEAL_DARK} /> Linked Tasks
                </label>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', padding: '10px 14px', borderRadius: 10, border: '2px solid #e8ddd0', background: '#fef9ef', maxHeight: 120, overflowY: 'auto' }}>
                  {tasks.map(task => {
                    const isLinked = linkedTasks.includes(task._id);
                    return (
                      <button key={task._id} type="button" onClick={() => toggleLinkedTask(task._id)} style={{
                        padding: '5px 10px', borderRadius: 8, background: isLinked ? `${TEAL_DARK}12` : 'white',
                        border: isLinked ? `1px solid ${TEAL_DARK}30` : '1px solid #e8ddd0',
                        color: isLinked ? TEAL_DARK : BROWN_MUTED, fontSize: '0.72rem', fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit',
                      }}>{task.title}{isLinked && ' ✓'}</button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Action Items (for meeting notes) */}
            {category === "meeting_notes" && (
              <div style={{ marginBottom: 4, padding: '18px', borderRadius: 12, background: '#fef9ef', border: '2px solid #e8ddd0' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', fontWeight: 600, color: '#3d2b1f', marginBottom: 12 }}>
                  <ArrowRightToLine size={14} color="#f97316" /> Action Items
                </label>

                {actionItems.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 12 }}>
                    {actionItems.map((item, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 10, background: 'white', border: '1px solid #e8ddd0' }}>
                        <span style={{ flex: 1, fontSize: '0.84rem', color: '#3d2b1f' }}>{item.description}</span>
                        {item.assignedTo && (
                          <span style={{ fontSize: '0.7rem', color: BROWN_MUTED }}>
                            <User size={10} /> {members?.find(m => m.user?._id === item.assignedTo)?.user?.username || "Unknown"}
                          </span>
                        )}
                        <button type="button" onClick={() => removeActionItem(idx)} style={{ padding: 2, border: 'none', background: 'transparent', color: '#ef4444', cursor: 'pointer', fontSize: '1rem' }}>×</button>
                      </div>
                    ))}
                  </div>
                )}

                <div style={{ display: 'flex', gap: 8 }}>
                  <input value={newActionDesc} onChange={e => setNewActionDesc(e.target.value)}
                    placeholder="What needs to be done?" style={{ flex: 1, padding: '10px 14px', borderRadius: 8, border: '2px solid #e8ddd0', background: 'white', fontSize: '0.82rem', color: '#3d2b1f', outline: 'none', fontFamily: 'inherit', minWidth: 0 }}
                    onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addActionItem(); } }} />
                  <select value={newActionAssignee} onChange={e => setNewActionAssignee(e.target.value)}
                    style={{ padding: '10px 12px', borderRadius: 8, border: '2px solid #e8ddd0', background: 'white', fontSize: '0.8rem', color: '#3d2b1f', outline: 'none', cursor: 'pointer', fontFamily: 'inherit', maxWidth: 160 }}>
                    <option value="">Unassigned</option>
                    {members?.map(m => (<option key={m.user?._id} value={m.user?._id}>{m.user?.username}</option>))}
                  </select>
                  <button type="button" onClick={addActionItem} style={{ padding: '10px 16px', borderRadius: 8, border: 'none', background: GOLD, color: TEAL_DARK, fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer', fontFamily: 'inherit', whiteSpace: 'nowrap' }}>
                    + Add
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div style={{ padding: '16px 28px 24px', display: 'flex', gap: 12, borderTop: '1px solid #f0ebe0' }}>
            <button type="button" onClick={handleClose} style={{ flex: 1, padding: '12px 16px', borderRadius: 10, border: '2px solid #e8ddd0', background: 'white', color: '#3d2b1f', fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer', fontFamily: 'inherit' }}>
              Cancel
            </button>
            <button type="submit" disabled={isCreating || !title.trim() || !content.trim()} style={{
              flex: 1, padding: '12px 16px', borderRadius: 10, border: 'none', background: TEAL_DARK, color: GOLD, fontWeight: 700, fontSize: '0.875rem',
              cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              opacity: (!title.trim() || !content.trim() || isCreating) ? 0.5 : 1,
            }}>
              {isCreating ? <Loader2 className="animate-spin" size={18} /> : "Save Note"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}