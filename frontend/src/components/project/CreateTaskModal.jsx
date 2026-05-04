// src/components/project/CreateTaskModal.jsx
import { useState } from "react";
import { X, Loader2, AlertCircle, Calendar, User, Paperclip, ChevronDown } from "lucide-react";
import { TEAL_DARK, GOLD, BROWN_MUTED } from "../../config/projectConstants";

export default function CreateTaskModal({ isOpen, onClose, onSubmit, isPending, members }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    assignedTo: "",
    status: "todo",
    priority: "medium",
    dueDate: "",
  });
  const [errors, setErrors] = useState({});

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      assignedTo: "",
      status: "todo",
      priority: "medium",
      dueDate: "",
    });
    setErrors({});
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (formData.title.length > 200) newErrors.title = "Title must be less than 200 characters";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    onSubmit(formData);
    resetForm();
  };

  const statuses = [
    { value: "todo", label: "To Do", color: "#f59e0b", bg: "#fef3c7" },
    { value: "in_progress", label: "In Progress", color: "#3b82f6", bg: "#dbeafe" },
    { value: "in_review", label: "In Review", color: "#8b5cf6", bg: "#ede9fe" },
    { value: "done", label: "Done", color: "#10b981", bg: "#d1fae5" },
  ];

  const priorities = [
    { value: "low", label: "Low", color: "#6b7280", bg: "#f3f4f6" },
    { value: "medium", label: "Medium", color: "#f59e0b", bg: "#fef3c7" },
    { value: "high", label: "High", color: "#ef4444", bg: "#fee2e2" },
    { value: "urgent", label: "Urgent", color: "#dc2626", bg: "#fee2e2" },
  ];

  if (!isOpen) return null;

  return (
    <div className="animate-fade-in" onClick={handleClose} style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)',
      zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '20px',
    }}>
      <div className="animate-scale-in" onClick={e => e.stopPropagation()} style={{
        background: 'white', borderRadius: 20, width: '100%', maxWidth: 560,
        maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 32px 64px rgba(0,0,0,0.15)',
      }}>
        {/* Header */}
        <div style={{
          padding: '20px 24px', borderBottom: '2px solid #f0ebe0',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#3d2b1f' }}>Create New Task</h2>
            <p style={{ fontSize: '0.75rem', color: BROWN_MUTED, marginTop: 2 }}>
              Add a task to track work on this project
            </p>
          </div>
          <button onClick={handleClose} style={{
            padding: 8, borderRadius: 10, border: 'none',
            background: 'transparent', cursor: 'pointer', color: BROWN_MUTED,
          }}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: '24px' }}>
          {/* Title */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#3d2b1f', marginBottom: 6 }}>
              Title <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={e => { setFormData(prev => ({ ...prev, title: e.target.value })); setErrors(prev => ({ ...prev, title: null })); }}
              placeholder="E.g., Implement authentication API"
              style={{
                width: '100%', padding: '10px 14px', borderRadius: 10,
                border: `2px solid ${errors.title ? '#ef4444' : '#e8ddd0'}`,
                background: '#fef9ef', fontSize: '0.9rem', color: '#3d2b1f',
                outline: 'none', fontFamily: 'inherit',
              }}
              onFocus={e => e.target.style.borderColor = TEAL_DARK}
              onBlur={e => { if (!errors.title) e.target.style.borderColor = '#e8ddd0'; }}
            />
            {errors.title && (
              <p style={{ fontSize: '0.7rem', color: '#ef4444', marginTop: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
                <AlertCircle size={12} /> {errors.title}
              </p>
            )}
          </div>

          {/* Description */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#3d2b1f', marginBottom: 6 }}>
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
              rows={4}
              placeholder="Describe what needs to be done..."
              style={{
                width: '100%', padding: '10px 14px', borderRadius: 10,
                border: '2px solid #e8ddd0', background: '#fef9ef',
                fontSize: '0.9rem', color: '#3d2b1f', outline: 'none',
                fontFamily: 'inherit', resize: 'vertical',
              }}
              onFocus={e => e.target.style.borderColor = TEAL_DARK}
              onBlur={e => e.target.style.borderColor = '#e8ddd0'}
            />
          </div>

          {/* Status and Priority Row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
            {/* Status */}
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#3d2b1f', marginBottom: 6 }}>
                Status
              </label>
              <div style={{ position: 'relative' }}>
                <select
                  value={formData.status}
                  onChange={e => setFormData(prev => ({ ...prev, status: e.target.value }))}
                  style={{
                    width: '100%', padding: '10px 32px 10px 14px', borderRadius: 10,
                    border: '2px solid #e8ddd0', background: '#fef9ef',
                    fontSize: '0.85rem', color: '#3d2b1f', outline: 'none',
                    cursor: 'pointer', fontFamily: 'inherit', appearance: 'none',
                  }}
                >
                  {statuses.map(s => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
                <ChevronDown size={16} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: BROWN_MUTED }} />
              </div>
            </div>

            {/* Priority */}
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#3d2b1f', marginBottom: 6 }}>
                Priority
              </label>
              <div style={{ position: 'relative' }}>
                <select
                  value={formData.priority}
                  onChange={e => setFormData(prev => ({ ...prev, priority: e.target.value }))}
                  style={{
                    width: '100%', padding: '10px 32px 10px 14px', borderRadius: 10,
                    border: '2px solid #e8ddd0', background: '#fef9ef',
                    fontSize: '0.85rem', color: '#3d2b1f', outline: 'none',
                    cursor: 'pointer', fontFamily: 'inherit', appearance: 'none',
                  }}
                >
                  {priorities.map(p => (
                    <option key={p.value} value={p.value}>{p.label}</option>
                  ))}
                </select>
                <ChevronDown size={16} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: BROWN_MUTED }} />
              </div>
            </div>
          </div>

          {/* Assignee and Due Date Row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
            {/* Assignee */}
            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', fontWeight: 600, color: '#3d2b1f', marginBottom: 6 }}>
                <User size={14} /> Assignee
              </label>
              <div style={{ position: 'relative' }}>
                <select
                  value={formData.assignedTo}
                  onChange={e => setFormData(prev => ({ ...prev, assignedTo: e.target.value }))}
                  style={{
                    width: '100%', padding: '10px 32px 10px 14px', borderRadius: 10,
                    border: '2px solid #e8ddd0', background: '#fef9ef',
                    fontSize: '0.85rem', color: '#3d2b1f', outline: 'none',
                    cursor: 'pointer', fontFamily: 'inherit', appearance: 'none',
                  }}
                >
                  <option value="">Unassigned</option>
                  {members?.map(member => (
                    <option key={member.user?._id} value={member.user?._id}>
                      {member.user?.fullName || member.user?.username}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: BROWN_MUTED }} />
              </div>
            </div>

            {/* Due Date */}
            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', fontWeight: 600, color: '#3d2b1f', marginBottom: 6 }}>
                <Calendar size={14} /> Due Date
              </label>
              <input
                type="date"
                value={formData.dueDate}
                onChange={e => setFormData(prev => ({ ...prev, dueDate: e.target.value }))}
                style={{
                  width: '100%', padding: '10px 14px', borderRadius: 10,
                  border: '2px solid #e8ddd0', background: '#fef9ef',
                  fontSize: '0.85rem', color: '#3d2b1f', outline: 'none',
                  fontFamily: 'inherit',
                }}
                onFocus={e => e.target.style.borderColor = TEAL_DARK}
                onBlur={e => e.target.style.borderColor = '#e8ddd0'}
              />
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
            <button
              type="button"
              onClick={handleClose}
              style={{
                flex: 1, padding: '12px 16px', borderRadius: 10,
                border: '2px solid #e8ddd0', background: 'white',
                color: '#3d2b1f', fontWeight: 600, fontSize: '0.875rem',
                cursor: 'pointer', fontFamily: 'inherit',
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPending || !formData.title.trim()}
              style={{
                flex: 1, padding: '12px 16px', borderRadius: 10,
                border: 'none', background: TEAL_DARK, color: GOLD,
                fontWeight: 700, fontSize: '0.875rem', cursor: 'pointer',
                fontFamily: 'inherit', display: 'flex', alignItems: 'center',
                justifyContent: 'center', gap: 8,
                opacity: (!formData.title.trim() || isPending) ? 0.5 : 1,
              }}
            >
              {isPending ? <Loader2 className="animate-spin" size={18} /> : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}