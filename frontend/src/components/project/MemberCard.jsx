// src/components/project/MemberCard.jsx
import { Trash2, Crown, Shield, User } from "lucide-react";
import { ROLE_CONFIG, MEMBER_COLORS, TEAL_DARK, BROWN_MUTED } from "../../config/projectConstants";

const ROLE_ICONS = {
  admin: Crown,
  project_admin: Shield,
  member: User,
};

export default function MemberCard({ member, index, onUpdateRole, onRemove }) {
  const roleConfig = ROLE_CONFIG[member.role] || ROLE_CONFIG.member;
  const RoleIcon = ROLE_ICONS[member.role] || User;
  const color = MEMBER_COLORS[index % MEMBER_COLORS.length];
  const user = member.user;

  return (
    <div className={`animate-fade-in-up stagger-${Math.min(index + 1, 6)}`} style={{
      background: 'white', borderRadius: 14, border: '2px solid #f0ebe0',
      padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      transition: 'all 0.2s',
    }}
      onMouseEnter={e => e.currentTarget.style.borderColor = `${color}50`}
      onMouseLeave={e => e.currentTarget.style.borderColor = '#f0ebe0'}>
      
      {/* User info */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{
          width: 42, height: 42, borderRadius: 12,
          background: color, display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'white', fontSize: '0.9rem', fontWeight: 700,
        }}>
          {user?.username?.[0]?.toUpperCase() || "U"}
        </div>
        <div>
          <p style={{ fontSize: '0.9rem', fontWeight: 600, color: '#3d2b1f' }}>
            {user?.fullName || user?.username}
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
            <RoleIcon size={13} color={roleConfig.color} />
            <span style={{ fontSize: '0.72rem', fontWeight: 600, color: roleConfig.color }}>
              {roleConfig.label}
            </span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <select
          value={member.role}
          onChange={e => onUpdateRole(user?._id, e.target.value)}
          style={{
            fontSize: '0.75rem', fontWeight: 600, borderRadius: 8,
            padding: '6px 10px', border: '2px solid #e8ddd0',
            background: '#fef9ef', color: '#3d2b1f', cursor: 'pointer', outline: 'none',
            fontFamily: 'inherit',
          }}>
          <option value="admin">Admin</option>
          <option value="project_admin">Project Admin</option>
          <option value="member">Member</option>
        </select>
        <button
          onClick={() => onRemove(user?._id)}
          style={{
            padding: 6, borderRadius: 8, border: 'none', cursor: 'pointer',
            background: 'transparent', color: '#ef4444', transition: 'all 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.1)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );
}