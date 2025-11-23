'use client';

import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-blue-500/20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-center md:text-left">
            <p className="text-2xl font-bold gradient-text mb-2">BluePixel</p>
            <p className="text-gray-400 text-sm">
              Crafting digital experiences that matter
            </p>
          </div>

          <div className="flex items-center space-x-2 text-gray-400">
            <span>Made with</span>
            <Heart className="text-red-500 fill-red-500" size={16} />
            <span>by BluePixel Team</span>
          </div>

          <div className="text-gray-400 text-sm">
            <p>© {new Date().getFullYear()} BluePixel. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}



