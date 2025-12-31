import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FaqItem } from '../types';

interface FaqAccordionItemProps {
  item: FaqItem;
}

const accordionVariants: Variants = {
  open: { opacity: 1, height: "auto", transition: { duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] } },
  collapsed: { opacity: 0, height: 0, transition: { duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] } }
};

const FaqAccordionItem: React.FC<FaqAccordionItemProps> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  const contentId = `faq-content-${item.id}`;

  return (
    <div className="border-b border-gray-700 py-8 group">
      {/* Header / Trigger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={contentId}
        className="w-full flex items-start justify-between text-left gap-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#66E0C6] rounded-sm transition-opacity hover:opacity-90"
      >
        <div className="flex flex-col gap-2">
          {item.category && (
            <span className="text-gray-400 font-oswald uppercase text-sm tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 bg-gray-400 inline-block" />
              {item.category}
            </span>
          )}
          <h3 className={`text-2xl md:text-4xl font-oswald font-bold uppercase tracking-tight transition-colors duration-300 ${isOpen ? 'text-[#66E0C6]' : 'text-[#66E0C6] group-hover:text-white'}`}>
            {item.question}
          </h3>
        </div>

        {/* Circular Button */}
        <div className={`
          relative flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center border-2 transition-all duration-300
          ${isOpen ? 'bg-transparent border-[#66E0C6]' : 'bg-[#66E0C6] border-[#66E0C6]'}
        `}>
            <AnimatePresence mode="wait" initial={false}>
                {isOpen ? (
                    <motion.div
                        key="minus"
                        initial={{ rotate: -90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: 90, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                         <Minus size={32} className="text-[#66E0C6]" />
                    </motion.div>
                ) : (
                    <motion.div
                        key="plus"
                        initial={{ rotate: 90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: -90, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <Plus size={32} className="text-black" />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
      </button>

      {/* Expandable Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={contentId}
            role="region"
            variants={accordionVariants}
            initial="collapsed"
            animate="open"
            exit="collapsed"
            className="overflow-hidden"
          >
            <div className="pt-6 pb-2 pr-0 md:pr-24">
              <p className="text-gray-300 text-lg md:text-xl font-light leading-relaxed font-sans">
                {item.answer}
              </p>
              
              <div className="mt-4 flex gap-2">
                 <span className="text-xs text-gray-500 uppercase border border-gray-700 px-2 py-1">Web 3.0</span>
                 <span className="text-xs text-gray-500 uppercase border border-gray-700 px-2 py-1">NFT</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default React.memo(FaqAccordionItem);