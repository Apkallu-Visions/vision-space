import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from '/utils/supabase/info';

const supabaseUrl = `https://${projectId}.supabase.co`;
const supabaseKey = publicAnonKey;

export const supabase = createClient(supabaseUrl, supabaseKey);

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  created_at: string;
  updated_at: string;
}

export interface ProjectData {
  id: string;
  project_id: string;
  data: any;
  updated_at: string;
}

// Project CRUD operations
export async function fetchProjects(): Promise<Project[]> {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('updated_at', { ascending: false });

  if (error) {
    console.error('Error fetching projects:', error);
    throw error;
  }

  return data || [];
}

export async function createProject(title: string, subtitle: string): Promise<Project> {
  const newProject = {
    id: Date.now().toString(),
    title,
    subtitle,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  const { data, error } = await supabase
    .from('projects')
    .insert([newProject])
    .select()
    .single();

  if (error) {
    console.error('Error creating project:', error);
    throw error;
  }

  return data;
}

export async function updateProject(id: string, updates: Partial<Project>): Promise<Project> {
  const { data, error } = await supabase
    .from('projects')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating project:', error);
    throw error;
  }

  return data;
}

export async function deleteProject(id: string): Promise<void> {
  // Delete project data first
  await supabase.from('project_data').delete().eq('project_id', id);
  
  // Then delete project
  const { error } = await supabase.from('projects').delete().eq('id', id);

  if (error) {
    console.error('Error deleting project:', error);
    throw error;
  }
}

export async function duplicateProject(projectId: string, newTitle: string): Promise<Project> {
  // Fetch the original project
  const { data: originalProject, error: projectError } = await supabase
    .from('projects')
    .select('*')
    .eq('id', projectId)
    .single();

  if (projectError) {
    console.error('Error fetching original project:', projectError);
    throw projectError;
  }

  // Fetch the original project data
  const { data: originalData, error: dataError } = await supabase
    .from('project_data')
    .select('*')
    .eq('project_id', projectId)
    .single();

  // Create new project
  const newProject = await createProject(newTitle, originalProject.subtitle);

  // Copy project data if it exists
  if (originalData && !dataError) {
    await saveProjectData(newProject.id, originalData.data);
  }

  return newProject;
}

// Project Data operations
export async function fetchProjectData(projectId: string): Promise<any | null> {
  const { data, error } = await supabase
    .from('project_data')
    .select('*')
    .eq('project_id', projectId)
    .single();

  if (error) {
    if (error.code === 'PGRST116') {
      // No rows found - this is okay for new projects
      return null;
    }
    console.error('Error fetching project data:', error);
    throw error;
  }

  return data?.data || null;
}

export async function saveProjectData(projectId: string, projectData: any): Promise<void> {
  const { data: existing } = await supabase
    .from('project_data')
    .select('id')
    .eq('project_id', projectId)
    .single();

  if (existing) {
    // Update existing
    const { error } = await supabase
      .from('project_data')
      .update({
        data: projectData,
        updated_at: new Date().toISOString(),
      })
      .eq('project_id', projectId);

    if (error) {
      console.error('Error updating project data:', error);
      throw error;
    }
  } else {
    // Insert new
    const { error } = await supabase
      .from('project_data')
      .insert([{
        id: `data_${Date.now()}`,
        project_id: projectId,
        data: projectData,
        updated_at: new Date().toISOString(),
      }]);

    if (error) {
      console.error('Error inserting project data:', error);
      throw error;
    }
  }
}
