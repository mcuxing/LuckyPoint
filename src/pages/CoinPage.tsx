import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { CoinComponent } from '../components/Coin/CoinComponent';

const CoinPage = () => {
  const [flipping, setFlipping] = useState(false);
  const [result, setResult] = useState<'heads' | 'tails' | null>(null);

  const handleFlip = () => {
    if (flipping) return;
    setFlipping(true);
    setResult(null);

    setTimeout(() => {
      const newResult = Math.random() > 0.5 ? 'heads' : 'tails';
      setResult(newResult);
      setFlipping(false);
    }, 2000);
  };

  return (
    <div className="min-h-full bg-gradient-to-br from-orange-50 via-white to-red-50 p-6 pb-20">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="inline-flex items-center text-gray-500 hover:text-gray-900 mb-6 transition-colors font-medium">
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </Link>
        
        <h1 className="text-3xl font-extrabold text-center text-gray-900 mb-8 tracking-tight">Coin Toss</h1>
        
        <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] p-6 flex flex-col items-center border border-gray-100">
          <div className="w-full aspect-square max-w-[300px] bg-gray-50/50 rounded-2xl mb-8 overflow-hidden border border-gray-100 relative shadow-inner">
             <CoinComponent flipping={flipping} result={result} />
          </div>
          
          <div className="text-center mb-8 h-16">
            <span className="text-gray-400 text-sm font-medium uppercase tracking-wider">Result</span>
            <span className={`block text-5xl font-black mt-1 transition-all duration-500 uppercase ${result ? 'text-gray-900 opacity-100 transform translate-y-0 scale-110' : 'text-transparent opacity-0 transform translate-y-4 scale-90'}`}>
               {result || '-'}
            </span>
          </div>
          
          <button 
            onClick={handleFlip}
            disabled={flipping}
            className={`w-full max-w-xs py-4 rounded-xl text-lg font-bold shadow-md transition-all transform active:scale-95 ${
               flipping 
                 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                 : 'bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white shadow-lg shadow-orange-500/30'
            }`}
          >
            {flipping ? 'Flipping...' : 'Flip Coin'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CoinPage;
