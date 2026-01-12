import { projectId, publicAnonKey } from '/utils/supabase/info';

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-37f5b158`;

const headers = {
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${publicAnonKey}`
};

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectData {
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

export const api = {
  async getAllProjects(): Promise<Project[]> {
    try {
      const response = await fetch(`${API_BASE}/projects`, { headers });
      const data = await response.json();
      
      if (!data.success) {
        throw new Error(data.error || 'Failed to fetch projects');
      }
      
      return data.projects;
    } catch (error) {
      console.error('Error fetching projects:', error);
      throw error;
    }
  },

  async getProject(id: string): Promise<ProjectData | null> {
    try {
      const response = await fetch(`${API_BASE}/projects/${id}`, { headers });
      const data = await response.json();
      
      if (!data.success) {
        if (response.status === 404) {
          return null;
        }
        throw new Error(data.error || 'Failed to fetch project');
      }
      
      return data.project;
    } catch (error) {
      console.error('Error fetching project:', error);
      throw error;
    }
  },

  async createProject(id: string, title: string, subtitle: string, projectData: ProjectData): Promise<Project> {
    try {
      const response = await fetch(`${API_BASE}/projects`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          id,
          title,
          subtitle,
          data: projectData
        })
      });
      
      const data = await response.json();
      
      if (!data.success) {
        throw new Error(data.error || 'Failed to create project');
      }
      
      return data.project;
    } catch (error) {
      console.error('Error creating project:', error);
      throw error;
    }
  },

  async updateProject(id: string, title: string, subtitle: string, projectData: ProjectData): Promise<Project> {
    try {
      const response = await fetch(`${API_BASE}/projects/${id}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify({
          title,
          subtitle,
          data: projectData
        })
      });
      
      const data = await response.json();
      
      if (!data.success) {
        throw new Error(data.error || 'Failed to update project');
      }
      
      return data.project;
    } catch (error) {
      console.error('Error updating project:', error);
      throw error;
    }
  },

  async deleteProject(id: string): Promise<void> {
    try {
      const response = await fetch(`${API_BASE}/projects/${id}`, {
        method: 'DELETE',
        headers
      });
      
      const data = await response.json();
      
      if (!data.success) {
        throw new Error(data.error || 'Failed to delete project');
      }
    } catch (error) {
      console.error('Error deleting project:', error);
      throw error;
    }
  }
};
