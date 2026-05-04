// src/pages/ProjectBoard.jsx
import { useState, useCallback, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "../lib/axios";
import { Loader2 } from "lucide-react";
import { useProjectMutations, useNoteMutations, useMemberMutations } from "../hooks/useProjectMutations";
import { CREAM_BG, TEAL_DARK } from "../config/projectConstants";
import ProjectHeader from "../components/project/ProjectHeader";
import BoardView from "../components/project/BoardView";
import NotesView from "../components/project/NotesView";
import MembersView from "../components/project/MembersView";
import ActivityFeed from "../components/project/ActivityFeed";
import CreateTaskModal from "../components/project/CreateTaskModal";
import TaskDetailModal from "../components/project/TaskDetailModal";
import AddMemberModal from "../components/project/AddMemberModal";
import ProjectSettingsModal from "../components/project/ProjectSettingsModal";

export default function ProjectBoard() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [activeTab, setActiveTab] = useState("board");
  const [taskDetailId, setTaskDetailId] = useState(null);
  const [newTaskOpen, setNewTaskOpen] = useState(false);
  const [addMemberOpen, setAddMemberOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [projEdit, setProjEdit] = useState({ name: "", description: "" });

  // ── Queries ──
  const { data: project, isLoading: projLoading } = useQuery({
    queryKey: ["project", projectId],
    queryFn: async () => (await api.get(`/projects/${projectId}`)).data.data,
  });

  const { data: tasks, isLoading: tasksLoading } = useQuery({
    queryKey: ["tasks", projectId],
    queryFn: async () => (await api.get(`/tasks/${projectId}`)).data.data,
  });

  const { data: notes } = useQuery({
    queryKey: ["notes", projectId],
    queryFn: async () => (await api.get(`/notes/${projectId}`)).data.data,
  });

  const { data: members } = useQuery({
    queryKey: ["members", projectId],
    queryFn: async () => (await api.get(`/projects/${projectId}/members`)).data.data,
  });

  const { data: taskDetail } = useQuery({
    queryKey: ["taskDetail", taskDetailId],
    queryFn: async () => (await api.get(`/tasks/${projectId}/t/${taskDetailId}`)).data.data,
    enabled: !!taskDetailId,
  });

  // ── Mutations ──
  const { createTask, updateTask, deleteTask, createSubtask, updateSubtask, deleteSubtask } = useProjectMutations(projectId);
  const { createNote, updateNote, deleteNote } = useNoteMutations(projectId);
  const { addMember, updateRole, removeMember } = useMemberMutations(projectId);

  const useConvertActionItem = (projectId) => {
    const queryClient = useQueryClient();

    return useMutation({
      mutationFn: async ({ noteId, actionItemIndex, data }) => {
        const response = await api.post(
          `/notes/${projectId}/n/${noteId}/action-items/${actionItemIndex}/convert`,
          data
        );
        return response.data;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["notes", projectId] });
        queryClient.invalidateQueries({ queryKey: ["tasks", projectId] });
      },
    });
  };

  // Then in your ProjectBoard component, add:
  const convertActionItem = useConvertActionItem(projectId);

  const handleConvertActionToTask = useCallback(async (noteId, actionItemIndex, actionData) => {
    try {
      await convertActionItem.mutateAsync({ noteId, actionItemIndex, data: actionData });
    } catch (error) {
      console.error("Failed to convert action item:", error);
    }
  }, [convertActionItem]);

  // ✅ Handle creating a note
  const handleCreateNote = useCallback(async (noteData) => {
    try {
      await createNote.mutateAsync(noteData);
      // Force refetch notes after creation
      queryClient.invalidateQueries({ queryKey: ["notes", projectId] });
    } catch (error) {
      console.error("Failed to create note:", error);
    }
  }, [createNote, projectId, queryClient]);

  // ✅ Handle converting action item to task
  const handleCreateTaskFromAction = useCallback(async (taskData) => {
    try {
      await createTask.mutateAsync({
        title: taskData.title,
        description: taskData.description || "Created from meeting notes",
        assignedTo: taskData.assignedTo,
        status: "todo",
      });
      // Force refetch tasks
      queryClient.invalidateQueries({ queryKey: ["tasks", projectId] });
    } catch (error) {
      console.error("Failed to create task from action:", error);
    }
  }, [createTask, projectId, queryClient]);

  // ✅ Handle updating a note
  const handleUpdateNote = useCallback(async ({ noteId, content, title, category, linkedTasks }) => {
    try {
      await updateNote.mutateAsync({
        noteId,
        data: { content, title, category, linkedTasks }
      });
      queryClient.invalidateQueries({ queryKey: ["notes", projectId] });
    } catch (error) {
      console.error("Failed to update note:", error);
    }
  }, [updateNote, projectId, queryClient]);

  // ✅ Handle deleting a note
  const handleDeleteNote = useCallback(async (noteId) => {
    try {
      await deleteNote.mutateAsync(noteId);
      queryClient.invalidateQueries({ queryKey: ["notes", projectId] });
    } catch (error) {
      console.error("Failed to delete note:", error);
    }
  }, [deleteNote, projectId, queryClient]);

  // ✅ Handle creating a task from the board
  const handleCreateTask = useCallback(async (taskData) => {
    try {
      await createTask.mutateAsync(taskData);
      setNewTaskOpen(false);
      queryClient.invalidateQueries({ queryKey: ["tasks", projectId] });
    } catch (error) {
      console.error("Failed to create task:", error);
    }
  }, [createTask, projectId, queryClient]);

  const openSettings = useCallback(() => {
    setProjEdit({ name: project?.name || "", description: project?.description || "" });
    setSettingsOpen(true);
  }, [project]);

  if (projLoading || tasksLoading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: CREAM_BG }}>
        <div style={{ textAlign: 'center' }}>
          <Loader2 className="animate-spin" style={{ width: 40, height: 40, color: TEAL_DARK, marginBottom: 16 }} />
          <p style={{ fontSize: '0.9rem', fontWeight: 500, color: '#b18164' }}>Loading project…</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: CREAM_BG }}>
      <ProjectHeader
        projectName={project?.name}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onSettingsClick={openSettings}
        onNewTask={() => setNewTaskOpen(true)}
      />

      <main style={{ flex: 1, maxWidth: 1280, margin: '0 auto', width: '100%', padding: '28px 20px' }}>
        {activeTab === "board" && (
          <BoardView
            tasks={tasks}
            onTaskClick={setTaskDetailId}
            onStatusChange={(taskId, status) => updateTask.mutate({ taskId, data: { status } })}
            onDeleteTask={(taskId) => deleteTask.mutate(taskId)}
            onNewTask={() => setNewTaskOpen(true)}
          />
        )}

        {activeTab === "notes" && (
          <NotesView
            notes={notes}
            tasks={tasks}
            members={members}
            onCreateNote={handleCreateNote}
            onUpdateNote={handleUpdateNote}
            onDeleteNote={handleDeleteNote}
            onConvertActionToTask={handleConvertActionToTask}  // Add this
            isCreating={createNote.isPending}
          />
        )}

        {activeTab === "members" && (
          <MembersView
            members={members}
            onAddMember={() => setAddMemberOpen(true)}
            onUpdateRole={(userId, newRole) => updateRole.mutate({ userId, newRole })}
            onRemoveMember={(userId) => removeMember.mutate(userId)}
          />
        )}

        {activeTab === "activity" && (
          <ActivityFeed projectId={projectId} members={members} />
        )}
      </main>

      {/* Modals */}
      <CreateTaskModal
        isOpen={newTaskOpen}
        onClose={() => setNewTaskOpen(false)}
        onSubmit={handleCreateTask}
        isPending={createTask.isPending}
        members={members}
      />

      <TaskDetailModal
        task={taskDetail}
        isOpen={!!taskDetailId}
        onClose={() => setTaskDetailId(null)}
        onUpdateTask={(data) => updateTask.mutate(data)}
        onDeleteTask={(id) => { deleteTask.mutate(id); setTaskDetailId(null); }}
        onCreateSubtask={(data) => createSubtask.mutate(data)}
        onUpdateSubtask={(data) => updateSubtask.mutate(data)}
        onDeleteSubtask={(id) => deleteSubtask.mutate(id)}
        projectId={projectId}
      />

      <AddMemberModal
        isOpen={addMemberOpen}
        onClose={() => setAddMemberOpen(false)}
        onSubmit={(data) => addMember.mutate(data)}
        isPending={addMember.isPending}
      />

      <ProjectSettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        project={projEdit}
        onUpdate={setProjEdit}
        onSave={() => { }}
        onDelete={() => { }}
      />
    </div>
  );
}