import React, { useState } from 'react';
import { Plus, Trash2, Edit2, X, Check, Users } from 'lucide-react';

interface ParticipantsListProps {
  participants: string[];
  onAdd: (name: string) => void;
  onRemove: (index: number) => void;
  onEdit: (index: number, newName: string) => void;
}

export const ParticipantsList: React.FC<ParticipantsListProps> = ({
  participants,
  onAdd,
  onRemove,
  onEdit,
}) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newParticipantName, setNewParticipantName] = useState('');
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editingName, setEditingName] = useState('');

  const handleAdd = () => {
    if (newParticipantName.trim()) {
      onAdd(newParticipantName.trim());
      setNewParticipantName('');
      setIsAddModalOpen(false);
    }
  };

  const startEdit = (index: number, name: string) => {
    setEditingIndex(index);
    setEditingName(name);
  };

  const saveEdit = () => {
    if (editingIndex !== null && editingName.trim()) {
      onEdit(editingIndex, editingName.trim());
      setEditingIndex(null);
      setEditingName('');
    }
  };

  const cancelEdit = () => {
    setEditingIndex(null);
    setEditingName('');
  };

  return (
    <div className="bg-white rounded-3xl p-5 h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-gray-400" />
            <h2 className="text-lg font-bold text-gray-800">Participants</h2>
            <span className="text-xs font-semibold bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                {participants.length}
            </span>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="p-2 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white rounded-xl shadow-md transition-all active:scale-95"
          title="Add Participant"
        >
          <Plus size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pr-1 space-y-2 max-h-[300px] scrollbar-thin scrollbar-thumb-gray-200">
        {participants.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-gray-400 border-2 border-dashed border-gray-100 rounded-xl">
            <Users className="w-8 h-8 mb-2 opacity-20" />
            <p className="text-sm font-medium">No participants yet</p>
          </div>
        ) : (
          participants.map((participant, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-100 rounded-xl group hover:border-yellow-200 hover:bg-yellow-50/50 transition-all">
              {editingIndex === index ? (
                <div className="flex items-center flex-1 gap-2">
                  <input
                    type="text"
                    value={editingName}
                    onChange={(e) => setEditingName(e.target.value)}
                    className="flex-1 px-3 py-1.5 border border-yellow-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-200 text-sm bg-white"
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') saveEdit();
                      if (e.key === 'Escape') cancelEdit();
                    }}
                  />
                  <button onClick={saveEdit} className="p-1.5 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors">
                    <Check size={14} />
                  </button>
                  <button onClick={cancelEdit} className="p-1.5 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors">
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-[10px] font-bold text-gray-600 shrink-0">
                          {index + 1}
                      </div>
                      <span className="font-medium text-gray-700 truncate text-sm">{participant}</span>
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => startEdit(index, participant)}
                      className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Edit"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button
                      onClick={() => onRemove(index)}
                      className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>

      {/* Add Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-xs shadow-2xl animate-in fade-in zoom-in duration-200">
            <h3 className="text-lg font-bold mb-4 text-gray-800">Add Participant</h3>
            <input
              type="text"
              value={newParticipantName}
              onChange={(e) => setNewParticipantName(e.target.value)}
              placeholder="Enter name"
              className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:bg-white transition-all"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleAdd();
                if (e.key === 'Escape') setIsAddModalOpen(false);
              }}
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="px-5 py-2.5 text-gray-500 hover:bg-gray-100 rounded-xl font-medium transition-colors text-sm"
              >
                Cancel
              </button>
              <button
                onClick={handleAdd}
                className="px-5 py-2.5 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white rounded-xl font-bold shadow-md transition-all text-sm"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
