import React from 'react';
import VerticalMarquee from './components/VerticalMarquee';
import HorizontalMarquee from './components/HorizontalMarquee';
import FaqAccordionItem from './components/FaqAccordion';
import { FAQ_DATA } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden flex flex-col relative font-sans">
      
      {/* Main Grid Layout */}
      <main className="flex-grow flex h-screen">
        
        {/* Left Column: Vertical Marquee (Hidden on mobile) */}
        <aside className="hidden md:block w-1/4 lg:w-1/5 h-full relative z-10 border-r border-gray-800">
           <VerticalMarquee />
           {/* Decorative circles from image */}
           <div className="absolute bottom-10 -right-6 w-12 h-12 rounded-full border border-white bg-black z-20"></div>
           <div className="absolute bottom-4 -left-6 w-24 h-24 rounded-full border border-gray-600 opacity-50 z-0"></div>
        </aside>

        {/* Right Column: Content */}
        <section className="flex-1 h-full overflow-y-auto custom-scrollbar relative">
           
           {/* Mobile Header: Horizontal Marquee (Edge-to-Edge) */}
           <div className="md:hidden w-full sticky top-0 z-20 bg-black/80 backdrop-blur-md">
              <HorizontalMarquee />
           </div>

           <div className="max-w-4xl mx-auto px-6 pb-12 pt-6 md:py-24 lg:px-12">
              
              <div className="mb-12">
                 <p className="text-gray-400 font-oswald uppercase tracking-widest text-sm mb-2">
                    — Help Center
                 </p>
              </div>

              {/* FAQ List */}
              <div className="flex flex-col">
                {FAQ_DATA.map((item) => (
                  <FaqAccordionItem key={item.id} item={item} />
                ))}
              </div>
           </div>
        </section>

      </main>
    </div>
  );
};

export default App;