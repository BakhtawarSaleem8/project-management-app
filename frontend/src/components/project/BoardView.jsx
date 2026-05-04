// src/components/project/BoardView.jsx
import { useState } from "react";
import { Plus, ChevronDown, ChevronRight, GripVertical, MoreHorizontal } from "lucide-react";
import { STATUS_CONFIG, TEAL_DARK, BROWN_MUTED } from "../../config/projectConstants";
import TaskCard from "./TaskCard";

export default function BoardView({ tasks, onTaskClick, onStatusChange, onDeleteTask, onNewTask }) {
  const [collapsedSections, setCollapsedSections] = useState({});
  const toggleSection = (status) => setCollapsedSections(prev => ({ ...prev, [status]: !prev[status] }));

  const columns = Object.keys(STATUS_CONFIG);

  return (
    <div>
      {/* Stats bar */}
      <div className="animate-fade-in-up" style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28,
        flexWrap: 'wrap', gap: 12,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: TEAL_DARK }}>Tasks</h2>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: BROWN_MUTED }}>
            {tasks?.length || 0} task{tasks?.length !== 1 ? 's' : ''}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          {columns.map(status => {
            const config = STATUS_CONFIG[status];
            const count = tasks?.filter(t => t.status === status).length || 0;
            return (
              <div key={status} style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '6px 12px', borderRadius: 20,
                background: config.bg, fontSize: '0.75rem', fontWeight: 600, color: config.color,
              }}>
                <div style={{ width: 7, height: 7, borderRadius: '50%', background: config.color }} />
                {config.label} <strong>{count}</strong>
              </div>
            );
          })}
        </div>
      </div>

      {/* Kanban columns */}
      <div style={{
        display: 'grid', gridTemplateColumns: `repeat(${columns.length}, 1fr)`, gap: 16,
        overflowX: 'auto', minWidth: 0,
      }}>
        {columns.map((status, si) => {
          const config = STATUS_CONFIG[status];
          const statusTasks = tasks?.filter(t => t.status === status) || [];
          const isCollapsed = collapsedSections[status];

          return (
            <div key={status} className={`animate-fade-in-up stagger-${si + 1}`} style={{
              background: 'white',
              borderRadius: 16,
              border: '2px solid #f0ebe0',
              overflow: 'hidden',
              minWidth: 280,
            }}>
              {/* Column header */}
              <button onClick={() => toggleSection(status)} style={{
                width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '14px 18px', border: 'none', cursor: 'pointer',
                background: config.gradient,
                fontFamily: 'inherit',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  {isCollapsed ? <ChevronRight size={15} color={config.color} /> : <ChevronDown size={15} color={config.color} />}
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: config.color }} />
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: config.color }}>{config.label}</span>
                  <span style={{ fontSize: '0.7rem', fontWeight: 700, padding: '3px 9px', borderRadius: 99, background: config.bgSolid, color: config.color }}>
                    {statusTasks.length}
                  </span>
                </div>
                <Plus size={15} color={config.color} style={{ opacity: 0.5 }}
                  onClick={(e) => { e.stopPropagation(); onNewTask(); }} />
              </button>

              {/* Tasks list */}
              {!isCollapsed && (
                <div style={{ padding: '10px 12px 14px', display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 'calc(100vh - 300px)', overflowY: 'auto' }}>
                  {statusTasks.length === 0 ? (
                    <div style={{ padding: '32px 16px', textAlign: 'center' }}>
                      <p style={{ fontSize: '0.8rem', fontWeight: 500, color: BROWN_MUTED }}>No tasks</p>
                      <button onClick={onNewTask} style={{
                        marginTop: 8, fontSize: '0.78rem', fontWeight: 600, color: config.color,
                        background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                      }}>
                        + Add task
                      </button>
                    </div>
                  ) : statusTasks.map((task, idx) => (
                    <TaskCard
                      key={task._id}
                      task={task}
                      onClick={() => onTaskClick(task._id)}
                      onStatusChange={(newStatus) => onStatusChange(task._id, newStatus)}
                      onDelete={() => onDeleteTask(task._id)}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}