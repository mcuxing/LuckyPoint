import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { WheelComponent } from '../components/Wheel/WheelComponent';
import { ParticipantsList } from '../components/Wheel/ParticipantsList';

const WheelPage = () => {
  const [participants, setParticipants] = useState(['Alice', 'Bob', 'Charlie', 'David', 'Eve', 'Frank']);
  const [gameState, setGameState] = useState<'idle' | 'spinning' | 'stopping' | 'finished'>('idle');
  const [winner, setWinner] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);

  const handleAdd = (name: string) => {
    setParticipants([...participants, name]);
  };

  const handleRemove = (index: number) => {
    const newParticipants = [...participants];
    newParticipants.splice(index, 1);
    setParticipants(newParticipants);
  };

  const handleEdit = (index: number, newName: string) => {
    const newParticipants = [...participants];
    newParticipants[index] = newName;
    setParticipants(newParticipants);
  };

  const handleStart = () => {
    if (participants.length < 2) {
      alert("Please add at least 2 participants.");
      return;
    }
    setGameState('spinning');
    setWinner(null);
  };

  const handleStop = () => {
    setGameState('stopping');
  };

  const handleReset = () => {
    setGameState('idle');
    setWinner(null);
    setResetKey(prev => prev + 1); // Force re-mount to reset angle
  };

  const onFinished = (index: number) => {
    setGameState('finished');
    setWinner(participants[index]);
  };

  return (
    <div className="min-h-full bg-gradient-to-br from-yellow-50 via-white to-orange-50 p-6 pb-20">
      <div className="max-w-6xl mx-auto">
        <Link to="/" className="inline-flex items-center text-gray-500 hover:text-gray-900 mb-6 transition-colors font-medium">
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </Link>
        
        <h1 className="text-3xl font-extrabold text-center text-gray-900 mb-6 tracking-tight">Lucky Wheel</h1>
        
        <div className="flex flex-col gap-6">
          {/* Wheel Container */}
          <div className="w-full aspect-square max-w-[340px] mx-auto bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] flex flex-col items-center justify-center border-4 border-yellow-400/50 p-2 relative overflow-hidden">
             <WheelComponent
               key={resetKey}
               participants={participants}
               gameState={gameState}
               onFinished={onFinished}
             />
             
             {winner && (
               <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-10 animate-in fade-in duration-300 p-4">
                 <div className="bg-white p-6 rounded-2xl shadow-2xl text-center transform scale-110 transition-transform w-full border border-gray-100">
                   <p className="text-gray-500 text-sm mb-2 font-medium uppercase tracking-wide">The winner is</p>
                   <p className="text-3xl font-bold text-yellow-500 mb-6 break-words">{winner}</p>
                   <button 
                     onClick={() => setWinner(null)}
                     className="w-full py-3 bg-gray-100 hover:bg-gray-200 rounded-xl font-bold text-gray-700 transition-colors"
                   >
                     Close
                   </button>
                 </div>
               </div>
             )}
          </div>
          
          {/* Controls */}
          <div className="w-full flex flex-col gap-4">
             <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-5 border border-gray-100">
                <h2 className="text-lg font-bold mb-3 text-gray-800">Controls</h2>
                <div className="grid grid-cols-2 gap-3">
                   {gameState === 'idle' || gameState === 'finished' ? (
                     <button 
                       onClick={handleStart}
                       disabled={participants.length < 2}
                       className={`col-span-2 py-3 rounded-xl font-bold text-lg shadow-sm transition-all transform active:scale-95 ${
                         participants.length < 2 
                           ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                           : 'bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white shadow-lg shadow-orange-500/30'
                       }`}
                     >
                       Start
                     </button>
                   ) : (
                     <button 
                       onClick={handleStop}
                       disabled={gameState === 'stopping'}
                       className={`col-span-2 py-3 rounded-xl font-bold text-lg shadow-sm transition-all transform active:scale-95 ${
                          gameState === 'stopping'
                            ? 'bg-red-300 text-white cursor-wait'
                            : 'bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/30'
                       }`}
                     >
                       {gameState === 'stopping' ? 'Stopping...' : 'Stop'}
                     </button>
                   )}
                   
                   <button 
                     onClick={handleReset}
                     disabled={gameState === 'spinning' || gameState === 'stopping'}
                     className="col-span-2 py-3 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 font-bold transition-colors disabled:opacity-50"
                   >
                     Reset
                   </button>
                </div>
             </div>
             
             {/* List */}
             <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-1 overflow-hidden border border-gray-100">
               <ParticipantsList
                 participants={participants}
                 onAdd={handleAdd}
                 onRemove={handleRemove}
                 onEdit={handleEdit}
               />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WheelPage;
