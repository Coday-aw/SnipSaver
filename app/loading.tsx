'use client';

import { ClipLoader } from 'react-spinners';

export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800">
      <div className="text-center space-y-6">
        {/* Animated gradient background */}
        <div className="relative w-32 h-32 mx-auto">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-600/30 via-cyan-500/30 to-indigo-600/30 blur-2xl rounded-full animate-pulse" />
          
          {/* Loader */}
          <div className="relative flex items-center justify-center h-32">
            <ClipLoader 
              color="#8b5cf6" 
              size={60} 
              speedMultiplier={0.8}
              cssOverride={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
              }}
            />
          </div>
        </div>

        {/* Loading text with animation */}
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Loading Snippets
          </h2>
          <p className="text-slate-600 dark:text-slate-400 font-medium">
            Preparing your code vault...
          </p>
        </div>

        {/* Loading dots animation */}
        <div className="flex items-center justify-center gap-1">
          <div 
            className="w-2 h-2 bg-violet-500 rounded-full animate-bounce" 
            style={{ animationDelay: '0s' }}
          />
          <div 
            className="w-2 h-2 bg-violet-500 rounded-full animate-bounce" 
            style={{ animationDelay: '0.2s' }}
          />
          <div 
            className="w-2 h-2 bg-violet-500 rounded-full animate-bounce" 
            style={{ animationDelay: '0.4s' }}
          />
        </div>
      </div>
    </div>
  );
}
