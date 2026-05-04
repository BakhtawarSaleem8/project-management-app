// src/hooks/useProjectMutations.js
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../lib/axios";

export const useProjectMutations = (projectId) => {
  const queryClient = useQueryClient();

  const invalidateTasks = () => {
    queryClient.invalidateQueries({ queryKey: ["tasks", projectId] });
    queryClient.invalidateQueries({ queryKey: ["taskDetail"] });
  };

  const createTask = useMutation({
    mutationFn: async (data) => {
      const response = await api.post(`/tasks/${projectId}`, data);
      return response.data;
    },
    onSuccess: invalidateTasks,
  });

  const updateTask = useMutation({
    mutationFn: async ({ taskId, data }) => {
      const response = await api.put(`/tasks/${projectId}/t/${taskId}`, data);
      return response.data;
    },
    onSuccess: invalidateTasks,
  });

  const deleteTask = useMutation({
    mutationFn: async (taskId) => {
      const response = await api.delete(`/tasks/${projectId}/t/${taskId}`);
      return response.data;
    },
    onSuccess: invalidateTasks,
  });

  const createSubtask = useMutation({
    mutationFn: async ({ taskId, title, description }) => {
      const response = await api.post(`/tasks/${projectId}/t/${taskId}/subtasks`, { title, description });
      return response.data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["taskDetail"] }),
  });

  const updateSubtask = useMutation({
    mutationFn: async ({ subTaskId, data }) => {
      const response = await api.put(`/tasks/${projectId}/st/${subTaskId}`, data);
      return response.data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["taskDetail"] }),
  });

  const deleteSubtask = useMutation({
    mutationFn: async (subTaskId) => {
      const response = await api.delete(`/tasks/${projectId}/st/${subTaskId}`);
      return response.data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["taskDetail"] }),
  });

  return { createTask, updateTask, deleteTask, createSubtask, updateSubtask, deleteSubtask };
};

export const useNoteMutations = (projectId) => {
  const queryClient = useQueryClient();

  const createNote = useMutation({
    mutationFn: async (noteData) => {
      // ✅ Make sure this matches your API
      const response = await api.post(`/notes/${projectId}`, noteData);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes", projectId] });
    },
  });

  const updateNote = useMutation({
    mutationFn: async ({ noteId, data: updateData }) => {
      const response = await api.put(`/notes/${projectId}/n/${noteId}`, updateData);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes", projectId] });
    },
  });

  const deleteNote = useMutation({
    mutationFn: async (noteId) => {
      const response = await api.delete(`/notes/${projectId}/n/${noteId}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes", projectId] });
    },
  });

  return { createNote, updateNote, deleteNote };
};

export const useMemberMutations = (projectId) => {
  const queryClient = useQueryClient();

  const addMember = useMutation({
    mutationFn: async (data) => {
      const response = await api.post(`/projects/${projectId}/members`, data);
      return response.data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["members", projectId] }),
  });

  const updateRole = useMutation({
    mutationFn: async ({ userId, newRole }) => {
      const response = await api.put(`/projects/${projectId}/members/${userId}`, { newRole });
      return response.data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["members", projectId] }),
  });

  const removeMember = useMutation({
    mutationFn: async (userId) => {
      const response = await api.delete(`/projects/${projectId}/members/${userId}`);
      return response.data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["members", projectId] }),
  });

  return { addMember, updateRole, removeMember };
};