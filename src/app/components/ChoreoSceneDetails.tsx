import { useState } from 'react';
import { Plus, X, Upload } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { AutoExpandTextarea } from './AutoExpandTextarea';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface SceneDetail {
  id: number;
  description: string;
  mediaUrls: string[];
}

interface ChoreoSceneDetailsProps {
  details: SceneDetail[];
  onChange: (details: SceneDetail[]) => void;
}

export function ChoreoSceneDetails({ details, onChange }: ChoreoSceneDetailsProps) {
  const [newMediaUrl, setNewMediaUrl] = useState<{ [key: number]: string }>({});

  const addDetail = () => {
    const newId = Math.max(...details.map(d => d.id), 0) + 1;
    onChange([...details, {
      id: newId,
      description: 'Describe the movement and choreography for this scene...',
      mediaUrls: []
    }]);
  };

  const removeDetail = (id: number) => {
    onChange(details.filter(d => d.id !== id));
  };

  const updateDescription = (id: number, description: string) => {
    onChange(details.map(d => d.id === id ? { ...d, description } : d));
  };

  const addMedia = (id: number) => {
    const url = newMediaUrl[id];
    if (url && url.trim()) {
      onChange(details.map(d =>
        d.id === id ? { ...d, mediaUrls: [...d.mediaUrls, url.trim()] } : d
      ));
      setNewMediaUrl({ ...newMediaUrl, [id]: '' });
    }
  };

  const removeMedia = (detailId: number, mediaIndex: number) => {
    onChange(details.map(d =>
      d.id === detailId ? { ...d, mediaUrls: d.mediaUrls.filter((_, i) => i !== mediaIndex) } : d
    ));
  };

  return (
    <div className="space-y-4">
      {details.map((detail) => (
        <Card key={detail.id} className="border-amber-200 bg-amber-50/50 relative group">
          <button
            onClick={() => removeDetail(detail.id)}
            className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center"
          >
            <X className="w-3 h-3" />
          </button>

          <CardContent className="pt-6">
            <div className="grid md:grid-cols-3 gap-4">
              {/* Description */}
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs text-amber-700">Movement Description</label>
                <AutoExpandTextarea
                  value={detail.description}
                  onChange={(e) => updateDescription(detail.id, e.target.value)}
                  className="w-full text-sm text-amber-900 bg-white border border-amber-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500 min-h-[80px]"
                  placeholder="Describe the choreography..."
                />
              </div>

              {/* Media Upload */}
              <div className="space-y-2">
                <label className="text-xs text-amber-700">Reference Photos</label>
                <div className="space-y-2">
                  {detail.mediaUrls.map((url, index) => (
                    <div key={index} className="relative group/media">
                      <ImageWithFallback
                        src={url}
                        alt={`Reference ${index + 1}`}
                        className="w-full h-24 object-cover rounded border border-amber-200"
                      />
                      <button
                        onClick={() => removeMedia(detail.id, index)}
                        className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white rounded-full opacity-0 group-hover/media:opacity-100 transition-opacity flex items-center justify-center"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}

                  <div className="flex gap-1">
                    <input
                      type="text"
                      value={newMediaUrl[detail.id] || ''}
                      onChange={(e) => setNewMediaUrl({ ...newMediaUrl, [detail.id]: e.target.value })}
                      onKeyPress={(e) => e.key === 'Enter' && addMedia(detail.id)}
                      placeholder="Image URL..."
                      className="flex-1 text-xs px-2 py-1 border border-amber-200 rounded focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                    <button
                      onClick={() => addMedia(detail.id)}
                      className="px-2 py-1 bg-amber-200 hover:bg-amber-300 rounded flex items-center justify-center"
                      title="Add media"
                    >
                      <Upload className="w-3 h-3 text-amber-800" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      <Button onClick={addDetail} className="w-full bg-orange-500 hover:bg-orange-600">
        <Plus className="w-4 h-4 mr-1" />
        Add Choreo Scene Detail
      </Button>
    </div>
  );
}
