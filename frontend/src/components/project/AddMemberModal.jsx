// src/components/project/AddMemberModal.jsx
import { useState } from "react";
import { X, Loader2, UserPlus, Mail, AlertCircle } from "lucide-react";
import { TEAL_DARK, GOLD, BROWN_MUTED } from "../../config/projectConstants";

export default function AddMemberModal({ isOpen, onClose, onSubmit, isPending }) {
  const [formData, setFormData] = useState({
    email: "",
    role: "member",
  });
  const [errors, setErrors] = useState({});

  const resetForm = () => {
    setFormData({ email: "", role: "member" });
    setErrors({});
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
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

  const roles = [
    { value: "admin", label: "Admin", description: "Full access to project settings and member management" },
    { value: "project_admin", label: "Project Admin", description: "Can manage tasks and notes, but not members" },
    { value: "member", label: "Member", description: "Can view and create tasks and notes" },
    { value: "viewer", label: "Viewer", description: "Read-only access" },
  ];

  if (!isOpen) return null;

  return (
    <div className="animate-fade-in" onClick={handleClose} style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)',
      zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '20px',
    }}>
      <div className="animate-scale-in" onClick={e => e.stopPropagation()} style={{
        background: 'white', borderRadius: 20, width: '100%', maxWidth: 480,
        boxShadow: '0 32px 64px rgba(0,0,0,0.15)',
      }}>
        {/* Header */}
        <div style={{
          padding: '20px 24px', borderBottom: '2px solid #f0ebe0',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: `${TEAL_DARK}10`, display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <UserPlus size={20} color={TEAL_DARK} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#3d2b1f' }}>Add Team Member</h2>
              <p style={{ fontSize: '0.7rem', color: BROWN_MUTED }}>Invite someone to collaborate</p>
            </div>
          </div>
          <button onClick={handleClose} style={{
            padding: 8, borderRadius: 10, border: 'none',
            background: 'transparent', cursor: 'pointer', color: BROWN_MUTED,
          }}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: '24px' }}>
          {/* Email */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', fontWeight: 600, color: '#3d2b1f', marginBottom: 6 }}>
              <Mail size={14} /> Email Address <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={e => { setFormData(prev => ({ ...prev, email: e.target.value })); setErrors(prev => ({ ...prev, email: null })); }}
              placeholder="teammate@example.com"
              style={{
                width: '100%', padding: '10px 14px', borderRadius: 10,
                border: `2px solid ${errors.email ? '#ef4444' : '#e8ddd0'}`,
                background: '#fef9ef', fontSize: '0.9rem', color: '#3d2b1f',
                outline: 'none', fontFamily: 'inherit',
              }}
              onFocus={e => e.target.style.borderColor = TEAL_DARK}
              onBlur={e => { if (!errors.email) e.target.style.borderColor = '#e8ddd0'; }}
            />
            {errors.email && (
              <p style={{ fontSize: '0.7rem', color: '#ef4444', marginTop: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
                <AlertCircle size={12} /> {errors.email}
              </p>
            )}
          </div>

          {/* Role Selection */}
          <div style={{ marginBottom: 24 }}>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#3d2b1f', marginBottom: 6 }}>
              Role
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {roles.map(role => (
                <label key={role.value} style={{
                  display: 'flex', alignItems: 'flex-start', gap: 12,
                  padding: '12px', borderRadius: 10, cursor: 'pointer',
                  background: formData.role === role.value ? `${TEAL_DARK}08` : 'transparent',
                  border: `2px solid ${formData.role === role.value ? TEAL_DARK : '#e8ddd0'}`,
                  transition: 'all 0.2s',
                }}>
                  <input
                    type="radio"
                    name="role"
                    value={role.value}
                    checked={formData.role === role.value}
                    onChange={e => setFormData(prev => ({ ...prev, role: e.target.value }))}
                    style={{ marginTop: 2, accentColor: TEAL_DARK }}
                  />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '0.85rem', fontWeight: 600, color: '#3d2b1f' }}>{role.label}</p>
                    <p style={{ fontSize: '0.7rem', color: BROWN_MUTED, marginTop: 2 }}>{role.description}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 12 }}>
            <button
              type="button"
              onClick={handleClose}
              style={{
                flex: 1, padding: '10px 16px', borderRadius: 10,
                border: '2px solid #e8ddd0', background: 'white',
                color: '#3d2b1f', fontWeight: 600, fontSize: '0.85rem',
                cursor: 'pointer', fontFamily: 'inherit',
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPending || !formData.email.trim()}
              style={{
                flex: 1, padding: '10px 16px', borderRadius: 10,
                border: 'none', background: TEAL_DARK, color: GOLD,
                fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer',
                fontFamily: 'inherit', display: 'flex', alignItems: 'center',
                justifyContent: 'center', gap: 8,
                opacity: (!formData.email.trim() || isPending) ? 0.5 : 1,
              }}
            >
              {isPending ? <Loader2 className="animate-spin" size={16} /> : "Add Member"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}