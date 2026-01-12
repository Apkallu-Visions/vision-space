import { Plus, X } from 'lucide-react';
import { Button } from './ui/button';
import { AutoExpandTextarea } from './AutoExpandTextarea';

interface SymbolicElement {
  id: number;
  icon: string;
  name: string;
  meaning: string;
}

interface SymbolicElementsManagerProps {
  elements: SymbolicElement[];
  onChange: (elements: SymbolicElement[]) => void;
}

export function SymbolicElementsManager({ elements, onChange }: SymbolicElementsManagerProps) {
  const addElement = () => {
    const newId = Math.max(...elements.map(e => e.id), 0) + 1;
    onChange([...elements, {
      id: newId,
      icon: '✨',
      name: 'New Element',
      meaning: 'Symbolic meaning'
    }]);
  };

  const removeElement = (id: number) => {
    onChange(elements.filter(e => e.id !== id));
  };

  const updateElement = (id: number, field: 'icon' | 'name' | 'meaning', value: string) => {
    onChange(elements.map(e => e.id === id ? { ...e, [field]: value } : e));
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {elements.map((element) => (
          <div key={element.id} className="p-4 bg-amber-50 rounded-lg border border-amber-200 group relative">
            <button
              onClick={() => removeElement(element.id)}
              className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center"
            >
              <X className="w-3 h-3" />
            </button>
            <div className="flex items-start gap-3">
              <input
                type="text"
                value={element.icon}
                onChange={(e) => updateElement(element.id, 'icon', e.target.value)}
                className="text-3xl w-12 text-center bg-transparent focus:outline-none focus:ring-2 focus:ring-amber-400 rounded"
                maxLength={2}
              />
              <div className="flex-1 space-y-2">
                <AutoExpandTextarea
                  value={element.name}
                  onChange={(e) => updateElement(element.id, 'name', e.target.value)}
                  className="w-full text-amber-900 bg-transparent border-b border-transparent hover:border-amber-400 focus:border-amber-500 focus:outline-none min-h-[28px]"
                  placeholder="Element name"
                />
                <AutoExpandTextarea
                  value={element.meaning}
                  onChange={(e) => updateElement(element.id, 'meaning', e.target.value)}
                  className="w-full text-sm text-amber-700 bg-transparent border-b border-transparent hover:border-amber-300 focus:border-amber-500 focus:outline-none min-h-[24px]"
                  placeholder="Symbolic meaning"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <Button onClick={addElement} className="w-full bg-orange-500 hover:bg-orange-600">
        <Plus className="w-4 h-4 mr-1" />
        Add Symbolic Element
      </Button>
    </div>
  );
}