import { useState } from 'react';
import { Plus, X, Edit2 } from 'lucide-react';
import { Button } from './ui/button';
import { AutoExpandTextarea } from './AutoExpandTextarea';

interface LightingSetup {
  id: number;
  name: string;
  setup: string;
}

interface IlluminationArchitectureProps {
  setups: LightingSetup[];
  onChange: (setups: LightingSetup[]) => void;
}

export function IlluminationArchitecture({ setups, onChange }: IlluminationArchitectureProps) {
  const [editingId, setEditingId] = useState<number | null>(null);

  const addSetup = () => {
    const newId = Math.max(...setups.map(s => s.id), 0) + 1;
    onChange([...setups, {
      id: newId,
      name: 'New Setup',
      setup: 'Describe lighting configuration...'
    }]);
  };

  const removeSetup = (id: number) => {
    onChange(setups.filter(s => s.id !== id));
  };

  const updateSetup = (id: number, field: 'name' | 'setup', value: string) => {
    onChange(setups.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  return (
    <div className="space-y-6">
      <div>
        <h4 className="text-amber-900 mb-3">Lighting Setups</h4>
        <div className="flex flex-wrap gap-2 mb-4">
          {setups.map((setup) => (
            <div key={setup.id} className="relative group">
              {editingId === setup.id ? (
                <input
                  type="text"
                  value={setup.name}
                  onChange={(e) => updateSetup(setup.id, 'name', e.target.value)}
                  onBlur={() => setEditingId(null)}
                  onKeyPress={(e) => e.key === 'Enter' && setEditingId(null)}
                  autoFocus
                  className="px-4 py-2 bg-orange-500 text-white rounded-full border-2 border-orange-600 focus:outline-none"
                />
              ) : (
                <button
                  className="px-4 py-2 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-colors flex items-center gap-2"
                  onClick={() => setEditingId(setup.id)}
                >
                  {setup.name}
                  <Edit2 className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="space-y-3">
          {setups.map((setup) => (
            <div key={setup.id} className="p-4 rounded-lg bg-amber-50 border border-amber-100 relative group">
              <button
                onClick={() => removeSetup(setup.id)}
                className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center"
              >
                <X className="w-3 h-3" />
              </button>
              <h4 className="text-amber-900 mb-2">{setup.name}</h4>
              <AutoExpandTextarea
                value={setup.setup}
                onChange={(e) => updateSetup(setup.id, 'setup', e.target.value)}
                className="w-full text-amber-800 bg-white border border-amber-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500 min-h-[60px]"
                placeholder="Describe lighting setup..."
              />
            </div>
          ))}
        </div>
      </div>

      <Button onClick={addSetup} className="w-full bg-orange-500 hover:bg-orange-600">
        <Plus className="w-4 h-4 mr-1" />
        Add Lighting Setup
      </Button>
    </div>
  );
}
