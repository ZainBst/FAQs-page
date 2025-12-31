import React from 'react';
import { Twitter, Disc, Flame } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 w-full bg-black/90 backdrop-blur-sm z-50 border-t border-gray-800 py-4 px-6 md:px-12 flex flex-wrap items-center justify-between">
      <div className="flex items-center gap-2">
         <span className="text-[#3b82f6] font-bold text-lg uppercase tracking-wider cursor-pointer hover:underline">Help</span>
      </div>
      
      <div className="hidden md:flex items-center gap-8 font-oswald uppercase text-xl tracking-wide">
        <a href="#" className="text-orange-500 font-bold hover:text-white transition-colors">Don't Have A Wallet?</a>
        <a href="#" className="text-white hover:text-gray-300 transition-colors">Mix3d</a>
        <a href="#" className="text-white hover:text-gray-300 transition-colors">NFT</a>
        <a href="#" className="text-white hover:text-gray-300 transition-colors">Roadmap</a>
        <a href="#" className="bg-blue-700 text-white px-2 py-0.5 transform -skew-x-12 hover:bg-blue-600 transition-colors">FAQs</a>
        <a href="#" className="text-white hover:text-gray-300 transition-colors">About</a>
      </div>

      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center relative group cursor-pointer hover:scale-105 transition-transform">
           <Twitter className="text-black absolute left-3 top-4" size={16} />
           <div className="absolute right-3 bottom-3 w-4 h-4 bg-blue-700 rounded-full flex items-center justify-center text-[8px]">1</div>
        </div>
        <Flame className="text-blue-600" />
      </div>
    </div>
  );
};

export default Footer;
