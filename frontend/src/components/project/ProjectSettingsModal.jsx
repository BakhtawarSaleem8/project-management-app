// src/components/project/ProjectSettingsModal.jsx
import { useState } from "react";
import { X, Loader2, Settings, Globe, Trash2, AlertTriangle } from "lucide-react";
import { TEAL_DARK, GOLD, BROWN_MUTED } from "../../config/projectConstants";

export default function ProjectSettingsModal({ isOpen, onClose, project, onUpdate, onDelete }) {
  const [formData, setFormData] = useState({
    name: project?.name || "",
    description: project?.description || "",
  });
  const [isSaving, setIsSaving] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  if (!isOpen) return null;

  const handleSave = async () => {
    if (!formData.name.trim()) return;
    setIsSaving(true);
    await onUpdate(formData);
    setIsSaving(false);
    onClose();
  };

  const handleDelete = async () => {
    await onDelete();
    onClose();
  };

  return (
    <div className="animate-fade-in" onClick={onClose} style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)',
      zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '20px',
    }}>
      <div className="animate-scale-in" onClick={e => e.stopPropagation()} style={{
        background: 'white', borderRadius: 20, width: '100%', maxWidth: 520,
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
              <Settings size={20} color={TEAL_DARK} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#3d2b1f' }}>Project Settings</h2>
              <p style={{ fontSize: '0.7rem', color: BROWN_MUTED }}>Manage project details and settings</p>
            </div>
          </div>
          <button onClick={onClose} style={{
            padding: 8, borderRadius: 10, border: 'none',
            background: 'transparent', cursor: 'pointer', color: BROWN_MUTED,
          }}>
            <X size={18} />
          </button>
        </div>

        <div style={{ padding: '24px' }}>
          {/* Project Name */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#3d2b1f', marginBottom: 6 }}>
              Project Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Project name"
              style={{
                width: '100%', padding: '10px 14px', borderRadius: 10,
                border: '2px solid #e8ddd0', background: '#fef9ef',
                fontSize: '0.9rem', color: '#3d2b1f', outline: 'none',
                fontFamily: 'inherit',
              }}
              onFocus={e => e.target.style.borderColor = TEAL_DARK}
              onBlur={e => e.target.style.borderColor = '#e8ddd0'}
            />
          </div>

          {/* Description */}
          <div style={{ marginBottom: 24 }}>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#3d2b1f', marginBottom: 6 }}>
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
              rows={4}
              placeholder="What is this project about?"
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

          {/* Danger Zone */}
          <div style={{
            marginTop: 32, padding: '16px', borderRadius: 12,
            background: '#fef2f2', border: '1px solid #fee2e2',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <AlertTriangle size={16} color="#dc2626" />
              <h3 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#991b1b' }}>Danger Zone</h3>
            </div>
            <p style={{ fontSize: '0.75rem', color: '#7f1d1d', marginBottom: 12 }}>
              Once you delete a project, there is no going back. Please be certain.
            </p>
            {!showDeleteConfirm ? (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                style={{
                  padding: '8px 16px', borderRadius: 8, border: 'none',
                  background: '#dc2626', color: 'white', fontWeight: 600,
                  fontSize: '0.75rem', cursor: 'pointer', fontFamily: 'inherit',
                }}
              >
                Delete Project
              </button>
            ) : (
              <div>
                <p style={{ fontSize: '0.7rem', color: '#991b1b', marginBottom: 10 }}>
                  Type <strong>{formData.name}</strong> to confirm deletion:
                </p>
                <input
                  type="text"
                  placeholder="Project name"
                  style={{
                    width: '100%', padding: '8px 12px', borderRadius: 8,
                    border: '2px solid #fee2e2', background: 'white',
                    fontSize: '0.8rem', marginBottom: 10, outline: 'none',
                  }}
                  onChange={e => {
                    if (e.target.value === formData.name) {
                      document.getElementById('confirmDelete').disabled = false;
                    } else {
                      document.getElementById('confirmDelete').disabled = true;
                    }
                  }}
                />
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    id="confirmDelete"
                    disabled={true}
                    onClick={handleDelete}
                    style={{
                      padding: '8px 16px', borderRadius: 8, border: 'none',
                      background: '#dc2626', color: 'white', fontWeight: 600,
                      fontSize: '0.75rem', cursor: 'pointer', fontFamily: 'inherit',
                      opacity: 0.5,
                    }}
                  >
                    Confirm Delete
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(false)}
                    style={{
                      padding: '8px 16px', borderRadius: 8, border: '1px solid #e8ddd0',
                      background: 'white', color: '#3d2b1f', fontWeight: 600,
                      fontSize: '0.75rem', cursor: 'pointer', fontFamily: 'inherit',
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
            <button
              type="button"
              onClick={onClose}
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
              onClick={handleSave}
              disabled={isSaving || !formData.name.trim()}
              style={{
                flex: 1, padding: '10px 16px', borderRadius: 10,
                border: 'none', background: TEAL_DARK, color: GOLD,
                fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer',
                fontFamily: 'inherit', display: 'flex', alignItems: 'center',
                justifyContent: 'center', gap: 8,
                opacity: (!formData.name.trim() || isSaving) ? 0.5 : 1,
              }}
            >
              {isSaving ? <Loader2 className="animate-spin" size={16} /> : "Save Changes"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}