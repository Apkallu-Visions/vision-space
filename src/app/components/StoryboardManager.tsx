import { Plus, X, ChevronUp, ChevronDown, GripVertical } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { AutoExpandTextarea } from './AutoExpandTextarea';
import { useState } from 'react';

interface StoryBeat {
  id: number;
  beat: string;
  description: string;
  vibe: string[];
}

interface StoryboardManagerProps {
  storyboard: StoryBeat[];
  onChange: (storyboard: StoryBeat[]) => void;
  quote: string;
  onQuoteChange: (quote: string) => void;
}

export function StoryboardManager({ storyboard, onChange, quote, onQuoteChange }: StoryboardManagerProps) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [newTag, setNewTag] = useState<{ [key: number]: string }>({});

  const addBeat = () => {
    const newId = Math.max(...storyboard.map(b => b.id), 0) + 1;
    onChange([...storyboard, {
      id: newId,
      beat: 'New Beat',
      description: 'Describe this narrative moment...',
      vibe: ['Mood']
    }]);
  };

  const removeBeat = (id: number) => {
    onChange(storyboard.filter(b => b.id !== id));
  };

  const updateBeat = (id: number, field: keyof StoryBeat, value: any) => {
    onChange(storyboard.map(b => b.id === id ? { ...b, [field]: value } : b));
  };

  const addTag = (id: number) => {
    const tag = newTag[id];
    if (tag && tag.trim()) {
      const beat = storyboard.find(b => b.id === id);
      if (beat) {
        updateBeat(id, 'vibe', [...beat.vibe, tag.trim()]);
        setNewTag({ ...newTag, [id]: '' });
      }
    }
  };

  const removeTag = (beatId: number, tagIndex: number) => {
    const beat = storyboard.find(b => b.id === beatId);
    if (beat) {
      updateBeat(beatId, 'vibe', beat.vibe.filter((_, i) => i !== tagIndex));
    }
  };

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    
    if (draggedIndex === null || draggedIndex === index) return;

    const newStoryboard = [...storyboard];
    const draggedItem = newStoryboard[draggedIndex];
    
    // Remove from old position
    newStoryboard.splice(draggedIndex, 1);
    // Insert at new position
    newStoryboard.splice(index, 0, draggedItem);
    
    onChange(newStoryboard);
    setDraggedIndex(index);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  return (
    <div className="space-y-6">
      <div className="relative">
        {/* Vertical timeline line */}
        <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-amber-300 via-orange-400 to-amber-300" />
        
        <div className="space-y-6">
          {storyboard.map((beat, index) => (
            <div
              key={beat.id}
              draggable
              onDragStart={() => handleDragStart(index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDragEnd={handleDragEnd}
              className={`relative flex items-start gap-4 ${
                draggedIndex === index ? 'opacity-50' : 'opacity-100'
              } transition-opacity cursor-move`}
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center relative z-10 shadow-lg">
                {index + 1}
              </div>
              
              <div className="flex-1 p-4 bg-amber-50 rounded-lg border border-amber-200 group relative">
                {/* Drag handle */}
                <div className="absolute left-2 top-2 opacity-0 group-hover:opacity-50 transition-opacity">
                  <GripVertical className="w-4 h-4 text-amber-600" />
                </div>

                {/* Remove button */}
                <button
                  onClick={() => removeBeat(beat.id)}
                  className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center"
                >
                  <X className="w-3 h-3" />
                </button>

                <input
                  type="text"
                  value={beat.beat}
                  onChange={(e) => updateBeat(beat.id, 'beat', e.target.value)}
                  className="w-full text-amber-900 bg-transparent border-b border-transparent hover:border-amber-400 focus:border-amber-500 focus:outline-none mb-2 pr-8"
                  placeholder="Beat name..."
                />
                
                <AutoExpandTextarea
                  value={beat.description}
                  onChange={(e) => updateBeat(beat.id, 'description', e.target.value)}
                  className="w-full text-amber-800 bg-white border border-amber-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500 mb-3 min-h-[60px]"
                  placeholder="Description..."
                />
                
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    {beat.vibe.map((tag, tagIndex) => (
                      <div key={tagIndex} className="relative group/tag">
                        <Badge className="bg-orange-100 text-orange-800 pr-6">
                          {tag}
                        </Badge>
                        <button
                          onClick={() => removeTag(beat.id, tagIndex)}
                          className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white rounded-full opacity-0 group-hover/tag:opacity-100 transition-opacity flex items-center justify-center -mt-1 -mr-1"
                        >
                          <X className="w-2 h-2" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-1">
                    <input
                      type="text"
                      value={newTag[beat.id] || ''}
                      onChange={(e) => setNewTag({ ...newTag, [beat.id]: e.target.value })}
                      onKeyPress={(e) => e.key === 'Enter' && addTag(beat.id)}
                      placeholder="Add vibe tag..."
                      className="flex-1 text-xs px-2 py-1 border border-amber-200 rounded focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                    <button
                      onClick={() => addTag(beat.id)}
                      className="px-2 py-1 bg-orange-100 hover:bg-orange-200 text-orange-800 rounded flex items-center justify-center text-xs"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Button onClick={addBeat} className="w-full bg-orange-500 hover:bg-orange-600">
        <Plus className="w-4 h-4 mr-1" />
        Add Story Beat
      </Button>

      {/* Quote Section */}
      <div className="bg-gradient-to-r from-amber-100 to-orange-100 rounded-lg p-8 text-center border-2 border-amber-300">
        <AutoExpandTextarea
          value={quote}
          onChange={(e) => onQuoteChange(e.target.value)}
          className="w-full text-amber-900 text-center italic bg-transparent border-b-2 border-transparent hover:border-amber-400 focus:border-amber-500 focus:outline-none min-h-[60px]"
          placeholder="Vision quote..."
        />
      </div>
    </div>
  );
}