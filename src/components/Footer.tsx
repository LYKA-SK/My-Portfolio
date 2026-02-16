import React from 'react';
import { Heart } from 'lucide-react';
export function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-slate-950 text-gray-400 py-8 border-t border-gray-800 dark:border-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="font-bold text-white text-lg">BIN Lyka</span>
          <span className="text-xs px-2 py-0.5 rounded bg-gray-800 dark:bg-slate-900 text-gray-400 transition-colors">
            Portfolio
          </span>
        </div>

        <p className="text-sm flex items-center gap-1">
          Made with <Heart size={14} className="text-pink-500 fill-pink-500" />{' '}
          in Phnom Penh
        </p>

        <p className="text-sm">
          &copy; {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>);

}