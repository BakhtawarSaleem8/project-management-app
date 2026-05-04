// src/components/project/ProjectHeader.jsx
import { Link } from "react-router-dom";
import { ArrowLeft, Plus, Settings, Layout, Calendar, MessageSquare, Users, Activity } from "lucide-react";
import { TEAL_DARK, GOLD, BROWN_MUTED, TABS } from "../../config/projectConstants";

const TAB_ICONS = {
  board: Layout,
  timeline: Calendar,
  notes: MessageSquare,
  members: Users,
  activity: Activity,
};

export default function ProjectHeader({ projectName, activeTab, onTabChange, onSettingsClick, onNewTask }) {
  return (
    <header style={{
      background: TEAL_DARK,
      position: 'sticky', top: 0, zIndex: 20,
      boxShadow: '0 2px 16px rgba(8,94,83,0.15)',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 60 }}>
          {/* Left - Back + Title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
            <Link to="/" style={{
              padding: 8, borderRadius: 10, color: 'rgba(255,255,255,0.7)',
              display: 'flex', transition: 'all 0.15s', textDecoration: 'none',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'white'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; }}>
              <ArrowLeft size={18} />
            </Link>
            <h1 style={{
              fontSize: '1.05rem', fontWeight: 700, color: 'white',
              overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              letterSpacing: '-0.01em',
            }}>
              {projectName || "Project"}
            </h1>
          </div>

          {/* Center - Tabs */}
          <div style={{ display: 'flex', padding: 3, borderRadius: 12, background: 'rgba(255,255,255,0.08)', gap: 2 }}>
            {TABS.map(tab => {
              const Icon = TAB_ICONS[tab.key];
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => onTabChange(tab.key)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 7,
                    padding: '8px 16px', borderRadius: 10,
                    border: 'none', cursor: 'pointer',
                    fontSize: '0.8rem', fontWeight: 600,
                    background: isActive ? GOLD : 'transparent',
                    color: isActive ? TEAL_DARK : 'rgba(255,255,255,0.65)',
                    transition: 'all 0.2s',
                    fontFamily: 'inherit',
                  }}
                  onMouseEnter={e => { if (!isActive) e.currentTarget.style.color = 'white'; }}
                  onMouseLeave={e => { if (!isActive) e.currentTarget.style.color = 'rgba(255,255,255,0.65)'; }}
                >
                  <Icon size={15} />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right - Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button onClick={onNewTask} style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              background: GOLD, color: TEAL_DARK, fontWeight: 700,
              fontSize: '0.8rem', borderRadius: 10, padding: '8px 16px',
              border: 'none', cursor: 'pointer', fontFamily: 'inherit',
              transition: 'all 0.15s',
            }}
              onMouseEnter={e => e.currentTarget.style.filter = 'brightness(1.08)'}
              onMouseLeave={e => e.currentTarget.style.filter = 'brightness(1)'}>
              <Plus size={15} /> <span className="hidden sm:inline">New Task</span>
            </button>
            <button onClick={onSettingsClick} style={{
              padding: 8, borderRadius: 10, border: 'none', cursor: 'pointer',
              background: 'transparent', color: 'rgba(255,255,255,0.6)',
              transition: 'all 0.15s',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'white'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; }}>
              <Settings size={17} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}