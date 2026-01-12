import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Sparkles, Calendar, Copy, Trash2, Cloud, CloudOff } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '../components/ui/alert-dialog';
import { migrateToMultiProject } from '../utils/migrateToMultiProject';
import { projectApi } from '../../services/projectApi';
import { toast } from 'sonner';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  createdAt: string;
  updatedAt: string;
}

const getDefaultProjectData = () => ({
  activeTab: "overview",
  projectTitle: 'New Production',
  projectSubtitle: 'Untitled Dance Tableau',
  setConcepts: [
    { id: 1, name: 'Concept 1', description: 'Describe your first set concept here...', mood: ['Mood 1'] },
  ],
  shots: {
    'Close/Macro': [],
    'Overhead/Tableaux': [],
    'Mid-Symbolic': [],
    'Choreography': [],
  },
  directionNote: 'Direction notes...',
  choreography: {
    qualities: 'Movement qualities...',
    keyMoments: ['Key moment 1', 'Key moment 2'],
  },
  choreoSceneDetails: [
    { id: 1, description: 'First scene description...', mediaUrls: [] }
  ],
  symbolicElements: [],
  lightingSetups: [
    { id: 1, name: 'Main Setup', setup: 'Lighting description...' },
  ],
  colorGrading: 'Color grading notes...',
  storyboard: [
    { id: 1, beat: 'Opening', description: 'First beat...', vibe: ['Opening'] },
  ],
  storyboardQuote: 'A journey...',
  productionEquipment: [
    { name: 'Props', items: '• Item 1\n• Item 2' },
    { name: 'Costume', items: '• Item 1\n• Item 2' },
  ],
  expansionOpportunities: [],
  visionStatement: 'Vision for this project...',
  textureElements: [],
  costumes: [],
  costumeMaterials: [],
  costumeDesignInspo: ['', '', '', ''],
});

export function ProjectsPage() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [deleteProjectId, setDeleteProjectId] = useState<string | null>(null);
  const [isOnline, setIsOnline] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Run migration on first load
    migrateToMultiProject();
    loadProjects();
  }, []);

  const loadProjects = async () => {
    setIsLoading(true);
    try {
      // Try to load from Supabase
      const supabaseProjects = await projectApi.getAllProjects();
      setProjects(supabaseProjects);
      setIsOnline(true);
      
      // If we have projects in Supabase, migrate any localStorage projects
      await migrateLocalStorageToSupabase();
    } catch (error) {
      console.error('Failed to load from Supabase, falling back to localStorage:', error);
      setIsOnline(false);
      
      // Fallback to localStorage
      const savedProjects = localStorage.getItem('ambrosia_projects');
      if (savedProjects) {
        setProjects(JSON.parse(savedProjects));
      }
      
      toast.error('Could not connect to cloud. Using local storage.', { duration: 3000 });
    } finally {
      setIsLoading(false);
    }
  };

  const migrateLocalStorageToSupabase = async () => {
    const localProjects = localStorage.getItem('ambrosia_projects');
    if (!localProjects) return;

    const projects = JSON.parse(localProjects);
    
    for (const project of projects) {
      try {
        // Check if project already exists in Supabase
        const existingProject = await projectApi.getProject(project.id).catch(() => null);
        
        if (!existingProject) {
          // Migrate project to Supabase
          const projectData = localStorage.getItem(`ambrosia_project_${project.id}`);
          const data = projectData ? JSON.parse(projectData) : getDefaultProjectData();
          
          await projectApi.createProject(project.id, project.title, project.subtitle, data);
          console.log(`Migrated project ${project.id} to Supabase`);
        }
      } catch (error) {
        console.error(`Failed to migrate project ${project.id}:`, error);
      }
    }
  };

  const createNewProject = async () => {
    const newProject: Project = {
      id: Date.now().toString(),
      title: 'New Production',
      subtitle: 'Untitled Dance Tableau',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const defaultData = getDefaultProjectData();

    try {
      if (isOnline) {
        // Create in Supabase
        await projectApi.createProject(newProject.id, newProject.title, newProject.subtitle, defaultData);
        toast.success('Project created in cloud', { duration: 2000 });
      } else {
        // Fallback to localStorage
        const updatedProjects = [...projects, newProject];
        localStorage.setItem('ambrosia_projects', JSON.stringify(updatedProjects));
        localStorage.setItem(`ambrosia_project_${newProject.id}`, JSON.stringify(defaultData));
        toast.info('Project created locally', { duration: 2000 });
      }
      
      setProjects([...projects, newProject]);
      navigate(`/project/${newProject.id}`);
    } catch (error) {
      console.error('Failed to create project:', error);
      toast.error('Failed to create project', { duration: 3000 });
    }
  };

  const duplicateProject = async (project: Project) => {
    const newProject: Project = {
      id: Date.now().toString(),
      title: `${project.title} (Copy)`,
      subtitle: project.subtitle,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    try {
      let projectData;
      
      if (isOnline) {
        // Load from Supabase
        projectData = await projectApi.getProject(project.id);
      } else {
        // Load from localStorage
        const localData = localStorage.getItem(`ambrosia_project_${project.id}`);
        projectData = localData ? JSON.parse(localData) : getDefaultProjectData();
      }

      if (isOnline) {
        // Create duplicate in Supabase
        await projectApi.createProject(newProject.id, newProject.title, newProject.subtitle, projectData);
        toast.success('Project duplicated in cloud', { duration: 2000 });
      } else {
        // Create duplicate in localStorage
        const updatedProjects = [...projects, newProject];
        localStorage.setItem('ambrosia_projects', JSON.stringify(updatedProjects));
        localStorage.setItem(`ambrosia_project_${newProject.id}`, JSON.stringify(projectData));
        toast.info('Project duplicated locally', { duration: 2000 });
      }

      setProjects([...projects, newProject]);
    } catch (error) {
      console.error('Failed to duplicate project:', error);
      toast.error('Failed to duplicate project', { duration: 3000 });
    }
  };

  const confirmDeleteProject = async () => {
    if (!deleteProjectId) return;

    try {
      if (isOnline) {
        // Delete from Supabase
        await projectApi.deleteProject(deleteProjectId);
        toast.success('Project deleted from cloud', { duration: 2000 });
      } else {
        // Delete from localStorage
        const updatedProjects = projects.filter(p => p.id !== deleteProjectId);
        localStorage.setItem('ambrosia_projects', JSON.stringify(updatedProjects));
        localStorage.removeItem(`ambrosia_project_${deleteProjectId}`);
        toast.info('Project deleted locally', { duration: 2000 });
      }

      setProjects(projects.filter(p => p.id !== deleteProjectId));
      setDeleteProjectId(null);
    } catch (error) {
      console.error('Failed to delete project:', error);
      toast.error('Failed to delete project', { duration: 3000 });
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-amber-900">Production Bibles</h1>
              <p className="text-amber-700 text-lg">Your creative projects & dance tableaus</p>
            </div>
          </div>
        </div>

        {/* New Project Button */}
        <div className="mb-8">
          <Button
            onClick={createNewProject}
            size="lg"
            className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-lg"
          >
            <Plus className="w-5 h-5 mr-2" />
            New Project
          </Button>
        </div>

        {/* Projects Grid */}
        {isLoading ? (
          <Card className="border-2 border-dashed border-amber-300 bg-white/50">
            <CardContent className="flex flex-col items-center justify-center py-16">
              <Sparkles className="w-16 h-16 text-amber-400 mb-4" />
              <h3 className="text-xl font-semibold text-amber-900 mb-2">Loading projects...</h3>
              <p className="text-amber-700 mb-6">Please wait while we load your projects</p>
            </CardContent>
          </Card>
        ) : projects.length === 0 ? (
          <Card className="border-2 border-dashed border-amber-300 bg-white/50">
            <CardContent className="flex flex-col items-center justify-center py-16">
              <Sparkles className="w-16 h-16 text-amber-400 mb-4" />
              <h3 className="text-xl font-semibold text-amber-900 mb-2">No projects yet</h3>
              <p className="text-amber-700 mb-6">Create your first production bible to get started</p>
              <Button
                onClick={createNewProject}
                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create First Project
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Card
                key={project.id}
                className="hover:shadow-xl transition-all duration-300 border-amber-200 bg-white/80 backdrop-blur-sm cursor-pointer group"
                onClick={() => navigate(`/project/${project.id}`)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-xl text-amber-900 truncate group-hover:text-amber-700 transition-colors">
                        {project.title}
                      </CardTitle>
                      <CardDescription className="text-amber-700/70 truncate">
                        {project.subtitle}
                      </CardDescription>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center flex-shrink-0 ml-3">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-amber-700/70">
                      <Calendar className="w-4 h-4" />
                      <span className="truncate">Updated {formatDate(project.updatedAt)}</span>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          duplicateProject(project);
                        }}
                        className="flex-1 border-amber-300 text-amber-700 hover:bg-amber-50"
                      >
                        <Copy className="w-4 h-4 mr-1" />
                        Duplicate
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setDeleteProjectId(project.id);
                        }}
                        className="border-red-300 text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteProjectId} onOpenChange={() => setDeleteProjectId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Project?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete this production bible
              and all of its content.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDeleteProject}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}