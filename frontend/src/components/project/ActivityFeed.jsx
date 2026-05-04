// src/components/project/ActivityFeed.jsx
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { 
  Loader2, 
  CheckSquare, 
  FileText, 
  UserPlus, 
  UserMinus,
  Settings, 
  GitCommit, 
  ArrowRight,
  Calendar,
  Clock,
  Filter
} from "lucide-react";
import api from "../../lib/axios";
import { TEAL_DARK, BROWN_MUTED, MEMBER_COLORS } from "../../config/projectConstants";

const ACTIVITY_ICONS = {
  task: { icon: CheckSquare, color: "#10b981", bg: "#d1fae5" },
  note: { icon: FileText, color: "#8b5cf6", bg: "#ede9fe" },
  member: { icon: UserPlus, color: "#f59e0b", bg: "#fef3c7" },
  project: { icon: Settings, color: "#6b7280", bg: "#f3f4f6" },
  conversion: { icon: ArrowRight, color: "#ec4899", bg: "#fce7f3" },
  default: { icon: GitCommit, color: "#b18164", bg: "#fef9ef" },
};

const ACTION_FILTERS = {
  all: "All Activity",
  task: "Tasks",
  note: "Notes",
  member: "Members",
  conversion: "Conversions"
};

export default function ActivityFeed({ projectId }) {
  const [filter, setFilter] = useState("all");
  
  const { data: activities, isLoading, error } = useQuery({
    queryKey: ["activity", projectId, filter],
    queryFn: async () => {
      const { data } = await api.get(`/projects/${projectId}/activity`);
      // Filter activities based on selected filter
      let filteredData = data.data;
      if (filter !== "all") {
        filteredData = filteredData.filter(activity => activity.iconType === filter);
      }
      return filteredData;
    },
    enabled: !!projectId,
    refetchInterval: 30000, // Refetch every 30 seconds for real-time updates
  });

  if (isLoading) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 0' }}>
        <Loader2 className="animate-spin" size={32} color={TEAL_DARK} style={{ margin: '0 auto' }} />
        <p style={{ fontSize: '0.85rem', color: BROWN_MUTED, marginTop: 16 }}>Loading activity feed...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 0' }}>
        <p style={{ fontSize: '0.9rem', color: '#ef4444' }}>Unable to load activity feed</p>
        <p style={{ fontSize: '0.8rem', color: BROWN_MUTED, marginTop: 8 }}>Activities will appear as you use the project</p>
      </div>
    );
  }

  const getTimeAgo = (timestamp) => {
    const seconds = Math.floor((new Date() - new Date(timestamp)) / 1000);
    const intervals = {
      year: 31536000, month: 2592000, week: 604800, day: 86400,
      hour: 3600, minute: 60, second: 1
    };
    
    for (const [unit, secondsInUnit] of Object.entries(intervals)) {
      const interval = Math.floor(seconds / secondsInUnit);
      if (interval >= 1) {
        return interval === 1 ? `1 ${unit} ago` : `${interval} ${unit}s ago`;
      }
    }
    return "just now";
  };

  return (
    <div style={{ maxWidth: 720, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: TEAL_DARK, display: 'flex', alignItems: 'center', gap: 10 }}>
              <Clock size={22} color={TEAL_DARK} />
              Activity Feed
            </h2>
            <p style={{ marginTop: 4, fontSize: '0.85rem', color: BROWN_MUTED }}>
              Track all project updates and team actions
            </p>
          </div>
          
          {/* Filter buttons */}
          <div style={{ display: 'flex', gap: 8 }}>
            {Object.entries(ACTION_FILTERS).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                style={{
                  padding: '6px 14px', borderRadius: 20, fontSize: '0.75rem',
                  fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
                  background: filter === key ? TEAL_DARK : 'transparent',
                  color: filter === key ? '#f5c518' : BROWN_MUTED,
                  border: filter === key ? 'none' : '1px solid #e8ddd0',
                  transition: 'all 0.2s',
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Activity List */}
      {!activities || activities.length === 0 ? (
        <div style={{
          textAlign: 'center', padding: '64px 24px', background: 'white',
          borderRadius: 16, border: '2px dashed #e8ddd0',
        }}>
          <div style={{
            width: 80, height: 80, borderRadius: 40, margin: '0 auto 20px',
            background: '#fef9ef', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <GitCommit size={36} color={BROWN_MUTED} />
          </div>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: TEAL_DARK, marginBottom: 8 }}>
            No activity yet
          </h3>
          <p style={{ fontSize: '0.85rem', color: BROWN_MUTED, maxWidth: 320, margin: '0 auto' }}>
            Activities will appear here when team members create tasks, add notes, or make changes
          </p>
        </div>
      ) : (
        <div style={{ 
          background: 'white', borderRadius: 16, border: '2px solid #f0ebe0',
          overflow: 'hidden'
        }}>
          {/* Timeline */}
          <div style={{ padding: '20px 0' }}>
            {activities.map((activity, idx) => {
              const iconConfig = ACTIVITY_ICONS[activity.iconType] || ACTIVITY_ICONS.default;
              const IconComponent = iconConfig.icon;
              
              return (
                <div 
                  key={activity.id || idx} 
                  className="animate-fade-in-up"
                  style={{
                    display: 'flex', gap: 16, padding: '16px 24px',
                    borderBottom: idx < activities.length - 1 ? '1px solid #f0ebe0' : 'none',
                    transition: 'background 0.2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#fef9ef'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  {/* Avatar/Icon */}
                  <div style={{ flexShrink: 0 }}>
                    {activity.user?.avatar?.url ? (
                      <img 
                        src={activity.user.avatar.url} 
                        alt={activity.user.username}
                        style={{ width: 40, height: 40, borderRadius: 12, objectFit: 'cover' }}
                      />
                    ) : (
                      <div style={{
                        width: 40, height: 40, borderRadius: 12,
                        background: iconConfig.bg,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <IconComponent size={20} color={iconConfig.color} />
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', flexWrap: 'wrap', gap: 8, marginBottom: 6 }}>
                      <span style={{ fontWeight: 700, color: '#3d2b1f' }}>
                        {activity.user?.fullName || activity.user?.username || 'Someone'}
                      </span>
                      <span style={{ fontSize: '0.8rem', color: '#5c4a3a', lineHeight: 1.5 }}>
                        {activity.message}
                      </span>
                    </div>
                    
                    {/* Metadata */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8 }}>
                      <span style={{ fontSize: '0.7rem', color: BROWN_MUTED, display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Clock size={11} />
                        {getTimeAgo(activity.timestamp)}
                      </span>
                      
                      {/* Action badge */}
                      <span style={{
                        fontSize: '0.65rem', fontWeight: 600, padding: '2px 8px', borderRadius: 12,
                        background: iconConfig.bg, color: iconConfig.color,
                      }}>
                        {activity.action?.replace(/_/g, ' ')}
                      </span>
                    </div>

                    {/* Additional details if any */}
                    {activity.details?.from && activity.details?.to && (
                      <div style={{
                        marginTop: 12, padding: '8px 12px', background: '#fef9ef',
                        borderRadius: 8, fontSize: '0.7rem', color: BROWN_MUTED,
                        display: 'inline-flex', alignItems: 'center', gap: 6,
                      }}>
                        <span>{activity.details.from}</span>
                        <ArrowRight size={12} />
                        <span>{activity.details.to}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}