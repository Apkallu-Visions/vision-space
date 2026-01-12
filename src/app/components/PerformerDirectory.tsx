import { Plus, X } from 'lucide-react';
import { Card, CardHeader, CardContent } from './ui/card';
import { Button } from './ui/button';
import { AutoExpandTextarea } from './AutoExpandTextarea';
import { useState } from 'react';

interface Performer {
  id: string;
  name: string;
  role: string;
  wardrobe: string;
  makeup: string;
  vibe: string[];
  notes: string;
}

export function PerformerDirectory() {
  const [performers, setPerformers] = useState<Performer[]>([
    {
      id: '1',
      name: 'Lead Dancer',
      role: 'Central Figure',
      wardrobe: 'Sheer golden silk veil, minimal coverage',
      makeup: 'Gold leaf on collarbones, honey-toned skin oils',
      vibe: ['Goddess', 'Sensual', 'Commanding'],
      notes: 'Focus on slow, devotional movements. Main subject for close-up nectar shots.'
    },
    {
      id: '2',
      name: 'Ensemble 1',
      role: 'Supporting',
      wardrobe: 'Flowing amber fabric, draped',
      makeup: 'Pollen dust, warm bronzer',
      vibe: ['Ethereal', 'Fluid', 'Graceful'],
      notes: 'Part of group formations, hive movements'
    }
  ]);

  const addPerformer = () => {
    setPerformers([...performers, {
      id: Date.now().toString(),
      name: 'New Performer',
      role: 'Role',
      wardrobe: '',
      makeup: '',
      vibe: ['Tag'],
      notes: ''
    }]);
  };

  const removePerformer = (id: string) => {
    setPerformers(performers.filter(p => p.id !== id));
  };

  const updatePerformer = (id: string, field: keyof Performer, value: any) => {
    setPerformers(performers.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const addVibeTag = (id: string) => {
    const performer = performers.find(p => p.id === id);
    if (performer) {
      updatePerformer(id, 'vibe', [...performer.vibe, 'New Tag']);
    }
  };

  const removeVibeTag = (performerId: string, index: number) => {
    const performer = performers.find(p => p.id === performerId);
    if (performer) {
      updatePerformer(performerId, 'vibe', performer.vibe.filter((_, i) => i !== index));
    }
  };

  const updateVibeTag = (performerId: string, index: number, value: string) => {
    const performer = performers.find(p => p.id === performerId);
    if (performer) {
      const newVibes = [...performer.vibe];
      newVibes[index] = value;
      updatePerformer(performerId, 'vibe', newVibes);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-amber-900">Performer Directory</h3>
        <Button onClick={addPerformer} className="bg-orange-500 hover:bg-orange-600">
          <Plus className="w-4 h-4 mr-1" />
          Add Performer
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {performers.map((performer) => (
          <Card key={performer.id} className="border-amber-200 bg-white relative group">
            <button
              onClick={() => removePerformer(performer.id)}
              className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center"
            >
              <X className="w-3 h-3" />
            </button>
            
            <CardHeader>
              <div className="space-y-2">
                <input
                  type="text"
                  value={performer.name}
                  onChange={(e) => updatePerformer(performer.id, 'name', e.target.value)}
                  className="w-full text-amber-900 bg-transparent border-b border-transparent hover:border-amber-300 focus:border-amber-500 focus:outline-none"
                />
                <input
                  type="text"
                  value={performer.role}
                  onChange={(e) => updatePerformer(performer.id, 'role', e.target.value)}
                  className="w-full text-sm text-amber-700 bg-transparent border-b border-transparent hover:border-amber-300 focus:border-amber-500 focus:outline-none"
                />
              </div>
            </CardHeader>
            
            <CardContent className="space-y-3">
              <div>
                <label className="text-xs text-amber-700">Wardrobe</label>
                <AutoExpandTextarea
                  value={performer.wardrobe}
                  onChange={(e) => updatePerformer(performer.id, 'wardrobe', e.target.value)}
                  className="w-full text-sm text-amber-900 bg-amber-50 rounded p-2 border border-transparent hover:border-amber-300 focus:border-amber-500 focus:outline-none resize-none"
                  rows={2}
                />
              </div>

              <div>
                <label className="text-xs text-amber-700">Makeup & Body Art</label>
                <AutoExpandTextarea
                  value={performer.makeup}
                  onChange={(e) => updatePerformer(performer.id, 'makeup', e.target.value)}
                  className="w-full text-sm text-amber-900 bg-amber-50 rounded p-2 border border-transparent hover:border-amber-300 focus:border-amber-500 focus:outline-none resize-none"
                  rows={2}
                />
              </div>

              <div>
                <label className="text-xs text-amber-700">Vibe Tags</label>
                <div className="flex flex-wrap gap-2 mt-1">
                  {performer.vibe.map((tag, index) => (
                    <div key={index} className="relative group/tag">
                      <input
                        type="text"
                        value={tag}
                        onChange={(e) => updateVibeTag(performer.id, index, e.target.value)}
                        className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-xs border border-transparent hover:border-orange-300 focus:border-orange-500 focus:outline-none"
                      />
                      <button
                        onClick={() => removeVibeTag(performer.id, index)}
                        className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full opacity-0 group-hover/tag:opacity-100 transition-opacity flex items-center justify-center"
                      >
                        <X className="w-2 h-2" />
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() => addVibeTag(performer.id)}
                    className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs hover:bg-amber-200"
                  >
                    + Tag
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs text-amber-700">Notes</label>
                <AutoExpandTextarea
                  value={performer.notes}
                  onChange={(e) => updatePerformer(performer.id, 'notes', e.target.value)}
                  className="w-full text-sm text-amber-900 bg-amber-50 rounded p-2 border border-transparent hover:border-amber-300 focus:border-amber-500 focus:outline-none resize-none"
                  rows={3}
                  placeholder="Individual shots, choreography notes, references..."
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}