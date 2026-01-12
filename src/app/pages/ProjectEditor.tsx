import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Sparkles, Rocket, Plus, X, ArrowLeft, Save, Cloud, CloudOff } from 'lucide-react';
import { ColorPalette } from '../components/ColorPalette';
import { MoodBoard } from '../components/MoodBoard';
import { PerformerDirectory } from '../components/PerformerDirectory';
import { BudgetTracker } from '../components/BudgetTracker';
import { ProductionNotes } from '../components/ProductionNotes';
import { SetConcepts } from '../components/SetConcepts';
import { ShotsManager } from '../components/ShotsManager';
import { ChoreoSceneDetails } from '../components/ChoreoSceneDetails';
import { ProductionEquipmentManager } from '../components/ProductionEquipmentManager';
import { IlluminationArchitecture } from '../components/IlluminationArchitecture';
import { SymbolicElementsManager } from '../components/SymbolicElementsManager';
import { TextureElementsManager } from '../components/TextureElementsManager';
import { AutoExpandTextarea } from '../components/AutoExpandTextarea';
import { StoryboardManager } from '../components/StoryboardManager';
import { CostumeDesign } from '../components/CostumeDesign';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { toast } from 'sonner';
import { projectApi } from '../../services/projectApi';

// Initial default data for new projects
const getDefaultProjectData = () => ({
  activeTab: "overview",
  projectTitle: 'New Production',
  projectSubtitle: 'Untitled Dance Tableau',
  overviewDescription: 'A cinematic dance tableau embodying themes of beauty, movement, and emotion.',
  overviewTheme: 'Enter theme...',
  overviewAccents: 'Color accents...',
  overviewLight: 'Lighting description...',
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
    { name: 'Props', items: '• Item 1\\n• Item 2' },
    { name: 'Costume', items: '• Item 1\\n• Item 2' },
  ],
  expansionOpportunities: [],
  visionStatement: 'Vision for this project...',
  textureElements: [],
  costumes: [],
  costumeMaterials: [],
  costumeDesignInspo: ['', '', '', ''],
  moodBoardImages: [
    { id: '1', url: 'https://images.unsplash.com/photo-1470790376778-a9fbc86d70e2?w=400', caption: 'Golden honey texture' },
    { id: '2', url: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400', caption: 'Flowers & petals' },
    { id: '3', url: 'https://images.unsplash.com/photo-1535294435445-d7249524ef2e?w=400', caption: 'Silk draping' },
  ],
  colorPaletteColors: [
    { id: '1', name: 'Honey Gold', hex: '#F4A460' },
    { id: '2', name: 'Saffron', hex: '#F4A742' },
    { id: '3', name: 'Marigold', hex: '#FFAA33' },
    { id: '4', name: 'Amber', hex: '#FFBF00' },
    { id: '5', name: 'Butter Yellow', hex: '#FFFACD' },
    { id: '6', name: 'White Gold', hex: '#FFE5B4' },
  ],
  performers: [],
  budgetCategories: [],
  productionNotes: [],
});

export function ProjectEditor() {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState("overview");
  const [projectTitle, setProjectTitle] = useState('');
  const [projectSubtitle, setProjectSubtitle] = useState('');
  const [overviewDescription, setOverviewDescription] = useState('');
  const [overviewTheme, setOverviewTheme] = useState('');
  const [overviewAccents, setOverviewAccents] = useState('');
  const [overviewLight, setOverviewLight] = useState('');
  const [setConcepts, setSetConcepts] = useState<any[]>([]);
  const [shots, setShots] = useState<any>({});
  const [directionNote, setDirectionNote] = useState('');
  const [choreography, setChoreography] = useState<any>({});
  const [choreoSceneDetails, setChoreoSceneDetails] = useState<any[]>([]);
  const [symbolicElements, setSymbolicElements] = useState<any[]>([]);
  const [lightingSetups, setLightingSetups] = useState<any[]>([]);
  const [colorGrading, setColorGrading] = useState('');
  const [storyboard, setStoryboard] = useState<any[]>([]);
  const [storyboardQuote, setStoryboardQuote] = useState('');
  const [productionEquipment, setProductionEquipment] = useState<any[]>([]);
  const [expansionOpportunities, setExpansionOpportunities] = useState<any[]>([]);
  const [visionStatement, setVisionStatement] = useState('');
  const [textureElements, setTextureElements] = useState<string[]>([]);
  const [costumes, setCostumes] = useState<any[]>([]);
  const [costumeMaterials, setCostumeMaterials] = useState<any[]>([]);
  const [costumeDesignInspo, setCostumeDesignInspo] = useState<string[]>([]);
  const [moodBoardImages, setMoodBoardImages] = useState<any[]>([]);
  const [colorPaletteColors, setColorPaletteColors] = useState<any[]>([]);
  const [performers, setPerformers] = useState<any[]>([]);
  const [budgetCategories, setBudgetCategories] = useState<any[]>([]);
  const [productionNotes, setProductionNotes] = useState<any[]>([]);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [hasChanges, setHasChanges] = useState(false);
  const [isOnline, setIsOnline] = useState(true);

  // Load project data on mount
  useEffect(() => {
    if (!projectId) {
      navigate('/');
      return;
    }

    loadProject();
  }, [projectId]);

  // Auto-save every 5 seconds if there are changes
  useEffect(() => {
    if (!hasChanges) return;

    const timer = setTimeout(() => {
      saveProject();
    }, 5000);

    return () => clearTimeout(timer);
  }, [hasChanges, projectTitle, projectSubtitle, overviewDescription, overviewTheme, overviewAccents, overviewLight, activeTab, setConcepts, shots, directionNote, choreography, choreoSceneDetails, symbolicElements, lightingSetups, colorGrading, storyboard, storyboardQuote, productionEquipment, expansionOpportunities, visionStatement, textureElements, costumes, costumeMaterials, costumeDesignInspo]);

  const loadProject = () => {
    const savedData = localStorage.getItem(`ambrosia_project_${projectId}`);
    
    if (savedData) {
      const data = JSON.parse(savedData);
      setActiveTab(data.activeTab || 'overview');
      setProjectTitle(data.projectTitle || 'New Production');
      setProjectSubtitle(data.projectSubtitle || 'Untitled Dance Tableau');
      setOverviewDescription(data.overviewDescription || 'A cinematic dance tableau embodying themes of beauty, movement, and emotion.');
      setOverviewTheme(data.overviewTheme || 'Enter theme...');
      setOverviewAccents(data.overviewAccents || 'Color accents...');
      setOverviewLight(data.overviewLight || 'Lighting description...');
      setSetConcepts(data.setConcepts || []);
      setShots(data.shots || {});
      setDirectionNote(data.directionNote || '');
      setChoreography(data.choreography || {});
      setChoreoSceneDetails(data.choreoSceneDetails || []);
      setSymbolicElements(data.symbolicElements || []);
      setLightingSetups(data.lightingSetups || []);
      setColorGrading(data.colorGrading || '');
      setStoryboard(data.storyboard || []);
      setStoryboardQuote(data.storyboardQuote || '');
      setProductionEquipment(data.productionEquipment || []);
      setExpansionOpportunities(data.expansionOpportunities || []);
      setVisionStatement(data.visionStatement || '');
      setTextureElements(data.textureElements || []);
      setCostumes(data.costumes || []);
      setCostumeMaterials(data.costumeMaterials || []);
      setCostumeDesignInspo(data.costumeDesignInspo || ['', '', '', '']);
      setMoodBoardImages(data.moodBoardImages || []);
      setColorPaletteColors(data.colorPaletteColors || []);
      setPerformers(data.performers || []);
      setBudgetCategories(data.budgetCategories || []);
      setProductionNotes(data.productionNotes || []);
      setLastSaved(data.lastSaved ? new Date(data.lastSaved) : null);
    } else {
      // Initialize with default data for new project
      const defaults = getDefaultProjectData();
      setActiveTab(defaults.activeTab);
      setProjectTitle(defaults.projectTitle);
      setProjectSubtitle(defaults.projectSubtitle);
      setOverviewDescription(defaults.overviewDescription);
      setOverviewTheme(defaults.overviewTheme);
      setOverviewAccents(defaults.overviewAccents);
      setOverviewLight(defaults.overviewLight);
      setSetConcepts(defaults.setConcepts);
      setShots(defaults.shots);
      setDirectionNote(defaults.directionNote);
      setChoreography(defaults.choreography);
      setChoreoSceneDetails(defaults.choreoSceneDetails);
      setSymbolicElements(defaults.symbolicElements);
      setLightingSetups(defaults.lightingSetups);
      setColorGrading(defaults.colorGrading);
      setStoryboard(defaults.storyboard);
      setStoryboardQuote(defaults.storyboardQuote);
      setProductionEquipment(defaults.productionEquipment);
      setExpansionOpportunities(defaults.expansionOpportunities);
      setVisionStatement(defaults.visionStatement);
      setTextureElements(defaults.textureElements);
      setCostumes(defaults.costumes);
      setCostumeMaterials(defaults.costumeMaterials);
      setCostumeDesignInspo(defaults.costumeDesignInspo);
      setMoodBoardImages(defaults.moodBoardImages);
      setColorPaletteColors(defaults.colorPaletteColors);
      setPerformers(defaults.performers);
      setBudgetCategories(defaults.budgetCategories);
      setProductionNotes(defaults.productionNotes);
      
      // Save initial data
      saveProject();
    }
    
    setHasChanges(false);
  };

  const saveProject = () => {
    const now = new Date();
    const projectData = {
      activeTab,
      projectTitle,
      projectSubtitle,
      overviewDescription,
      overviewTheme,
      overviewAccents,
      overviewLight,
      setConcepts,
      shots,
      directionNote,
      choreography,
      choreoSceneDetails,
      symbolicElements,
      lightingSetups,
      colorGrading,
      storyboard,
      storyboardQuote,
      productionEquipment,
      expansionOpportunities,
      visionStatement,
      textureElements,
      costumes,
      costumeMaterials,
      costumeDesignInspo,
      moodBoardImages,
      colorPaletteColors,
      performers,
      budgetCategories,
      productionNotes,
      lastSaved: now.toISOString(),
    };

    localStorage.setItem(`ambrosia_project_${projectId}`, JSON.stringify(projectData));

    // Update project metadata
    const projectsData = localStorage.getItem('ambrosia_projects');
    if (projectsData) {
      const projects = JSON.parse(projectsData);
      const projectIndex = projects.findIndex((p: any) => p.id === projectId);
      if (projectIndex !== -1) {
        projects[projectIndex].title = projectTitle;
        projects[projectIndex].subtitle = projectSubtitle;
        projects[projectIndex].updatedAt = now.toISOString();
        localStorage.setItem('ambrosia_projects', JSON.stringify(projects));
      }
    }

    setLastSaved(now);
    setHasChanges(false);
    toast.success('Project saved', { duration: 1000 });
  };

  // Mark changes whenever state updates
  useEffect(() => {
    setHasChanges(true);
  }, [activeTab, projectTitle, projectSubtitle, overviewDescription, overviewTheme, overviewAccents, overviewLight, setConcepts, shots, directionNote, choreography, choreoSceneDetails, symbolicElements, lightingSetups, colorGrading, storyboard, storyboardQuote, productionEquipment, expansionOpportunities, visionStatement, textureElements, costumes, costumeMaterials, costumeDesignInspo, moodBoardImages, colorPaletteColors, performers, budgetCategories, productionNotes]);

  // Expansion opportunity functions
  const addExpansionOpportunity = () => {
    const newId = expansionOpportunities.length > 0 
      ? Math.max(...expansionOpportunities.map(op => op.id)) + 1 
      : 1;
    setExpansionOpportunities([...expansionOpportunities, {
      id: newId,
      title: 'New Opportunity',
      description: 'Describe this expansion idea...',
      priority: 'Medium'
    }]);
  };

  const removeExpansionOpportunity = (id: number) => {
    setExpansionOpportunities(expansionOpportunities.filter(op => op.id !== id));
  };

  const updateExpansionOpportunity = (id: number, field: 'title' | 'priority', value: string) => {
    setExpansionOpportunities(expansionOpportunities.map(op => 
      op.id === id ? { ...op, [field]: value } : op
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50">
      {/* Header */}
      <header className="border-b border-amber-200/50 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <Link to="/">
              <Button variant="ghost" size="sm" className="text-amber-700 hover:text-amber-900">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Projects
              </Button>
            </Link>
            
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            
            <div className="flex-1">
              <AutoExpandTextarea
                value={projectTitle}
                onChange={(e) => setProjectTitle(e.target.value)}
                className="text-amber-900 bg-transparent border-b-2 border-transparent hover:border-amber-300 focus:border-amber-500 focus:outline-none w-full min-h-[32px]"
                placeholder="Project Title"
              />
              <AutoExpandTextarea
                value={projectSubtitle}
                onChange={(e) => setProjectSubtitle(e.target.value)}
                className="text-amber-700 opacity-80 bg-transparent border-b border-transparent hover:border-amber-200 focus:border-amber-400 focus:outline-none w-full text-sm min-h-[24px]"
                placeholder="Project Subtitle"
              />
            </div>

            <div className="flex items-center gap-3">
              {lastSaved && (
                <span className="text-xs text-amber-600">
                  Saved {lastSaved.toLocaleTimeString()}
                </span>
              )}
              <Button
                onClick={saveProject}
                size="sm"
                variant={hasChanges ? "default" : "outline"}
                className={hasChanges ? "bg-amber-500 hover:bg-amber-600" : ""}
              >
                <Save className="w-4 h-4 mr-2" />
                {hasChanges ? 'Save' : 'Saved'}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content - Same as original App.tsx */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-9 mb-8 bg-white/60 backdrop-blur">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="visual">Visual</TabsTrigger>
            <TabsTrigger value="costumes">Costumes</TabsTrigger>
            <TabsTrigger value="storyboard">Story</TabsTrigger>
            <TabsTrigger value="choreography">Movement</TabsTrigger>
            <TabsTrigger value="shots">Shots</TabsTrigger>
            <TabsTrigger value="illumination">Illumination</TabsTrigger>
            <TabsTrigger value="production">Production</TabsTrigger>
            <TabsTrigger value="expansion">Expansion</TabsTrigger>
          </TabsList>

          {/* All the tab content from original App.tsx - keeping identical structure */}
          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <Card className="border-amber-200 bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-amber-900">Scene Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <AutoExpandTextarea
                  value={overviewDescription}
                  onChange={(e) => setOverviewDescription(e.target.value)}
                  className="w-full text-amber-950 bg-transparent border border-amber-200 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-amber-500 min-h-[60px]"
                />
                
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <h3 className="text-amber-900">Theme</h3>
                    <AutoExpandTextarea
                      value={overviewTheme}
                      onChange={(e) => setOverviewTheme(e.target.value)}
                      className="w-full text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500 min-h-[40px]"
                      placeholder="Enter theme..."
                    />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-amber-900">Accents</h3>
                    <AutoExpandTextarea
                      value={overviewAccents}
                      onChange={(e) => setOverviewAccents(e.target.value)}
                      className="w-full text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500 min-h-[40px]"
                      placeholder="Color accents..."
                    />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-amber-900">Texture & Elements</h3>
                    <TextureElementsManager elements={textureElements} onChange={setTextureElements} />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-amber-900">Light</h3>
                    <AutoExpandTextarea
                      value={overviewLight}
                      onChange={(e) => setOverviewLight(e.target.value)}
                      className="w-full text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500 min-h-[40px]"
                      placeholder="Lighting description..."
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-amber-200 bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-amber-900">Set & World Concepts</CardTitle>
              </CardHeader>
              <CardContent>
                <SetConcepts concepts={setConcepts} onChange={setSetConcepts} />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Visual Tab */}
          <TabsContent value="visual" className="space-y-6">
            <Card className="border-amber-200 bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-amber-900">Color Palette</CardTitle>
              </CardHeader>
              <CardContent>
                <ColorPalette colors={colorPaletteColors} onChange={setColorPaletteColors} />
              </CardContent>
            </Card>

            <Card className="border-amber-200 bg-white/80 backdrop-blur">
              <CardContent className="pt-6">
                <MoodBoard images={moodBoardImages} onChange={setMoodBoardImages} />
              </CardContent>
            </Card>

            <Card className="border-amber-200 bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-amber-900">Symbolic Elements</CardTitle>
                <CardDescription>Visual motifs and their meanings</CardDescription>
              </CardHeader>
              <CardContent>
                <SymbolicElementsManager elements={symbolicElements} onChange={setSymbolicElements} />
              </CardContent>
            </Card>

            <Card className="border-amber-200 bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-amber-900">Color Grading & LUT</CardTitle>
              </CardHeader>
              <CardContent>
                <AutoExpandTextarea
                  value={colorGrading}
                  onChange={(e) => setColorGrading(e.target.value)}
                  className="w-full text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 min-h-[80px]"
                />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Costumes Tab */}
          <TabsContent value="costumes" className="space-y-6">
            <Card className="border-amber-200 bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-amber-900">Costume Design</CardTitle>
              </CardHeader>
              <CardContent>
                <CostumeDesign
                  costumes={costumes}
                  onCostumesChange={setCostumes}
                  materials={costumeMaterials}
                  onMaterialsChange={setCostumeMaterials}
                  designInspo={costumeDesignInspo}
                  onDesignInspoChange={setCostumeDesignInspo}
                />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Storyboard Tab */}
          <TabsContent value="storyboard" className="space-y-6">
            <Card className="border-amber-200 bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-amber-900">Storyboard Arc</CardTitle>
                <CardDescription>Narrative Journey</CardDescription>
              </CardHeader>
              <CardContent>
                <StoryboardManager
                  storyboard={storyboard}
                  onChange={setStoryboard}
                  quote={storyboardQuote}
                  onQuoteChange={setStoryboardQuote}
                />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Choreography/Movement Tab */}
          <TabsContent value="choreography" className="space-y-4">
            <Card className="border-amber-200 bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-amber-900">Choreography</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="text-amber-900 mb-2">Movement Qualities</h4>
                  <AutoExpandTextarea
                    value={choreography.qualities || ''}
                    onChange={(e) => setChoreography({ ...choreography, qualities: e.target.value })}
                    className="w-full text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 min-h-[60px]"
                  />
                </div>

                <div>
                  <h4 className="text-amber-900 mb-2">Key Moments</h4>
                  <ul className="space-y-2">
                    {(choreography.keyMoments || []).map((moment: string, index: number) => (
                      <li key={index} className="flex items-start gap-2 group">
                        <span className="text-orange-500 mt-1">•</span>
                        <input
                          type="text"
                          value={moment}
                          onChange={(e) => {
                            const newMoments = [...(choreography.keyMoments || [])];
                            newMoments[index] = e.target.value;
                            setChoreography({ ...choreography, keyMoments: newMoments });
                          }}
                          className="flex-1 text-amber-800 bg-transparent border-b border-transparent hover:border-amber-300 focus:border-amber-500 focus:outline-none"
                        />
                        <button
                          onClick={() => {
                            const newMoments = (choreography.keyMoments || []).filter((_, i) => i !== index);
                            setChoreography({ ...choreography, keyMoments: newMoments });
                          }}
                          className="w-5 h-5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center hover:bg-red-600 flex-shrink-0 mt-1"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => {
                      const newMoments = [...(choreography.keyMoments || []), 'New key movement'];
                      setChoreography({ ...choreography, keyMoments: newMoments });
                    }}
                    className="mt-3 w-full bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add Movement
                  </button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-amber-200 bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-amber-900">Choreo Scene Details</CardTitle>
                <CardDescription>Detailed movement descriptions with reference imagery</CardDescription>
              </CardHeader>
              <CardContent>
                <ChoreoSceneDetails details={choreoSceneDetails} onChange={setChoreoSceneDetails} />
              </CardContent>
            </Card>

            <div className="bg-gradient-to-r from-orange-500 to-amber-600 rounded-lg p-6 text-center">
              <AutoExpandTextarea
                value={directionNote}
                onChange={(e) => setDirectionNote(e.target.value)}
                className="w-full text-white text-center bg-transparent border-b-2 border-white/30 hover:border-white/60 focus:border-white focus:outline-none placeholder-white/70 min-h-[40px]"
                placeholder="Direction..."
              />
            </div>
          </TabsContent>

          {/* Shot List Tab */}
          <TabsContent value="shots" className="space-y-4">
            <Card className="border-amber-200 bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-amber-900">Shot List</CardTitle>
                <CardDescription>Organized by shot type</CardDescription>
              </CardHeader>
              <CardContent>
                <ShotsManager shots={shots} onChange={setShots} />
              </CardContent>
            </Card>

            <Card className="border-amber-200 bg-yellow-50/80 backdrop-blur">
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <h4 className="text-amber-900">Direction Note</h4>
                  <AutoExpandTextarea
                    value={directionNote}
                    onChange={(e) => setDirectionNote(e.target.value)}
                    className="w-full text-amber-800 bg-white/60 border border-yellow-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500 min-h-[60px]"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Illumination Architecture Tab */}
          <TabsContent value="illumination" className="space-y-4">
            <Card className="border-amber-200 bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-amber-900">Illumination Architecture</CardTitle>
                <CardDescription>Lighting design and setup configurations</CardDescription>
              </CardHeader>
              <CardContent>
                <IlluminationArchitecture setups={lightingSetups} onChange={setLightingSetups} />
              </CardContent>
            </Card>

            <Card className="border-amber-200 bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-amber-900">Gear</CardTitle>
              </CardHeader>
              <CardContent>
                <input
                  type="text"
                  defaultValue="Lighting gear..."
                  className="w-full text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Production Tab */}
          <TabsContent value="production" className="space-y-6">
            <PerformerDirectory performers={performers} onChange={setPerformers} />

            <Card className="border-amber-200 bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-amber-900">Production Equipment</CardTitle>
              </CardHeader>
              <CardContent>
                <ProductionEquipmentManager equipment={productionEquipment} onChange={setProductionEquipment} />
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-4">
              <Card className="border-amber-200 bg-amber-50/80">
                <CardHeader>
                  <CardTitle className="text-amber-900">Safety Notes</CardTitle>
                </CardHeader>
                <CardContent>
                  <AutoExpandTextarea
                    value="Safety considerations..."
                    onChange={() => {}}
                    className="w-full text-amber-800 bg-white border border-amber-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500 min-h-[60px]"
                  />
                </CardContent>
              </Card>

              <Card className="border-amber-200 bg-green-50/80">
                <CardHeader>
                  <CardTitle className="text-green-900">Sustainability</CardTitle>
                </CardHeader>
                <CardContent>
                  <AutoExpandTextarea
                    value="Sustainability practices..."
                    onChange={() => {}}
                    className="w-full text-green-800 bg-white border border-green-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 min-h-[60px]"
                  />
                </CardContent>
              </Card>
            </div>

            <BudgetTracker categories={budgetCategories} onChange={setBudgetCategories} />

            <Card className="border-amber-200 bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-amber-900">Production Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <ProductionNotes notes={productionNotes} onChange={setProductionNotes} />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Expansion Tab */}
          <TabsContent value="expansion" className="space-y-6">
            <div className="bg-gradient-to-r from-orange-500 to-amber-600 rounded-lg p-8 text-white">
              <div className="flex items-start gap-3 mb-4">
                <Rocket className="w-6 h-6 flex-shrink-0 mt-1" />
                <h2 className="text-2xl">Expansion Opportunities</h2>
              </div>
              <p className="text-white/90 italic">
                This production serves as a foundation for a broader artistic ecosystem. Consider these pathways for extending the work's reach and impact.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {expansionOpportunities.map((opportunity) => (
                <Card key={opportunity.id} className="border-amber-200 bg-white hover:shadow-lg transition-shadow relative group">
                  <button
                    onClick={() => removeExpansionOpportunity(opportunity.id)}
                    className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center"
                  >
                    <X className="w-3 h-3" />
                  </button>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <input
                        type="text"
                        value={opportunity.title}
                        onChange={(e) => updateExpansionOpportunity(opportunity.id, 'title', e.target.value)}
                        className="flex-1 text-amber-900 text-lg bg-transparent border-b border-transparent hover:border-amber-400 focus:border-amber-500 focus:outline-none"
                      />
                      <select
                        value={opportunity.priority}
                        onChange={(e) => updateExpansionOpportunity(opportunity.id, 'priority', e.target.value)}
                        className={`px-3 py-1 rounded-full text-xs border-0 focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                          opportunity.priority === 'High' 
                            ? 'bg-orange-100 text-orange-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                      </select>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <AutoExpandTextarea
                      value={opportunity.description}
                      onChange={(e) => {
                        const newOpportunities = [...expansionOpportunities];
                        const idx = newOpportunities.findIndex(op => op.id === opportunity.id);
                        newOpportunities[idx].description = e.target.value;
                        setExpansionOpportunities(newOpportunities);
                      }}
                      className="w-full text-sm text-amber-800 bg-amber-50/50 border border-amber-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500 min-h-[80px]"
                    />
                  </CardContent>
                </Card>
              ))}
            </div>

            <Button onClick={addExpansionOpportunity} className="w-full bg-orange-500 hover:bg-orange-600">
              <Plus className="w-4 h-4 mr-1" />
              Add Expansion Opportunity
            </Button>

            <Card className="border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50">
              <CardHeader>
                <CardTitle className="text-amber-900">Vision Statement</CardTitle>
              </CardHeader>
              <CardContent>
                <AutoExpandTextarea
                  value={visionStatement}
                  onChange={(e) => setVisionStatement(e.target.value)}
                  className="w-full text-amber-900 italic bg-white/60 border border-amber-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 min-h-[80px]"
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-amber-200/50 bg-gradient-to-r from-amber-600 via-orange-600 to-amber-600 mt-16">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-amber-100 text-lg italic mb-2">\"Your creative vision, flowing eternal\"</p>
          <p className="text-white">Production Bible © 2025</p>
        </div>
      </footer>
    </div>
  );
}