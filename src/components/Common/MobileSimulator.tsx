import React from 'react';

interface MobileSimulatorProps {
  children: React.ReactNode;
}

export const MobileSimulator: React.FC<MobileSimulatorProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-neutral-100 flex items-center justify-center p-4 font-sans select-none">
      {/* Phone Frame */}
      <div className="relative w-full max-w-[375px] h-[812px] bg-black rounded-[50px] shadow-2xl overflow-hidden border-[12px] border-black flex flex-col ring-4 ring-gray-300">
        
        {/* Notch / Status Bar Area */}
        <div className="absolute top-0 left-0 right-0 h-[44px] w-full z-50 pointer-events-none">
           {/* Notch */}
           <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[30px] w-[160px] bg-black rounded-b-2xl"></div>
           {/* Status Bar Info (Simulated) */}
           <div className="absolute top-[12px] left-[24px] text-white text-xs font-semibold">9:41</div>
           <div className="absolute top-[12px] right-[24px] flex gap-1.5">
             <div className="w-4 h-2.5 border border-white/40 rounded-sm relative">
                <div className="absolute inset-[1px] bg-white rounded-[1px] w-[60%]"></div>
             </div>
             <div className="w-4 h-2.5 bg-white/0 rounded-sm text-[10px] text-white leading-none">5G</div>
           </div>
        </div>
        
        {/* Content Area */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden pt-[44px] pb-[34px] bg-[#F8FAFC] scrollbar-hide relative">
          {children}
        </div>
        
        {/* Home Indicator */}
        <div className="absolute bottom-0 left-0 right-0 h-[34px] w-full z-50 pointer-events-none flex justify-center items-end pb-2">
          <div className="w-[134px] h-[5px] bg-black/20 rounded-full backdrop-blur-md"></div>
        </div>
      </div>
    </div>
  );
};
