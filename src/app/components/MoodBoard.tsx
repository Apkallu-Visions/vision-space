import { Plus, X } from 'lucide-react';
import { Button } from './ui/button';
import { AutoExpandTextarea } from './AutoExpandTextarea';
import { useState } from 'react';

interface MoodImage {
  id: number;
  url: string;
  caption: string;
}

interface MoodBoardProps {
  images: MoodImage[];
  onChange: (images: MoodImage[]) => void;
}

export function MoodBoard({ images, onChange }: MoodBoardProps) {
  const [newUrl, setNewUrl] = useState('');

  const addImage = () => {
    if (!newUrl.trim()) return;
    
    const newId = Math.max(...images.map(img => img.id), 0) + 1;
    onChange([...images, {
      id: newId,
      url: newUrl,
      caption: 'Add caption...'
    }]);
    setNewUrl('');
  };

  const removeImage = (id: number) => {
    onChange(images.filter(img => img.id !== id));
  };

  const updateCaption = (id: number, caption: string) => {
    onChange(images.map(img => img.id === id ? { ...img, caption } : img));
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {images.map((img) => (
          <div key={img.id} className="relative group">
            <button
              onClick={() => removeImage(img.id)}
              className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center"
            >
              <X className="w-3 h-3" />
            </button>
            <img
              src={img.url}
              alt={img.caption}
              className="w-full h-48 object-cover rounded-lg shadow-md"
            />
            <AutoExpandTextarea
              value={img.caption}
              onChange={(e) => updateCaption(img.id, e.target.value)}
              className="mt-2 w-full text-center text-amber-900 bg-amber-50 border border-amber-200 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-amber-500 min-h-[32px]"
              placeholder="Add caption..."
            />
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={newUrl}
          onChange={(e) => setNewUrl(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addImage()}
          placeholder="Image URL"
          className="flex-1 px-3 py-2 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
        <Button onClick={addImage} className="bg-orange-500 hover:bg-orange-600">
          <Plus className="w-4 h-4 mr-1" />
          Add Image
        </Button>
      </div>
    </div>
  );
}