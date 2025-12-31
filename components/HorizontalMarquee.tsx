import React, { CSSProperties } from 'react';
import { motion } from 'framer-motion';

const hollowTextStyles: CSSProperties = {
  WebkitTextStroke: '1px white',
};

const HorizontalMarquee: React.FC = () => {
  return (
    <div className="w-full overflow-hidden bg-black select-none border-b border-gray-800/50 py-6">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 15,
        }}
        style={{ willChange: 'transform' }}
      >
        {/* Render content twice to ensure seamless loop */}
        {[0, 1].map((groupIndex) => (
           <div key={groupIndex} className="flex items-center">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-4 mx-4">
                  <span className="text-6xl font-anton text-white tracking-wider">
                    FAQS.
                  </span>
                  <span 
                    className="text-6xl font-anton text-transparent tracking-wider" 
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

export default React.memo(HorizontalMarquee);