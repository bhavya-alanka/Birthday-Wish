import { motion } from 'motion/react';
import { HEARTFELT_PARAGRAPH } from '../constants';

export const HandwrittenLetter = () => {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-20">
      <motion.div
        initial={{ opacity: 0, rotate: -1 }}
        whileInView={{ opacity: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="glass p-8 md:p-16 rounded-[2rem] shadow-2xl relative overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/lined-paper.png')] bg-white/20 border-white/60"
      >
        <div className="absolute top-0 left-12 bottom-0 w-px bg-red-200 opacity-30" />
        
        <div className="relative z-10">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 2 }}
            className="handwritten text-2xl md:text-3xl text-rose-900 italic leading-relaxed"
          >
            {HEARTFELT_PARAGRAPH}
          </motion.div>
          
          <div className="mt-12 text-right">
            <p className="handwritten text-3xl text-rose-600 font-bold">With all my love,</p>
            <p className="handwritten text-4xl text-rose-500 font-bold mt-2">❤️</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
