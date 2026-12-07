'use client';

import { ClipLoader } from 'react-spinners';

export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800">
      <div className="text-center">
        <div className="relative w-20 h-20 mx-auto">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-600/20 via-cyan-500/20 to-indigo-600/20 blur-xl rounded-full" />
          
          <div className="relative flex items-center justify-center h-20">
            <ClipLoader 
              color="#8b5cf6" 
              size={40} 
              speedMultiplier={0.8}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
