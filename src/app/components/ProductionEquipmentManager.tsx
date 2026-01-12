import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface EquipmentCategory {
  name: string;
  items: string;
}

interface ProductionEquipmentManagerProps {
  equipment: EquipmentCategory[];
  onChange: (equipment: EquipmentCategory[]) => void;
}

export function ProductionEquipmentManager({ equipment, onChange }: ProductionEquipmentManagerProps) {
  const addCategory = () => {
    onChange([...equipment, { name: 'New Category', items: '' }]);
  };

  const removeCategory = (index: number) => {
    onChange(equipment.filter((_, i) => i !== index));
  };

  const updateCategory = (index: number, field: 'name' | 'items', value: string) => {
    onChange(equipment.map((cat, i) => i === index ? { ...cat, [field]: value } : cat));
  };

  const handleItemsKeyDown = (index: number, e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const textarea = e.currentTarget;
      const cursorPos = textarea.selectionStart;
      const currentValue = equipment[index].items;
      
      // Insert newline and bullet
      const newValue = currentValue.substring(0, cursorPos) + '\n• ' + currentValue.substring(cursorPos);
      updateCategory(index, 'items', newValue);
      
      // Set cursor position after the bullet
      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = cursorPos + 3;
      }, 0);
    }
  };

  const formatItems = (items: string) => {
    const lines = items.split('\n');
    return lines.map(line => {
      const trimmed = line.trim();
      if (!trimmed) return '';
      if (trimmed.startsWith('•')) return trimmed;
      return '• ' + trimmed;
    }).join('\n');
  };

  const handleItemsChange = (index: number, value: string) => {
    // Auto-expand textarea
    const textarea = document.getElementById(`items-${index}`) as HTMLTextAreaElement;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = textarea.scrollHeight + 'px';
    }
    updateCategory(index, 'items', value);
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {equipment.map((category, index) => (
        <Card key={index} className="border-amber-200 bg-amber-50 relative group">
          <button
            onClick={() => removeCategory(index)}
            className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center"
          >
            <X className="w-3 h-3" />
          </button>

          <CardHeader>
            <input
              type="text"
              value={category.name}
              onChange={(e) => updateCategory(index, 'name', e.target.value)}
              className="w-full text-amber-900 bg-transparent border-b border-transparent hover:border-amber-400 focus:border-amber-500 focus:outline-none"
              placeholder="Category name..."
            />
          </CardHeader>

          <CardContent>
            <textarea
              id={`items-${index}`}
              value={category.items}
              onChange={(e) => handleItemsChange(index, e.target.value)}
              onKeyDown={(e) => handleItemsKeyDown(index, e)}
              onBlur={(e) => {
                const formatted = formatItems(e.target.value);
                if (formatted !== e.target.value) {
                  updateCategory(index, 'items', formatted);
                }
              }}
              className="w-full text-sm text-amber-800 bg-white border border-amber-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none overflow-hidden font-mono"
              style={{ minHeight: '100px' }}
              placeholder="• Item 1&#10;• Item 2&#10;• Item 3"
            />
          </CardContent>
        </Card>
      ))}

      <Card className="border-2 border-dashed border-amber-300 bg-amber-50/50 flex items-center justify-center cursor-pointer hover:bg-amber-100/50 transition-colors"
            onClick={addCategory}>
        <CardContent className="pt-6 text-center">
          <Button variant="ghost" className="text-amber-700">
            <Plus className="w-5 h-5 mr-2" />
            Add Category
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
