import { useState } from 'react';
import { Plus, X, Edit2, GripVertical } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { AutoExpandTextarea } from './AutoExpandTextarea';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

interface Shot {
  id: number;
  name: string;
}

interface ShotsManagerProps {
  shots: { [category: string]: Shot[] };
  onChange: (shots: { [category: string]: Shot[] }) => void;
}

interface DraggableShotProps {
  shot: Shot;
  category: string;
  index: number;
  moveShot: (category: string, dragIndex: number, hoverIndex: number) => void;
  updateShot: (category: string, shotId: number, name: string) => void;
  removeShot: (category: string, shotId: number) => void;
}

const ITEM_TYPE = 'SHOT';

function DraggableShot({ shot, category, index, moveShot, updateShot, removeShot }: DraggableShotProps) {
  const [{ isDragging }, drag, preview] = useDrag({
    type: ITEM_TYPE,
    item: { index, category },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: ITEM_TYPE,
    hover: (item: { index: number; category: string }) => {
      if (item.category !== category) return;
      if (item.index === index) return;
      
      moveShot(category, item.index, index);
      item.index = index;
    },
  });

  return (
    <div
      ref={(node) => preview(drop(node))}
      style={{ opacity: isDragging ? 0.5 : 1 }}
      className="flex items-start gap-3 p-3 rounded-lg bg-amber-50 border border-amber-100 group"
    >
      <div
        ref={drag}
        className="flex-shrink-0 cursor-move text-amber-400 hover:text-amber-600 transition-colors"
      >
        <GripVertical className="w-5 h-5" />
      </div>
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center text-sm">
        {shot.id}
      </div>
      <AutoExpandTextarea
        value={shot.name}
        onChange={(e) => updateShot(category, shot.id, e.target.value)}
        className="flex-1 text-amber-950 bg-transparent border-b border-transparent hover:border-amber-400 focus:border-amber-500 focus:outline-none min-h-[24px]"
        placeholder="Shot description..."
      />
      <button
        onClick={() => removeShot(category, shot.id)}
        className="flex-shrink-0 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
      >
        <X className="w-3 h-3" />
      </button>
    </div>
  );
}

export function ShotsManager({ shots, onChange }: ShotsManagerProps) {
  const [editingCategory, setEditingCategory] = useState<string | null>(null);
  const [newCategoryName, setNewCategoryName] = useState('');

  const addShot = (category: string) => {
    const categoryShots = shots[category];
    const maxId = Math.max(...Object.values(shots).flat().map(s => s.id), 0);
    const newShot = { id: maxId + 1, name: 'New shot description...' };
    onChange({ ...shots, [category]: [...categoryShots, newShot] });
  };

  const removeShot = (category: string, shotId: number) => {
    onChange({
      ...shots,
      [category]: shots[category].filter(s => s.id !== shotId)
    });
  };

  const updateShot = (category: string, shotId: number, name: string) => {
    onChange({
      ...shots,
      [category]: shots[category].map(s => s.id === shotId ? { ...s, name } : s)
    });
  };

  const addCategory = () => {
    const categoryName = `New Category ${Object.keys(shots).length + 1}`;
    onChange({ ...shots, [categoryName]: [] });
  };

  const renameCategory = (oldName: string, newName: string) => {
    if (newName && newName !== oldName && !shots[newName]) {
      const newShots = { ...shots };
      newShots[newName] = newShots[oldName];
      delete newShots[oldName];
      onChange(newShots);
    }
    setEditingCategory(null);
  };

  const removeCategory = (category: string) => {
    const newShots = { ...shots };
    delete newShots[category];
    onChange(newShots);
  };

  const moveShot = (category: string, dragIndex: number, hoverIndex: number) => {
    const categoryShots = [...shots[category]];
    const draggedShot = categoryShots[dragIndex];
    categoryShots.splice(dragIndex, 1);
    categoryShots.splice(hoverIndex, 0, draggedShot);
    onChange({ ...shots, [category]: categoryShots });
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="space-y-6">
        {Object.entries(shots).map(([category, shotList]) => (
          <div key={category} className="space-y-3">
            <div className="flex items-center gap-2 group">
              {editingCategory === category ? (
                <input
                  type="text"
                  defaultValue={category}
                  onBlur={(e) => renameCategory(category, e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      renameCategory(category, e.currentTarget.value);
                    }
                  }}
                  autoFocus
                  className="text-amber-900 bg-amber-50 border border-amber-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              ) : (
                <>
                  <h4 className="text-amber-900">{category}</h4>
                  <button
                    onClick={() => {
                      setEditingCategory(category);
                      setNewCategoryName(category);
                    }}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Edit2 className="w-3 h-3 text-amber-600" />
                  </button>
                  <button
                    onClick={() => removeCategory(category)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-3 h-3 text-red-600" />
                  </button>
                </>
              )}
            </div>

            <div className="space-y-2">
              {shotList.map((shot, index) => (
                <DraggableShot
                  key={shot.id}
                  shot={shot}
                  category={category}
                  index={index}
                  moveShot={moveShot}
                  updateShot={updateShot}
                  removeShot={removeShot}
                />
              ))}
            </div>

            <Button
              onClick={() => addShot(category)}
              size="sm"
              variant="outline"
              className="w-full border-amber-300 text-amber-700 hover:bg-amber-50"
            >
              <Plus className="w-3 h-3 mr-1" />
              Add Shot to {category}
            </Button>
          </div>
        ))}

        <Button onClick={addCategory} className="w-full bg-orange-500 hover:bg-orange-600">
          <Plus className="w-4 h-4 mr-1" />
          Add New Category
        </Button>
      </div>
    </DndProvider>
  );
}