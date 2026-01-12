import { Plus, X, Upload } from 'lucide-react';
import { Card, CardHeader, CardContent } from './ui/card';
import { Button } from './ui/button';
import { AutoExpandTextarea } from './AutoExpandTextarea';
import { useState } from 'react';

interface CostumeItem {
  id: number;
  title: string;
  description: string;
  mediaUrl: string;
}

interface Material {
  id: number;
  name: string;
  notes: string;
  mediaUrl: string;
}

interface CostumeDesignProps {
  costumes: CostumeItem[];
  onCostumesChange: (costumes: CostumeItem[]) => void;
  materials: Material[];
  onMaterialsChange: (materials: Material[]) => void;
  designInspo: string[];
  onDesignInspoChange: (inspo: string[]) => void;
}

export function CostumeDesign({ 
  costumes, 
  onCostumesChange,
  materials,
  onMaterialsChange,
  designInspo,
  onDesignInspoChange
}: CostumeDesignProps) {
  
  // Costume functions
  const addCostume = () => {
    const newId = Math.max(...costumes.map(c => c.id), 0) + 1;
    onCostumesChange([...costumes, {
      id: newId,
      title: 'New Costume',
      description: 'Describe this costume design...',
      mediaUrl: ''
    }]);
  };

  const removeCostume = (id: number) => {
    onCostumesChange(costumes.filter(c => c.id !== id));
  };

  const updateCostume = (id: number, field: keyof CostumeItem, value: string) => {
    onCostumesChange(costumes.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const handleCostumeImageUpload = (id: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      updateCostume(id, 'mediaUrl', url);
    }
  };

  // Materials functions
  const addMaterial = () => {
    const newId = Math.max(...materials.map(m => m.id), 0) + 1;
    onMaterialsChange([...materials, {
      id: newId,
      name: 'Material Name',
      notes: 'Notes about this material...',
      mediaUrl: ''
    }]);
  };

  const removeMaterial = (id: number) => {
    onMaterialsChange(materials.filter(m => m.id !== id));
  };

  const updateMaterial = (id: number, field: keyof Material, value: string) => {
    onMaterialsChange(materials.map(m => m.id === id ? { ...m, [field]: value } : m));
  };

  const handleMaterialImageUpload = (id: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      updateMaterial(id, 'mediaUrl', url);
    }
  };

  // Design Inspo functions
  const addDesignInspo = () => {
    onDesignInspoChange([...designInspo, '']);
  };

  const removeDesignInspo = (index: number) => {
    onDesignInspoChange(designInspo.filter((_, i) => i !== index));
  };

  const handleInspoImageUpload = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      const newInspo = [...designInspo];
      newInspo[index] = url;
      onDesignInspoChange(newInspo);
    }
  };

  return (
    <div className="space-y-8">
      {/* Costume Designs */}
      <Card>
        <CardHeader className="text-amber-900 text-xl">Costume Designs</CardHeader>
        
        <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {costumes.map((costume) => (
            <div key={costume.id} className="relative bg-amber-50 rounded-lg border-2 border-amber-200 p-6 group">
              {/* Remove button */}
              <button
                onClick={() => removeCostume(costume.id)}
                className="absolute top-3 right-3 w-7 h-7 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex gap-4">
                {/* Left side - Text content */}
                <div className="flex-1 space-y-3">
                  <input
                    type="text"
                    value={costume.title}
                    onChange={(e) => updateCostume(costume.id, 'title', e.target.value)}
                    className="w-full text-xl text-amber-900 bg-transparent border-b-2 border-amber-300 hover:border-amber-400 focus:border-amber-500 focus:outline-none pb-1"
                    placeholder="Costume title..."
                  />
                  
                  <AutoExpandTextarea
                    value={costume.description}
                    onChange={(e) => updateCostume(costume.id, 'description', e.target.value)}
                    className="w-full text-amber-800 bg-white border border-amber-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500 min-h-[120px]"
                    placeholder="Describe the costume design..."
                  />
                </div>

                {/* Right side - Media upload */}
                <div className="w-40 flex-shrink-0">
                  <label className="block w-full h-full min-h-[200px] cursor-pointer">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleCostumeImageUpload(costume.id, e)}
                      className="hidden"
                    />
                    {costume.mediaUrl ? (
                      <div className="relative w-full h-full rounded-lg overflow-hidden group/img">
                        <img 
                          src={costume.mediaUrl} 
                          alt={costume.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                          <Upload className="w-6 h-6 text-white" />
                        </div>
                      </div>
                    ) : (
                      <div className="w-full h-full border-2 border-dashed border-amber-300 rounded-lg flex flex-col items-center justify-center gap-2 hover:border-amber-400 hover:bg-amber-100/50 transition-colors">
                        <Upload className="w-8 h-8 text-amber-400" />
                        <span className="text-xs text-amber-600 text-center px-2">Upload Photo</span>
                      </div>
                    )}
                  </label>
                </div>
              </div>
            </div>
          ))}
        </CardContent>

        <Button onClick={addCostume} className="w-full bg-orange-500 hover:bg-orange-600">
          <Plus className="w-4 h-4 mr-1" />
          Add Costume Design
        </Button>
      </Card>

      {/* Materials Section */}
      <Card className="pt-6 border-t-2 border-amber-200">
        <CardHeader className="text-amber-900 text-xl">Materials</CardHeader>
        
        <CardContent className="space-y-3">
          {materials.map((material) => (
            <div key={material.id} className="relative bg-white rounded-lg border border-amber-200 p-4 group flex gap-3 items-start">
              {/* Remove button */}
              <button
                onClick={() => removeMaterial(material.id)}
                className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center"
              >
                <X className="w-3 h-3" />
              </button>

              {/* Left side - Text */}
              <div className="flex-1 space-y-2">
                <input
                  type="text"
                  value={material.name}
                  onChange={(e) => updateMaterial(material.id, 'name', e.target.value)}
                  className="w-full text-amber-900 bg-transparent border-b border-amber-300 hover:border-amber-400 focus:border-amber-500 focus:outline-none pb-1 pr-8"
                  placeholder="Material name..."
                />
                
                <AutoExpandTextarea
                  value={material.notes}
                  onChange={(e) => updateMaterial(material.id, 'notes', e.target.value)}
                  className="w-full text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500 min-h-[60px]"
                  placeholder="Notes about this material..."
                />
              </div>

              {/* Right side - Media */}
              <div className="w-24 flex-shrink-0">
                <label className="block w-full h-24 cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleMaterialImageUpload(material.id, e)}
                    className="hidden"
                  />
                  {material.mediaUrl ? (
                    <div className="relative w-full h-full rounded-lg overflow-hidden group/img">
                      <img 
                        src={material.mediaUrl} 
                        alt={material.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                        <Upload className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full border-2 border-dashed border-amber-300 rounded-lg flex flex-col items-center justify-center gap-1 hover:border-amber-400 hover:bg-amber-100/50 transition-colors">
                      <Upload className="w-5 h-5 text-amber-400" />
                      <span className="text-[10px] text-amber-600">Photo</span>
                    </div>
                  )}
                </label>
              </div>
            </div>
          ))}
        </CardContent>

        <Button onClick={addMaterial} className="w-full bg-amber-500 hover:bg-amber-600">
          <Plus className="w-4 h-4 mr-1" />
          Add Material
        </Button>
      </Card>

      {/* Design Inspo Section */}
      <Card className="pt-6 border-t-2 border-amber-200">
        <CardHeader className="text-amber-900 text-xl">Design Inspo</CardHeader>
        
        <CardContent className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {designInspo.map((inspo, index) => (
            <div key={index} className="relative aspect-square group">
              <label className="block w-full h-full cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleInspoImageUpload(index, e)}
                  className="hidden"
                />
                {inspo ? (
                  <div className="relative w-full h-full rounded-lg overflow-hidden">
                    <img 
                      src={inspo} 
                      alt={`Design inspo ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        removeDesignInspo(index);
                      }}
                      className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                    >
                      <X className="w-3 h-3" />
                    </button>
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Upload className="w-6 h-6 text-white" />
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full border-2 border-dashed border-amber-300 rounded-lg flex flex-col items-center justify-center gap-2 hover:border-amber-400 hover:bg-amber-100/50 transition-colors">
                    <Upload className="w-8 h-8 text-amber-400" />
                    <span className="text-xs text-amber-600">Upload</span>
                  </div>
                )}
              </label>
            </div>
          ))}
        </CardContent>

        <Button onClick={addDesignInspo} className="w-full bg-orange-500 hover:bg-orange-600">
          <Plus className="w-4 h-4 mr-1" />
          Add Design Inspo
        </Button>
      </Card>
    </div>
  );
}