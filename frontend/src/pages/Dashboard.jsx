import { useState, useMemo, useCallback } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import api from "../lib/axios";
import {
  Plus, FolderDot, Calendar, Loader2, LogOut, LayoutDashboard,
  ChevronRight, Search, X, KeyRound, Users, ListTodo, Sparkles,
  ArrowUpRight, FileText, CheckSquare, ClipboardList, Target, Zap,
  MessageSquare, MailWarning
} from "lucide-react";

// ── Constants ──
const FLOATING_ICONS = [
  { Icon: FileText, color: "#097ee6", size: 28, top: "8%", left: "12%", anim: "animate-float", delay: "0s" },
  { Icon: CheckSquare, color: "#1aae39", size: 32, top: "15%", right: "10%", anim: "animate-float-reverse", delay: "1s" },
  { Icon: Users, color: "#ae6eed", size: 24, bottom: "20%", left: "8%", anim: "animate-float-slow", delay: "0.5s" },
  { Icon: ClipboardList, color: "#ff8d37", size: 30, top: "60%", right: "5%", anim: "animate-float", delay: "2s" },
  { Icon: MessageSquare, color: "#f78975", size: 22, bottom: "12%", right: "18%", anim: "animate-float-reverse", delay: "1.5s" },
  { Icon: Target, color: "#2a9d99", size: 26, top: "40%", left: "5%", anim: "animate-float-slow", delay: "3s" },
  { Icon: Zap, color: "#ffd272", size: 20, top: "75%", left: "20%", anim: "animate-float", delay: "0.8s" },
];

const DECORATIVE_DOTS = [
  { color: "#ae6eed", top: "25%", left: "30%", size: 6 },
  { color: "#ff8d37", top: "35%", right: "25%", size: 8 },
  { color: "#1aae39", bottom: "30%", left: "35%", size: 5 },
  { color: "#f78975", top: "70%", right: "30%", size: 7 },
  { color: "#097ee6", bottom: "45%", left: "25%", size: 6 },
  { color: "#ffd272", top: "50%", right: "15%", size: 4 },
  { color: "#2a9d99", bottom: "15%", right: "40%", size: 6 },
];

// Vibrant card color palettes - each card gets a unique personality
const CARD_THEMES = [
  { bg: '#fdf2f8', border: '#fbcfe8', accent: '#ec4899', gradient: 'linear-gradient(135deg, #fdf2f8, #fce7f3)' },  // Pink
  { bg: '#faf5ff', border: '#e9d5ff', accent: '#a855f7', gradient: 'linear-gradient(135deg, #faf5ff, #f3e8ff)' },  // Purple
  { bg: '#fff7ed', border: '#fed7aa', accent: '#f97316', gradient: 'linear-gradient(135deg, #fff7ed, #ffedd5)' },  // Orange
  { bg: '#ecfdf5', border: '#a7f3d0', accent: '#10b981', gradient: 'linear-gradient(135deg, #ecfdf5, #d1fae5)' },  // Emerald
  { bg: '#eff6ff', border: '#bfdbfe', accent: '#3b82f6', gradient: 'linear-gradient(135deg, #eff6ff, #dbeafe)' },  // Blue
  { bg: '#f0fdfa', border: '#99f6e4', accent: '#14b8a6', gradient: 'linear-gradient(135deg, #f0fdfa, #ccfbf1)' },  // Teal
  { bg: '#fefce8', border: '#fef08a', accent: '#eab308', gradient: 'linear-gradient(135deg, #fefce8, #fef9c3)' },  // Yellow
  { bg: '#fff1f2', border: '#fecdd3', accent: '#f43f5e', gradient: 'linear-gradient(135deg, #fff1f2, #ffe4e6)' },  // Rose
];

const TEAL_DARK = 'rgb(8, 94, 83)';
const GOLD = 'rgb(197, 187, 107)';
const BROWN_MUTED = '#b18164';

// ── Sub-components ──

/** Floating background decorations */
const BackgroundDecorations = () => (
  <>
    {/* Glow circles */}
    <div style={{ position: 'absolute', top: '-8%', right: '-5%', width: 300, height: 300, borderRadius: '50%', background: 'rgba(9,126,230,0.08)', pointerEvents: 'none' }} />
    <div style={{ position: 'absolute', bottom: '-10%', left: '-5%', width: 250, height: 250, borderRadius: '50%', background: 'rgba(26,174,57,0.06)', pointerEvents: 'none' }} />
    <div style={{ position: 'absolute', top: '50%', left: '50%', width: 200, height: 200, borderRadius: '50%', background: 'rgba(174,110,237,0.05)', transform: 'translate(-50%, -50%)', pointerEvents: 'none' }} />
    
    {/* Floating icons */}
    {FLOATING_ICONS.map((item, i) => {
      const IconComponent = item.Icon;
      return (
        <div key={i} className={`floating-icon ${item.anim}`} style={{ position: 'absolute', top: item.top, left: item.left, right: item.right, bottom: item.bottom, animationDelay: item.delay, opacity: 0.5 }}>
          <div style={{ width: 50, height: 50, borderRadius: 14, background: `${item.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <IconComponent style={{ width: item.size, height: item.size, color: item.color }} />
          </div>
        </div>
      );
    })}
    
    {/* Decorative dots */}
    {DECORATIVE_DOTS.map((dot, i) => (
      <div key={`dot-${i}`} className="animate-pulse-soft" style={{ position: 'absolute', top: dot.top, left: dot.left, right: dot.right, bottom: dot.bottom, width: dot.size, height: dot.size, borderRadius: '50%', background: dot.color, opacity: 0.4, animationDelay: `${i * 0.3}s` }} />
    ))}
  </>
);

/** Sidebar navigation */
const Sidebar = ({ user, userInitial, projectsData, onLogout, onCreateProject }) => (
  <aside style={{
    width: 270, flexShrink: 0,
    background: `linear-gradient(180deg, ${TEAL_DARK} 0%, #066056 100%)`,
    display: 'flex', flexDirection: 'column',
    position: 'sticky', top: 0, height: '100vh', overflowY: 'auto',
  }} className="hidden lg:flex">
    
    {/* Logo */}
    <div style={{ padding: '28px 24px 20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 42, height: 42, borderRadius: 12, background: GOLD, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 16px rgba(197,187,107,0.3)' }}>
          <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke={TEAL_DARK} strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
          </svg>
        </div>
        <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'white', letterSpacing: '-0.02em' }}>Basecampy</span>
      </div>
    </div>

    {/* Navigation */}
    <nav style={{ padding: '0 16px', marginTop: 8 }}>
      <SectionLabel>Menu</SectionLabel>
      <NavItem active icon={LayoutDashboard} label="Dashboard" />
      
      <SectionLabel style={{ marginTop: 24 }}>Account</SectionLabel>
      <Link to="/change-password" style={{ textDecoration: 'none' }}>
        <NavItem icon={KeyRound} label="Change Password" />
      </Link>
    </nav>

    {/* Projects list */}
    <div style={{ padding: '0 16px', marginTop: 24, flex: 1, overflowY: 'auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 10px', marginBottom: 8 }}>
        <SectionLabel>Your Projects</SectionLabel>
        <IconButton onClick={onCreateProject}>
          <Plus size={14} />
        </IconButton>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {projectsData?.map((project) => (
          <Link key={project._id} to={`/project/${project._id}`} style={{ textDecoration: 'none' }}>
            <ProjectListItem name={project?.project?.name} />
          </Link>
        ))}
      </div>
    </div>

    {/* User profile */}
    <UserProfile user={user} userInitial={userInitial} onLogout={onLogout} />
  </aside>
);

const SectionLabel = ({ children, style }) => (
  <p style={{ fontSize: '0.6rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(197,187,107,0.7)', padding: '0 10px', marginBottom: 8, ...style }}>
    {children}
  </p>
);

const NavItem = ({ icon: Icon, label, active }) => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderRadius: 12,
    background: active ? 'rgba(197,187,107,0.15)' : 'transparent',
    color: active ? GOLD : 'rgba(255,255,255,0.7)', fontSize: '0.85rem', fontWeight: active ? 600 : 500,
    transition: 'all 0.15s', cursor: 'pointer',
  }}
    onMouseEnter={e => { if (!active) { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = 'white'; } }}
    onMouseLeave={e => { if (!active) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; } }}
  >
    <Icon size={18} />
    {label}
  </div>
);

const IconButton = ({ onClick, children }) => (
  <button onClick={onClick} style={{
    width: 26, height: 26, borderRadius: 8, border: 'none', cursor: 'pointer',
    background: 'rgba(197,187,107,0.15)', color: GOLD,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    transition: 'all 0.15s',
  }}
    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(197,187,107,0.3)'; }}
    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(197,187,107,0.15)'; }}
  >
    {children}
  </button>
);

const ProjectListItem = ({ name }) => (
  <div style={{
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '9px 14px', borderRadius: 10,
    color: 'rgba(255,255,255,0.65)', fontSize: '0.84rem', fontWeight: 500,
    transition: 'all 0.15s',
  }}
    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = 'white'; }}
    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.65)'; }}
  >
    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{name}</span>
    <ChevronRight size={14} style={{ opacity: 0, flexShrink: 0 }} />
  </div>
);

const UserProfile = ({ user, userInitial, onLogout }) => (
  <div style={{ padding: '16px' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderRadius: 12, background: 'rgba(0,0,0,0.2)' }}>
      {user?.avatar?.url ? (
        <img src={user.avatar.url} alt="" style={{ width: 34, height: 34, borderRadius: '50%', objectFit: 'cover' }} />
      ) : (
        <div style={{ width: 34, height: 34, borderRadius: '50%', background: `linear-gradient(135deg, ${GOLD}, #ffd272)`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: TEAL_DARK, fontSize: '0.8rem', fontWeight: 700 }}>
          {userInitial}
        </div>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontSize: '0.813rem', fontWeight: 600, color: 'white', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.fullName || user?.username}</p>
        <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.email}</p>
      </div>
      <button onClick={onLogout} style={{ padding: 6, borderRadius: 8, border: 'none', cursor: 'pointer', background: 'transparent', color: 'rgba(255,255,255,0.5)', flexShrink: 0 }}
        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(247,137,117,0.2)'; e.currentTarget.style.color = '#f78975'; }}
        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; }}>
        <LogOut size={16} />
      </button>
    </div>
  </div>
);

/** Empty state when no projects exist */
const EmptyState = ({ onCreateProject }) => (
  <div className="animate-fade-in-up" style={{ textAlign: 'center', padding: '80px 24px', background: 'white', border: '2px dashed #e8ddd0', borderRadius: 20 }}>
    <div style={{ width: 80, height: 80, borderRadius: 20, margin: '0 auto 24px', background: `linear-gradient(135deg, rgba(8,94,83,0.08), rgba(197,187,107,0.15))`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <FolderDot size={40} color={TEAL_DARK} />
    </div>
    <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: TEAL_DARK }}>No projects yet</h3>
    <p style={{ marginTop: 8, fontSize: '0.9rem', color: BROWN_MUTED, maxWidth: 360, margin: '8px auto 0', lineHeight: 1.6 }}>
      Get started by creating a new project to organize your tasks and team.
    </p>
    <button onClick={onCreateProject} style={{ marginTop: 24, fontSize: '0.9rem', fontWeight: 700, color: TEAL_DARK, background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>
      Create your first project <ArrowUpRight size={14} style={{ marginLeft: 4 }} />
    </button>
  </div>
);

/** Individual project card */
const ProjectCard = ({ project, index }) => {
  const theme = CARD_THEMES[index % CARD_THEMES.length];
  const stats = useMemo(() => ({
    taskCount: Math.floor(Math.random() * 12) + 1,
    memberCount: Math.floor(Math.random() * 5) + 1,
    completedTasks: Math.floor(Math.random() * 8),
  }), []);
  
  const progressPercent = stats.taskCount > 0 ? Math.round((stats.completedTasks / stats.taskCount) * 100) : 0;
  const memberColors = ['#f06595', '#ff8d37', '#ae6eed', '#097ee6', '#1aae39', '#2a9d99', '#f78975', '#ffd272'];

  return (
    <Link
      to={`/project/${project?.project?._id}`}
      className="animate-fade-in-up"
      style={{
        animationDelay: `${index * 0.06}s`,
        background: theme.gradient,
        borderRadius: 20,
        padding: 28,
        textDecoration: 'none',
        color: 'inherit',
        border: `2px solid ${theme.border}`,
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = theme.accent;
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = `0 16px 48px ${theme.accent}15`;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = theme.border;
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Top accent bar */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: theme.accent }} />

      {/* Header: Icon + Status */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16, marginTop: 4 }}>
        <div style={{ width: 48, height: 48, borderRadius: 14, background: `${theme.accent}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <FolderDot size={24} color={theme.accent} />
        </div>
        <span style={{ padding: '4px 10px', borderRadius: 20, background: progressPercent === 100 ? 'rgba(26,174,57,0.1)' : 'rgba(255,141,55,0.08)', color: progressPercent === 100 ? '#1aae39' : '#ff8d37', fontSize: '0.7rem', fontWeight: 700 }}>
          {progressPercent}% done
        </span>
      </div>

      {/* Title & Description */}
      <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: TEAL_DARK, marginBottom: 6, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {project?.project?.name}
      </h3>
      <p style={{ fontSize: '0.813rem', color: BROWN_MUTED, marginBottom: 20, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: 1.6 }}>
        {project?.project?.description || "No description provided."}
      </p>

      {/* Progress bar */}
      <div style={{ marginBottom: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontSize: '0.7rem', fontWeight: 600, color: BROWN_MUTED }}>Progress</span>
          <span style={{ fontSize: '0.7rem', fontWeight: 700, color: TEAL_DARK }}>{stats.completedTasks}/{stats.taskCount} tasks</span>
        </div>
        <div style={{ height: 5, borderRadius: 99, background: `${theme.accent}20`, overflow: 'hidden' }}>
          <div style={{ height: '100%', borderRadius: 99, width: `${progressPercent}%`, background: progressPercent === 100 ? '#1aae39' : theme.accent, transition: 'width 0.8s cubic-bezier(0.16, 1, 0.3, 1)' }} />
        </div>
      </div>

      {/* Footer: Members + Stats */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: `1px solid ${theme.border}`, paddingTop: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ display: 'flex', marginRight: 8 }}>
            {Array.from({ length: Math.min(stats.memberCount, 4) }).map((_, idx) => (
              <div key={idx} style={{
                width: 28, height: 28, borderRadius: '50%', background: memberColors[(index + idx) % memberColors.length],
                border: `2px solid ${theme.bg}`, marginLeft: idx > 0 ? -8 : 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'white', fontSize: '0.6rem', fontWeight: 700,
                position: 'relative', zIndex: 4 - idx,
              }}>
                {String.fromCharCode(65 + idx)}
              </div>
            ))}
            {stats.memberCount > 4 && (
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: theme.border, border: `2px solid ${theme.bg}`, marginLeft: -8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: TEAL_DARK, fontSize: '0.55rem', fontWeight: 700, position: 'relative', zIndex: 0 }}>
                +{stats.memberCount - 4}
              </div>
            )}
          </div>
          <Users size={14} color={BROWN_MUTED} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <ListTodo size={14} color={BROWN_MUTED} />
            <span style={{ fontSize: '0.7rem', fontWeight: 600, color: BROWN_MUTED }}>{stats.taskCount}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <Calendar size={13} color={BROWN_MUTED} />
            <span style={{ fontSize: '0.7rem', fontWeight: 600, color: BROWN_MUTED }}>
              {new Date(project.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

/** Create project modal */
const CreateProjectModal = ({ isOpen, onClose, onSubmit, isPending, newProject, setNewProject }) => {
  if (!isOpen) return null;

  return (
    <div className="animate-fade-in" onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(8, 94, 83, 0.6)', backdropFilter: 'blur(8px)', zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div className="animate-scale-in" onClick={e => e.stopPropagation()} style={{ background: 'white', borderRadius: 20, width: '100%', maxWidth: 480, boxShadow: '0 32px 64px rgba(0,0,0,0.15)' }}>
        <div style={{ padding: '28px 28px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: `linear-gradient(135deg, rgba(8,94,83,0.1), rgba(197,187,107,0.2))`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Plus size={22} color={TEAL_DARK} />
            </div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: TEAL_DARK }}>Create New Project</h2>
          </div>
          <button onClick={onClose} style={{ padding: 8, borderRadius: 10, border: 'none', cursor: 'pointer', background: 'transparent', color: BROWN_MUTED }}
            onMouseEnter={e => { e.currentTarget.style.background = '#f5f0e8'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={onSubmit}>
          <div style={{ padding: '24px 28px' }}>
            <FormField label="Project Name">
              <input type="text" required style={inputStyle} placeholder="E.g., Website Redesign" value={newProject.name}
                onChange={e => setNewProject(prev => ({ ...prev, name: e.target.value }))} />
            </FormField>
            <FormField label="Description">
              <textarea style={{ ...inputStyle, resize: 'none', minHeight: 100 }} placeholder="What is this project about?" value={newProject.description}
                onChange={e => setNewProject(prev => ({ ...prev, description: e.target.value }))} />
            </FormField>
          </div>
          <div style={{ padding: '0 28px 24px', display: 'flex', gap: 12 }}>
            <button type="button" onClick={onClose} style={cancelButtonStyle}>Cancel</button>
            <button type="submit" disabled={isPending} style={{ ...submitButtonStyle, opacity: isPending ? 0.6 : 1 }}>
              {isPending ? <Loader2 className="animate-spin" size={18} /> : "Create Project"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const FormField = ({ label, children }) => (
  <div style={{ marginBottom: 18 }}>
    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 8, color: TEAL_DARK }}>{label}</label>
    {children}
  </div>
);

const inputStyle = {
  width: '100%', padding: '12px 16px', borderRadius: 12,
  border: '2px solid #e8ddd0', background: '#faf8f4',
  fontSize: '0.9rem', fontWeight: 500, color: TEAL_DARK,
  outline: 'none', fontFamily: 'inherit', transition: 'all 0.2s',
};

const cancelButtonStyle = {
  flex: 1, padding: '12px 16px', borderRadius: 12,
  border: '2px solid #e8ddd0', background: 'white',
  color: TEAL_DARK, fontWeight: 600, fontSize: '0.875rem',
  cursor: 'pointer', fontFamily: 'inherit',
};

const submitButtonStyle = {
  flex: 1, padding: '12px 16px', borderRadius: 12, border: 'none',
  background: TEAL_DARK, color: GOLD,
  fontWeight: 700, fontSize: '0.875rem', cursor: 'pointer',
  fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center',
};

// ── Main Dashboard Component ──

export default function Dashboard() {
  const { user, logout, resendEmailVerification } = useAuth();
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProject, setNewProject] = useState({ name: "", description: "" });
  const [searchQuery, setSearchQuery] = useState("");
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [verifyMsg, setVerifyMsg] = useState("");

  const { data: projectsData, isLoading, error } = useQuery({
    queryKey: ["projects"],
    queryFn: async () => (await api.get("/projects")).data.data,
  });

  const createProjectMutation = useMutation({
    mutationFn: async (data) => (await api.post("/projects", data)).data,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      setIsModalOpen(false);
      setNewProject({ name: "", description: "" });
    },
  });

  const handleCreateProject = useCallback((e) => {
    e.preventDefault();
    createProjectMutation.mutate(newProject);
  }, [createProjectMutation, newProject]);

  const handleResendVerification = useCallback(async () => {
    setVerifyLoading(true);
    setVerifyMsg("");
    try {
      await resendEmailVerification();
      setVerifyMsg("Verification email sent! Check your inbox.");
    } catch (err) {
      setVerifyMsg(err.response?.data?.message || "Failed to send email");
    } finally {
      setVerifyLoading(false);
    }
  }, [resendEmailVerification]);

  const filteredProjects = useMemo(() => 
    projectsData?.filter(p => p?.project?.name?.toLowerCase().includes(searchQuery?.toLowerCase())) || projectsData,
    [projectsData, searchQuery]
  );

  const userInitial = useMemo(() => (user?.fullName || user?.username || "U")[0].toUpperCase(), [user]);

  const openModal = useCallback(() => setIsModalOpen(true), []);
  const closeModal = useCallback(() => setIsModalOpen(false), []);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: 'linear-gradient(135deg, #fff5dc 0%, #ffd272 30%, #ffe9a8 60%, #fff5dc 100%)', position: 'relative', overflow: 'hidden' }}>
      <BackgroundDecorations />

      <Sidebar 
        user={user} 
        userInitial={userInitial} 
        projectsData={projectsData} 
        onLogout={logout} 
        onCreateProject={openModal} 
      />

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh', overflow: 'hidden' }}>
        {/* Mobile Header */}
        <header className="lg:hidden" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', background: TEAL_DARK, position: 'sticky', top: 0, zIndex: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: GOLD, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke={TEAL_DARK} strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
              </svg>
            </div>
            <span style={{ fontSize: '1rem', fontWeight: 800, color: 'white' }}>Basecampy</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: `linear-gradient(135deg, ${GOLD}, #ffd272)`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: TEAL_DARK, fontSize: '0.75rem', fontWeight: 700 }}>
              {userInitial}
            </div>
            <button onClick={logout} style={{ padding: 4, border: 'none', cursor: 'pointer', background: 'transparent', color: 'rgba(255,255,255,0.7)' }}>
              <LogOut size={16} />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main style={{ flex: 1, padding: '32px 24px', overflowY: 'auto' }} className="sm:!p-10 lg:!p-12">
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            
            {/* Header */}
            <div className="animate-fade-in-up" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16, marginBottom: 32 }}>
              <div>
                <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: TEAL_DARK, letterSpacing: '-0.03em', display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Sparkles size={24} color="#ffd272" />
                  Your Projects
                </h1>
                <p style={{ marginTop: 6, fontSize: '0.9rem', fontWeight: 500, color: BROWN_MUTED }}>Manage and collaborate on your team's work</p>
              </div>
              <button onClick={openModal} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: TEAL_DARK, color: GOLD, fontWeight: 700, fontSize: '0.875rem', borderRadius: 14, padding: '12px 22px', border: 'none', cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'inherit' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(8,94,83,0.25)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
                <Plus size={17} /> New Project
              </button>
            </div>

            {/* Search */}
            {projectsData?.length > 0 && (
              <div className="animate-fade-in-up" style={{ marginBottom: 28, maxWidth: 380 }}>
                <div style={{ position: 'relative' }}>
                  <Search style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', width: 17, height: 17, color: BROWN_MUTED }} />
                  <input type="text" style={{ width: '100%', padding: '13px 18px 13px 48px', borderRadius: 14, border: '2px solid #e8ddd0', background: 'white', fontSize: '0.875rem', fontWeight: 500, color: TEAL_DARK, outline: 'none', fontFamily: 'inherit', transition: 'all 0.2s' }}
                    placeholder="Search projects…" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                    onFocus={e => { e.target.style.borderColor = TEAL_DARK; e.target.style.boxShadow = '0 0 0 3px rgba(8,94,83,0.08)'; }}
                    onBlur={e => { e.target.style.borderColor = '#e8ddd0'; e.target.style.boxShadow = 'none'; }} />
                </div>
              </div>
            )}

            {/* States: Error / Loading / Empty / Grid */}
            {error && <ErrorBanner message="Failed to load projects. Please try refreshing." />}
            
            {isLoading ? (
              <div style={{ display: 'flex', justifyContent: 'center', padding: '100px 0' }}>
                <Loader2 className="animate-spin" size={40} color={TEAL_DARK} />
              </div>
            ) : !filteredProjects || filteredProjects.length === 0 && !searchQuery ? (
              <EmptyState onCreateProject={openModal} />
            ) : filteredProjects.length === 0 && searchQuery ? (
              <p style={{ textAlign: 'center', padding: '80px 0', color: BROWN_MUTED, fontWeight: 500, fontSize: '0.95rem' }}>No projects matching "{searchQuery}"</p>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 20 }}>
                {filteredProjects.map((project, i) => (
                  <ProjectCard key={project?.project?._id} project={project} index={i} />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Modal */}
      <CreateProjectModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSubmit={handleCreateProject}
        isPending={createProjectMutation.isPending}
        newProject={newProject}
        setNewProject={setNewProject}
      />
    </div>
  );
}

const ErrorBanner = ({ message }) => (
  <div style={{ padding: '14px 18px', borderRadius: 12, marginBottom: 28, background: 'rgba(247,137,117,0.1)', border: '1px solid rgba(247,137,117,0.2)', color: '#f78975', fontSize: '0.85rem', fontWeight: 500 }}>
    {message}
  </div>
);