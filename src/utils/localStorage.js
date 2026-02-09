const STORAGE_KEYS = {
  PROJECTS: "ai_career_projects",
  DEBUG_SESSIONS: "ai_career_debug_sessions",
};

export const LocalStorage = {
  generateId: () => `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,

  // Projects
  saveProject: (project) => {
    const projects = LocalStorage.getProjects();
    const newProject = {
      ...project,
      id: LocalStorage.generateId(),
      created_date: new Date().toISOString(),
    };
    projects.unshift(newProject);
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
    return newProject;
  },

  getProjects: () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.PROJECTS)) || [];
    } catch {
      return [];
    }
  },

  getProjectById: (id) => {
    return LocalStorage.getProjects().find((p) => p.id === id);
  },

  deleteProject: (id) => {
    const projects = LocalStorage.getProjects().filter((p) => p.id !== id);
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
  },

  // Debug Sessions
  saveDebugSession: (session) => {
    const sessions = LocalStorage.getDebugSessions();
    const newSession = {
      ...session,
      id: LocalStorage.generateId(),
      created_date: new Date().toISOString(),
    };
    sessions.unshift(newSession);
    localStorage.setItem(STORAGE_KEYS.DEBUG_SESSIONS, JSON.stringify(sessions));
    return newSession;
  },

  getDebugSessions: () => {
    try {
      return (
        JSON.parse(localStorage.getItem(STORAGE_KEYS.DEBUG_SESSIONS)) || []
      );
    } catch {
      return [];
    }
  },

  getDebugSessionById: (id) => {
    return LocalStorage.getDebugSessions().find((s) => s.id === id);
  },

  deleteDebugSession: (id) => {
    const sessions = LocalStorage.getDebugSessions().filter((s) => s.id !== id);
    localStorage.setItem(STORAGE_KEYS.DEBUG_SESSIONS, JSON.stringify(sessions));
  },

  clearAll: () => {
    Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
  },
};
