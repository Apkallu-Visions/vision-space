import { useState } from 'react';
import { ChevronDown, ChevronRight, Plus, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface LineItem {
  id: string;
  name: string;
  estimated: string;
  actual: string;
  status: 'Paid' | 'Pending' | 'Quoted';
}

interface Category {
  id: string;
  name: string;
  expanded: boolean;
  items: LineItem[];
}

export function BudgetTracker() {
  const [categories, setCategories] = useState<Category[]>([
    {
      id: '1',
      name: 'Location',
      expanded: false,
      items: [
        { id: '1-1', name: 'Studio rental (2 days)', estimated: '$800', actual: '$750', status: 'Paid' },
      ]
    },
    {
      id: '2',
      name: 'Equipment',
      expanded: false,
      items: [
        { id: '2-1', name: 'Camera package', estimated: '$500', actual: '', status: 'Quoted' },
      ]
    },
    {
      id: '3',
      name: 'Props',
      expanded: false,
      items: [
        { id: '3-1', name: 'Flowers, honey, fabric', estimated: '$300', actual: '', status: 'Pending' },
      ]
    },
    {
      id: '4',
      name: 'Costume',
      expanded: false,
      items: [
        { id: '4-1', name: 'Silk veils & fabric', estimated: '$250', actual: '', status: 'Pending' },
      ]
    },
    {
      id: '5',
      name: 'Makeup',
      expanded: false,
      items: [
        { id: '5-1', name: 'Gold leaf, body paint', estimated: '$150', actual: '', status: 'Pending' },
      ]
    },
    {
      id: '6',
      name: 'Talent',
      expanded: false,
      items: [
        { id: '6-1', name: 'Dancers (3)', estimated: '$600', actual: '', status: 'Pending' },
      ]
    },
  ]);

  const toggleCategory = (categoryId: string) => {
    setCategories(categories.map(cat =>
      cat.id === categoryId ? { ...cat, expanded: !cat.expanded } : cat
    ));
  };

  const addCategory = () => {
    setCategories([...categories, {
      id: Date.now().toString(),
      name: 'New Category',
      expanded: true,
      items: []
    }]);
  };

  const removeCategory = (categoryId: string) => {
    setCategories(categories.filter(cat => cat.id !== categoryId));
  };

  const updateCategoryName = (categoryId: string, name: string) => {
    setCategories(categories.map(cat =>
      cat.id === categoryId ? { ...cat, name } : cat
    ));
  };

  const addLineItem = (categoryId: string) => {
    setCategories(categories.map(cat =>
      cat.id === categoryId ? {
        ...cat,
        items: [...cat.items, {
          id: `${categoryId}-${Date.now()}`,
          name: 'New item',
          estimated: '$0',
          actual: '',
          status: 'Pending'
        }]
      } : cat
    ));
  };

  const removeLineItem = (categoryId: string, itemId: string) => {
    setCategories(categories.map(cat =>
      cat.id === categoryId ? {
        ...cat,
        items: cat.items.filter(item => item.id !== itemId)
      } : cat
    ));
  };

  const updateLineItem = (categoryId: string, itemId: string, field: keyof LineItem, value: any) => {
    setCategories(categories.map(cat =>
      cat.id === categoryId ? {
        ...cat,
        items: cat.items.map(item =>
          item.id === itemId ? { ...item, [field]: value } : item
        )
      } : cat
    ));
  };

  const calculateTotal = (field: 'estimated' | 'actual') => {
    return categories.reduce((total, cat) => {
      return total + cat.items.reduce((catTotal, item) => {
        const value = parseFloat(item[field].replace(/[^0-9.-]+/g, '')) || 0;
        return catTotal + value;
      }, 0);
    }, 0);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Paid': return 'bg-green-100 text-green-800 hover:bg-green-200';
      case 'Pending': return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200';
      case 'Quoted': return 'bg-blue-100 text-blue-800 hover:bg-blue-200';
      default: return 'bg-gray-100 text-gray-800 hover:bg-gray-200';
    }
  };

  return (
    <Card className="border-amber-200 bg-white/80 backdrop-blur">
      <CardHeader>
        <CardTitle className="text-amber-900">Budget Tracker</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Summary */}
        <div className="grid grid-cols-2 gap-4 p-4 bg-amber-50 rounded-lg">
          <div>
            <p className="text-sm text-amber-700">Estimated Total</p>
            <p className="text-2xl text-amber-900">${calculateTotal('estimated').toFixed(2)}</p>
          </div>
          <div>
            <p className="text-sm text-amber-700">Actual Spend</p>
            <p className="text-2xl text-amber-900">${calculateTotal('actual').toFixed(2)}</p>
          </div>
        </div>

        {/* Categories */}
        <div className="space-y-2">
          {categories.map((category) => (
            <div key={category.id} className="border border-amber-200 rounded-lg overflow-hidden">
              <div className="flex items-center justify-between p-3 bg-amber-50 hover:bg-amber-100 cursor-pointer group"
                   onClick={() => toggleCategory(category.id)}>
                <div className="flex items-center gap-2 flex-1">
                  {category.expanded ? <ChevronDown className="w-4 h-4 text-amber-700" /> : <ChevronRight className="w-4 h-4 text-amber-700" />}
                  <input
                    type="text"
                    value={category.name}
                    onChange={(e) => {
                      e.stopPropagation();
                      updateCategoryName(category.id, e.target.value);
                    }}
                    onClick={(e) => e.stopPropagation()}
                    className="flex-1 bg-transparent text-amber-900 border-b border-transparent hover:border-amber-400 focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeCategory(category.id);
                  }}
                  className="w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>

              {category.expanded && (
                <div className="p-3 space-y-2">
                  {category.items.map((item) => (
                    <div key={item.id} className="grid grid-cols-12 gap-2 items-center group/item">
                      <input
                        type="text"
                        value={item.name}
                        onChange={(e) => updateLineItem(category.id, item.id, 'name', e.target.value)}
                        className="col-span-5 text-sm text-amber-900 bg-white border border-amber-200 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-amber-500"
                        placeholder="Item name"
                      />
                      <input
                        type="text"
                        value={item.estimated}
                        onChange={(e) => updateLineItem(category.id, item.id, 'estimated', e.target.value)}
                        className="col-span-2 text-sm text-amber-900 bg-white border border-amber-200 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-amber-500"
                        placeholder="$0"
                      />
                      <input
                        type="text"
                        value={item.actual}
                        onChange={(e) => updateLineItem(category.id, item.id, 'actual', e.target.value)}
                        className="col-span-2 text-sm text-amber-900 bg-white border border-amber-200 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-amber-500"
                        placeholder="$0"
                      />
                      <select
                        value={item.status}
                        onChange={(e) => updateLineItem(category.id, item.id, 'status', e.target.value as any)}
                        className={`col-span-2 text-xs rounded-full px-2 py-1 border-0 focus:outline-none focus:ring-2 focus:ring-amber-500 ${getStatusColor(item.status)}`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Quoted">Quoted</option>
                        <option value="Paid">Paid</option>
                      </select>
                      <button
                        onClick={() => removeLineItem(category.id, item.id)}
                        className="col-span-1 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover/item:opacity-100 transition-opacity flex items-center justify-center"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  <Button
                    onClick={() => addLineItem(category.id)}
                    size="sm"
                    variant="outline"
                    className="w-full border-amber-300 text-amber-700 hover:bg-amber-50"
                  >
                    <Plus className="w-3 h-3 mr-1" />
                    Add Line Item
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>

        <Button onClick={addCategory} className="w-full bg-orange-500 hover:bg-orange-600">
          <Plus className="w-4 h-4 mr-1" />
          Add Category
        </Button>
      </CardContent>
    </Card>
  );
}
