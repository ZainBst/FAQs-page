import React, { CSSProperties } from 'react';
import { motion } from 'framer-motion';

const marqueeTextStyles: CSSProperties = {
  writingMode: 'vertical-rl',
  transform: 'rotate(180deg)',
};

const hollowTextStyles: CSSProperties = {
  ...marqueeTextStyles,
  WebkitTextStroke: '2px white',
};

const VerticalMarquee: React.FC = () => {
  return (
    <div className="h-full w-full overflow-hidden flex flex-col items-center bg-black select-none border-r border-gray-800/50 relative">
      <motion.div
        className="flex flex-col items-center w-full"
        // Move up by 50% to loop the duplicated content smoothly
        animate={{ y: ["0%", "-50%"] }} 
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 20,
        }}
        style={{ willChange: 'transform' }}
      >
        {/* Render content twice to ensure seamless loop */}
        {[0, 1].map((groupIndex) => (
           <div key={groupIndex} className="flex flex-col items-center w-full pb-0">
              {/* Loop a few items per group to fill space */}
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex flex-col items-center gap-24 py-12 w-full">
                  <span 
                    className="text-[12vh] lg:text-[14vh] font-anton text-white tracking-widest whitespace-nowrap opacity-100" 
                    style={marqueeTextStyles}
                  >
                    FAQS.
                  </span>
                  <span 
                    className="text-[12vh] lg:text-[14vh] font-anton text-transparent tracking-widest whitespace-nowrap" 
                    style={hollowTextStyles}
                  >
                    FAQS.
                  </span>
                </div>
              ))}
           </div>
        ))}
      </motion.div>
    </div>
  );
};

export default React.memo(VerticalMarquee);