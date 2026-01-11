import React from 'react';
import { Link } from 'react-router-dom';
import { Dices, Coins, Aperture, ChevronRight, Sparkles } from 'lucide-react';

const HomePage = () => {
  return (
    <div className="flex flex-col min-h-full bg-gradient-to-br from-yellow-50 via-white to-orange-50 p-6">
      
      {/* Header */}
      <div className="mt-2 mb-8 flex flex-col items-center">
        <div className="w-16 h-16 bg-gradient-to-tr from-yellow-400 to-orange-500 rounded-2xl shadow-lg flex items-center justify-center mb-4 transform rotate-3">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Lucky Point</h1>
        <p className="text-gray-500 text-sm mt-1 font-medium">Make decisions with fun!</p>
      </div>
      
      {/* Main Grid */}
      <div className="flex flex-col gap-4 w-full">
        
        {/* Row 1: Wheel & Dice */}
        <div className="grid grid-cols-2 gap-4">
            <Link to="/wheel" className="group relative bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all p-5 flex flex-col items-center text-center border border-gray-100 active:scale-95 h-44 justify-between overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-100/50 rounded-bl-full -mr-8 -mt-8 z-0 transition-transform group-hover:scale-110"></div>
              
              <div className="z-10 w-14 h-14 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center text-white shadow-md group-hover:-translate-y-1 transition-transform duration-300">
                <Aperture className="w-8 h-8 animate-spin-slow" />
              </div>
              
              <div className="z-10">
                <h2 className="text-lg font-bold text-gray-800 leading-tight">Lucky Wheel</h2>
                <p className="text-xs text-gray-500 mt-1 font-medium">Spin for luck</p>
              </div>
            </Link>

            <Link to="/dice" className="group relative bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all p-5 flex flex-col items-center text-center border border-gray-100 active:scale-95 h-44 justify-between overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-100/50 rounded-bl-full -mr-8 -mt-8 z-0 transition-transform group-hover:scale-110"></div>
              
              <div className="z-10 w-14 h-14 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center text-white shadow-md group-hover:-translate-y-1 transition-transform duration-300">
                <Dices className="w-8 h-8" />
              </div>
              
              <div className="z-10">
                <h2 className="text-lg font-bold text-gray-800 leading-tight">Dice Roll</h2>
                <p className="text-xs text-gray-500 mt-1 font-medium">Roll the dice</p>
              </div>
            </Link>
        </div>

        {/* Row 2: Coin */}
        <Link to="/coin" className="group relative bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all p-5 flex flex-row items-center gap-5 border border-gray-100 active:scale-95 h-28 overflow-hidden px-6">
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-100/50 rounded-bl-full -mr-10 -mt-10 z-0 transition-transform group-hover:scale-110"></div>
          
          <div className="z-10 w-14 h-14 bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform duration-300">
            <Coins className="w-8 h-8" />
          </div>
          
          <div className="z-10 flex-1 text-left">
            <h2 className="text-lg font-bold text-gray-800">Coin Toss</h2>
            <p className="text-xs text-gray-500 mt-1 font-medium">Flip a coin to decide</p>
          </div>
          
          <div className="z-10 text-gray-300 bg-white rounded-full p-1 shadow-sm">
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
        </Link>
      </div>
      
      <div className="mt-auto py-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100/80 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
           <span>v1.0.0</span>
           <span className="w-1 h-1 rounded-full bg-gray-300"></span>
           <span>Lucky Point</span>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
