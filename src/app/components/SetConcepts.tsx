import { Plus, X, Upload } from 'lucide-react';
import { Button } from './ui/button';
import { AutoExpandTextarea } from './AutoExpandTextarea';
import { useState } from 'react';

interface SetConcept {
  id: number;
  name: string;
  description: string;
  mood: string[];
}

interface SetConceptsProps {
  concepts: SetConcept[];
  onChange: (concepts: SetConcept[]) => void;
}

export function SetConcepts({ concepts, onChange }: SetConceptsProps) {
  const addConcept = () => {
    const newId = Math.max(...concepts.map(c => c.id), 0) + 1;
    onChange([...concepts, {
      id: newId,
      name: 'New Set Concept',
      description: 'Describe the set, mood, and visual elements...',
      mood: ['Tag']
    }]);
  };

  const removeConcept = (id: number) => {
    onChange(concepts.filter(c => c.id !== id));
  };

  const updateConcept = (id: number, field: keyof SetConcept, value: any) => {
    onChange(concepts.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const addMoodTag = (conceptId: number) => {
    onChange(concepts.map(c => 
      c.id === conceptId ? { ...c, mood: [...c.mood, 'New Tag'] } : c
    ));
  };

  const removeMoodTag = (conceptId: number, tagIndex: number) => {
    onChange(concepts.map(c => 
      c.id === conceptId 
        ? { ...c, mood: c.mood.filter((_, idx) => idx !== tagIndex) } 
        : c
    ));
  };

  const updateMoodTag = (conceptId: number, tagIndex: number, value: string) => {
    onChange(concepts.map(c => 
      c.id === conceptId 
        ? { ...c, mood: c.mood.map((tag, idx) => idx === tagIndex ? value : tag) } 
        : c
    ));
  };

  return (
    <div className="space-y-4">
      {concepts.map((concept, index) => (
        <div key={concept.id} className="p-4 bg-amber-50 rounded-lg border border-amber-200 group relative">
          <button
            onClick={() => removeConcept(concept.id)}
            className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center"
          >
            <X className="w-3 h-3" />
          </button>
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center">
              {index + 1}
            </div>
            <div className="flex-1 space-y-2">
              <input
                type="text"
                value={concept.name}
                onChange={(e) => updateConcept(concept.id, 'name', e.target.value)}
                className="w-full text-amber-900 bg-transparent border-b border-transparent hover:border-amber-400 focus:border-amber-500 focus:outline-none"
              />
              <AutoExpandTextarea
                value={concept.description}
                onChange={(e) => updateConcept(concept.id, 'description', e.target.value)}
                className="w-full text-sm text-amber-800 bg-white rounded px-3 py-2 border border-amber-200 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none overflow-hidden"
                style={{ minHeight: '60px' }}
              />
              <div className="flex flex-wrap gap-2 items-center">
                {concept.mood.map((tag, idx) => (
                  <div key={idx} className="group/tag relative">
                    <input
                      type="text"
                      value={tag}
                      onChange={(e) => updateMoodTag(concept.id, idx, e.target.value)}
                      className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-xs border border-transparent hover:border-orange-300 focus:border-orange-500 focus:outline-none pr-7"
                      style={{ minWidth: '80px' }}
                    />
                    <button
                      onClick={() => removeMoodTag(concept.id, idx)}
                      className="absolute right-1 top-1/2 -translate-y-1/2 w-5 h-5 bg-orange-500 text-white rounded-full opacity-0 group-hover/tag:opacity-100 transition-opacity flex items-center justify-center hover:bg-orange-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => addMoodTag(concept.id)}
                  className="bg-orange-200 hover:bg-orange-300 text-orange-800 px-3 py-1 rounded-full text-xs transition-colors flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" />
                  Add Tag
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
      <Button onClick={addConcept} className="w-full bg-orange-500 hover:bg-orange-600">
        <Plus className="w-4 h-4 mr-1" />
        Add Set Concept
      </Button>
    </div>
  );
}