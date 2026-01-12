import { projectId, publicAnonKey } from '/utils/supabase/info';

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-37f5b158`;

interface ProjectMetadata {
  id: string;
  title: string;
  subtitle: string;
  createdAt: string;
  updatedAt: string;
}

interface ProjectData {
  activeTab?: string;
  projectTitle?: string;
  projectSubtitle?: string;
  setConcepts?: any[];
  shots?: any;
  directionNote?: string;
  choreography?: any;
  choreoSceneDetails?: any[];
  symbolicElements?: any[];
  lightingSetups?: any[];
  colorGrading?: string;
  storyboard?: any[];
  storyboardQuote?: string;
  productionEquipment?: any[];
  expansionOpportunities?: any[];
  visionStatement?: string;
  textureElements?: string[];
  costumes?: any[];
  costumeMaterials?: any[];
  costumeDesignInspo?: string[];
  lastSaved?: string;
}

async function fetchAPI(endpoint: string, options: RequestInit = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${publicAnonKey}`,
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(error.error || `HTTP ${response.status}`);
  }

  return response.json();
}

export const projectApi = {
  // Get all projects
  async getAllProjects(): Promise<ProjectMetadata[]> {
    const result = await fetchAPI('/projects');
    return result.projects;
  },

  // Get a specific project
  async getProject(id: string): Promise<ProjectData> {
    const result = await fetchAPI(`/projects/${id}`);
    return result.project;
  },

  // Create a new project
  async createProject(id: string, title: string, subtitle: string, data: ProjectData): Promise<{ project: ProjectMetadata; data: ProjectData }> {
    return fetchAPI('/projects', {
      method: 'POST',
      body: JSON.stringify({ id, title, subtitle, data }),
    });
  },

  // Update a project
  async updateProject(id: string, title: string, subtitle: string, data: ProjectData): Promise<{ project: ProjectMetadata; data: ProjectData }> {
    return fetchAPI(`/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ title, subtitle, data }),
    });
  },

  // Delete a project
  async deleteProject(id: string): Promise<void> {
    await fetchAPI(`/projects/${id}`, {
      method: 'DELETE',
    });
  },
};
