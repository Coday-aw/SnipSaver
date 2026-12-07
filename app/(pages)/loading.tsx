'use client';

import { ClipLoader } from 'react-spinners';

export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="text-center space-y-6">
        <div className="relative w-24 h-24 mx-auto">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-600/20 via-cyan-500/20 to-indigo-600/20 blur-xl rounded-full" />
          
          <div className="relative flex items-center justify-center h-24">
            <ClipLoader 
              color="#8b5cf6" 
              size={48} 
              speedMultiplier={0.8}
            />
          </div>
        </div>

        <div className="space-y-1">
          <p className="text-slate-600 dark:text-slate-400 text-sm font-medium">
            Loading...
          </p>
        </div>
      </div>
    </div>
  );
}
