import { Plus, X } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { useState } from 'react';

interface TextureElementsManagerProps {
  elements: string[];
  onChange: (elements: string[]) => void;
}

export function TextureElementsManager({ elements, onChange }: TextureElementsManagerProps) {
  const [newElement, setNewElement] = useState('');
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const addElement = () => {
    if (newElement.trim()) {
      onChange([...elements, newElement.trim()]);
      setNewElement('');
    }
  };

  const removeElement = (index: number) => {
    onChange(elements.filter((_, i) => i !== index));
  };

  const updateElement = (index: number, value: string) => {
    onChange(elements.map((el, i) => i === index ? value : el));
    setEditingIndex(null);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {elements.map((element, index) => (
          <div key={index} className="relative group">
            {editingIndex === index ? (
              <input
                type="text"
                defaultValue={element}
                onBlur={(e) => updateElement(index, e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    updateElement(index, e.currentTarget.value);
                  }
                }}
                autoFocus
                className="px-3 py-1 bg-amber-200 text-amber-900 rounded-full text-sm border-2 border-amber-400 focus:outline-none"
              />
            ) : (
              <>
                <Badge
                  className="bg-amber-200 text-amber-900 hover:bg-amber-300 cursor-pointer pr-7"
                  onClick={() => setEditingIndex(index)}
                >
                  {element}
                </Badge>
                <button
                  onClick={() => removeElement(index)}
                  className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center -mt-1 -mr-1"
                >
                  <X className="w-3 h-3" />
                </button>
              </>
            )}
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={newElement}
          onChange={(e) => setNewElement(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addElement()}
          placeholder="New texture/element..."
          className="flex-1 px-3 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm"
        />
        <Button onClick={addElement} size="sm" className="bg-orange-500 hover:bg-orange-600">
          <Plus className="w-4 h-4 mr-1" />
          Add
        </Button>
      </div>
    </div>
  );
}
