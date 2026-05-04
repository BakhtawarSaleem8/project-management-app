// src/components/project/MembersView.jsx
import { Loader2, UserPlus } from "lucide-react";
import { TEAL_DARK, GOLD, BROWN_MUTED } from "../../config/projectConstants";
import MemberCard from "./MemberCard";

export default function MembersView({ members, onAddMember, onUpdateRole, onRemoveMember }) {
  const adminCount = members?.filter(m => m.role === 'admin').length || 0;
  const paCount = members?.filter(m => m.role === 'project_admin').length || 0;
  const memberCount = members?.filter(m => m.role === 'member').length || 0;

  return (
    <div style={{ maxWidth: 720, margin: '0 auto' }}>
      {/* Header */}
      <div className="animate-fade-in-up" style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28,
      }}>
        <div>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: TEAL_DARK }}>Team Members</h2>
          <p style={{ marginTop: 4, fontSize: '0.85rem', color: BROWN_MUTED }}>
            {members?.length || 0} member{members?.length !== 1 ? 's' : ''} · {adminCount} admin, {paCount} project admin, {memberCount} member
          </p>
        </div>
        <button onClick={onAddMember} style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: TEAL_DARK, color: GOLD, fontWeight: 700,
          fontSize: '0.85rem', borderRadius: 12, padding: '10px 20px',
          border: 'none', cursor: 'pointer', fontFamily: 'inherit',
          transition: 'all 0.15s',
        }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(8,94,83,0.2)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
          <UserPlus size={16} /> Add Member
        </button>
      </div>

      {/* Members list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {!members ? (
          <div style={{ textAlign: 'center', padding: '56px 0' }}>
            <Loader2 className="animate-spin" size={28} color={TEAL_DARK} style={{ margin: '0 auto' }} />
          </div>
        ) : members.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '56px 0', background: 'white', borderRadius: 16, border: '2px dashed #e8ddd0' }}>
            <p style={{ fontSize: '0.9rem', color: BROWN_MUTED, fontWeight: 500 }}>No members yet. Invite your team!</p>
          </div>
        ) : members.map((m, idx) => (
          <MemberCard
            key={idx}
            member={m}
            index={idx}
            onUpdateRole={onUpdateRole}
            onRemove={onRemoveMember}
          />
        ))}
      </div>
    </div>
  );
}