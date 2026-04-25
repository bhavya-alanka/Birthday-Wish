import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { BIRTHDAY_PERSON } from '../constants';
import confetti from 'canvas-confetti';

export const FinalSection = () => {
  const triggerConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ec4899', '#a855f7', '#f472b6', '#ffffff']
    });
  };

  return (
    <div className="py-32 flex flex-col items-center relative overflow-hidden bg-gradient-to-t from-rose-100 to-transparent">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        className="text-center relative z-10"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex justify-center mb-8"
        >
          <Heart size={100} className="text-rose-500 fill-rose-500 drop-shadow-[0_0_20px_rgba(244,63,94,0.5)]" />
        </motion.div>

        <h2 className="text-5xl md:text-8xl font-serif font-bold text-rose-900 mb-6 italic tracking-tighter">
          I Love You {BIRTHDAY_PERSON.name} ❤️
        </h2>
        
        <p className="text-xl md:text-3xl text-rose-500 font-cursive mb-12">
          Forever and Always.
        </p>

        <div className="flex gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={triggerConfetti}
              className="bg-white/60 backdrop-blur-md px-10 py-5 rounded-full text-rose-600 font-bold border-2 border-rose-200/50 shadow-inner hover:bg-white transition-all flex items-center gap-2"
            >
              Celebrate 🎉
            </motion.button>
        </div>
      </motion.div>

      {/* Decorative Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-400/10 blur-[120px] rounded-full pointer-events-none" />
    </div>
  );
};
