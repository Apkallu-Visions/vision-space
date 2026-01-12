import { Plus, X, AlertCircle, Lightbulb, Calendar, Pin, PinOff } from 'lucide-react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { AutoExpandTextarea } from './AutoExpandTextarea';
import { useState } from 'react';

interface Note {
  id: string;
  category: string;
  title: string;
  content: string;
  pinned: boolean;
}

export function ProductionNotes() {
  const [notes, setNotes] = useState<Note[]>([
    {
      id: '1',
      category: 'Lighting',
      title: 'Lighting idea for altar scene',
      content: 'Try using a single overhead spotlight with prism filter to create rainbow beams through falling petals. Could be magical! 🌈',
      pinned: true
    },
    {
      id: '2',
      category: 'Costume',
      title: 'Costume adjustment',
      content: 'Add more gold ribbons to the lead dancer outfit. Current look feels too minimal - needs more regal presence.',
      pinned: true
    },
    {
      id: '3',
      category: 'Movement',
      title: 'Choreography note',
      content: 'Remember to emphasize the "honey pouring" quality in the group sway sequence. Slow, viscous, synchronized breathing.',
      pinned: false
    },
  ]);

  const [newCategory, setNewCategory] = useState('General');
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');

  const categories = ['General', 'Lighting', 'Costume', 'Movement', 'Camera', 'Props', 'Makeup'];

  const addNote = () => {
    if (newTitle.trim() && newContent.trim()) {
      setNotes([{
        id: Date.now().toString(),
        category: newCategory,
        title: newTitle,
        content: newContent,
        pinned: false
      }, ...notes]);
      setNewTitle('');
      setNewContent('');
    }
  };

  const removeNote = (id: string) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  const togglePin = (id: string) => {
    setNotes(notes.map(n => n.id === id ? { ...n, pinned: !n.pinned } : n));
  };

  const updateNote = (id: string, field: keyof Note, value: any) => {
    setNotes(notes.map(n => n.id === id ? { ...n, [field]: value } : n));
  };

  const pinnedNotes = notes.filter(n => n.pinned);
  const unpinnedNotes = notes.filter(n => !n.pinned);

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Lighting': 'bg-yellow-100 text-yellow-800',
      'Costume': 'bg-purple-100 text-purple-800',
      'Movement': 'bg-pink-100 text-pink-800',
      'Camera': 'bg-blue-100 text-blue-800',
      'Props': 'bg-green-100 text-green-800',
      'Makeup': 'bg-orange-100 text-orange-800',
      'General': 'bg-gray-100 text-gray-800',
    };
    return colors[category] || colors['General'];
  };

  const NoteCard = ({ note }: { note: Note }) => (
    <Card className="border-amber-200 bg-amber-50/50 relative group">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 space-y-2">
            <Badge className={`${getCategoryColor(note.category)} text-xs`}>
              {note.category}
            </Badge>
            <input
              type="text"
              value={note.title}
              onChange={(e) => updateNote(note.id, 'title', e.target.value)}
              className="w-full text-amber-900 bg-transparent border-b border-transparent hover:border-amber-400 focus:border-amber-500 focus:outline-none"
            />
          </div>
          <div className="flex gap-1">
            <button
              onClick={() => togglePin(note.id)}
              className="w-8 h-8 rounded-full hover:bg-amber-200 flex items-center justify-center transition-colors"
              title={note.pinned ? 'Unpin' : 'Pin'}
            >
              {note.pinned ? (
                <Pin className="w-4 h-4 text-orange-600 fill-orange-600" />
              ) : (
                <PinOff className="w-4 h-4 text-amber-600" />
              )}
            </button>
            <button
              onClick={() => removeNote(note.id)}
              className="w-8 h-8 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <textarea
          value={note.content}
          onChange={(e) => updateNote(note.id, 'content', e.target.value)}
          className="w-full text-sm text-amber-800 bg-white/50 rounded p-2 border border-transparent hover:border-amber-300 focus:border-amber-500 focus:outline-none resize-none"
          rows={3}
        />
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Add New Note */}
      <Card className="border-orange-300 bg-orange-50">
        <CardHeader>
          <h4 className="text-amber-900">Add New Note</h4>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex gap-2">
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="px-3 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Note title..."
              className="flex-1 px-3 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
          <textarea
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            placeholder="Note content..."
            className="w-full px-3 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
            rows={3}
          />
          <Button onClick={addNote} className="w-full bg-orange-500 hover:bg-orange-600">
            <Plus className="w-4 h-4 mr-1" />
            Add Note
          </Button>
        </CardContent>
      </Card>

      {/* Pinned Notes */}
      {pinnedNotes.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Pin className="w-4 h-4 text-orange-600" />
            <h4 className="text-amber-900">Pinned Notes</h4>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {pinnedNotes.map(note => (
              <NoteCard key={note.id} note={note} />
            ))}
          </div>
        </div>
      )}

      {/* All Notes */}
      <div className="space-y-3">
        <h4 className="text-amber-900">All Notes</h4>
        <div className="grid gap-3 md:grid-cols-2">
          {unpinnedNotes.map(note => (
            <NoteCard key={note.id} note={note} />
          ))}
        </div>
      </div>
    </div>
  );
}