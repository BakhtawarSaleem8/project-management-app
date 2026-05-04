// src/components/project/NotesView.jsx
import { useState } from "react";
import { Loader2, Plus, BookOpen, ArrowRightToLine, CheckCircle, Circle, Link2, Clock, User, Tag, Filter } from "lucide-react";
import { TEAL_DARK, GOLD, BROWN_MUTED } from "../../config/projectConstants";
import CreateNoteModal from "./CreateNoteModal";
import NoteDetailModal from "./NoteDetailModal";
import NoteCard from "./NoteCard";

export default function NotesView({ notes, tasks, members, onCreateNote, onUpdateNote, onDeleteNote, onConvertActionToTask, isCreating }) {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);
  const [filterCategory, setFilterCategory] = useState("all");

  const categories = [
    { value: "all", label: "All Notes", icon: BookOpen },
    { value: "meeting_notes", label: "Meeting Notes", icon: Clock },
    { value: "technical_spec", label: "Technical Spec", icon: Tag },
    { value: "decision_log", label: "Decision Log", icon: CheckCircle },
    { value: "project_brief", label: "Project Brief", icon: Link2 },
    { value: "general", label: "General", icon: BookOpen },
  ];

  const filteredNotes = filterCategory === "all" 
    ? notes 
    : notes?.filter(n => n.category === filterCategory);

  const handleConvertAction = async (noteId, actionItemIndex, actionItem) => {
    await onConvertActionToTask(noteId, actionItemIndex, {
      title: actionItem.description,
      assignedTo: actionItem.assignedTo,
    });
  };

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto' }}>
      {/* Header */}
      <div className="animate-fade-in-up" style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: TEAL_DARK, display: 'flex', alignItems: 'center', gap: 10 }}>
              <BookOpen size={22} color={TEAL_DARK} />
              Project Notes
            </h2>
            <p style={{ marginTop: 4, fontSize: '0.85rem', color: BROWN_MUTED }}>
              Capture ideas, meeting notes, and actionable items
            </p>
          </div>
          <button onClick={() => setShowCreateModal(true)} style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: TEAL_DARK, color: GOLD, fontWeight: 700,
            fontSize: '0.85rem', borderRadius: 12, padding: '10px 20px',
            border: 'none', cursor: 'pointer', fontFamily: 'inherit',
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(8,94,83,0.2)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
            <Plus size={16} /> New Note
          </button>
        </div>

        {/* Category Filters */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', borderBottom: '2px solid #f0ebe0', paddingBottom: 12 }}>
          {categories.map(cat => {
            const Icon = cat.icon;
            const isActive = filterCategory === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => setFilterCategory(cat.value)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  padding: '6px 14px', borderRadius: 20,
                  background: isActive ? TEAL_DARK : 'transparent',
                  color: isActive ? GOLD : BROWN_MUTED,
                  border: isActive ? 'none' : '1px solid #e8ddd0',
                  fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer',
                  fontFamily: 'inherit', transition: 'all 0.2s',
                }}
              >
                <Icon size={12} />
                {cat.label}
                {!isActive && notes?.filter(n => n.category === cat.value).length > 0 && (
                  <span style={{ marginLeft: 4, opacity: 0.6 }}>({notes.filter(n => n.category === cat.value).length})</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Notes Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {!notes ? (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <Loader2 className="animate-spin" size={28} color={TEAL_DARK} style={{ margin: '0 auto' }} />
          </div>
        ) : filteredNotes?.length === 0 ? (
          <div style={{
            textAlign: 'center', padding: '64px 20px', background: 'white',
            borderRadius: 16, border: '2px dashed #e8ddd0',
          }}>
            <div style={{
              width: 72, height: 72, borderRadius: 18, margin: '0 auto 20px',
              background: '#f5f0e8', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <BookOpen size={32} color={BROWN_MUTED} />
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: TEAL_DARK }}>No notes yet</h3>
            <p style={{ fontSize: '0.85rem', color: BROWN_MUTED, marginTop: 8 }}>
              Start documenting your project
            </p>
            <button onClick={() => setShowCreateModal(true)} style={{
              marginTop: 20, padding: '10px 20px', borderRadius: 10,
              background: TEAL_DARK, color: GOLD, fontWeight: 700,
              fontSize: '0.85rem', border: 'none', cursor: 'pointer', fontFamily: 'inherit',
            }}>
              Create your first note
            </button>
          </div>
        ) : (
          filteredNotes.map((note, idx) => (
            <NoteCard
              key={note._id}
              note={note}
              tasks={tasks}
              members={members}
              index={idx}
              onUpdate={onUpdateNote}
              onDelete={onDeleteNote}
              onConvertAction={handleConvertAction}
              onClick={() => setSelectedNote(note)}
            />
          ))
        )}
      </div>

      {/* Modals */}
      <CreateNoteModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSubmit={onCreateNote}
        tasks={tasks}
        members={members}
        isCreating={isCreating}
      />

      <NoteDetailModal
        isOpen={!!selectedNote}
        onClose={() => setSelectedNote(null)}
        note={selectedNote}
        tasks={tasks}
        members={members}
        onUpdate={onUpdateNote}
        onConvertAction={handleConvertAction}
      />
    </div>
  );
}