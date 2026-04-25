import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { BIRTHDAY_PERSON } from '../constants';

interface WelcomeScreenProps {
  onStart: () => void;
}

export const WelcomeScreen = ({ onStart }: WelcomeScreenProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center p-6 bg-gradient-to-br from-pink-200 via-purple-100 to-pink-200 overflow-hidden"
    >
      {/* Decorative elements */}
      <motion.div
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 10, -10, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-20 -left-20 w-80 h-80 bg-rose-300/20 blur-3xl rounded-full"
      />
      <motion.div
        animate={{ 
          scale: [1.2, 1, 1.2],
          rotate: [0, -10, 10, 0]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-20 -right-20 w-96 h-96 bg-fuchsia-300/20 blur-3xl rounded-full"
      />

      <div className="relative z-10 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8 flex justify-center"
        >
          <div className="relative">
             <Heart size={80} className="text-rose-500 fill-rose-500 animate-pulse-soft" />
             <motion.div 
               animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
               transition={{ duration: 2, repeat: Infinity }}
               className="absolute inset-0 bg-rose-400 rounded-full blur-xl"
             />
          </div>
        </motion.div>

        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-5xl md:text-7xl font-serif font-bold text-rose-900 mb-4 italic"
        >
          For You, {BIRTHDAY_PERSON.name}
        </motion.h1>

        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-xl md:text-2xl text-rose-500 font-cursive italic mb-12"
        >
          A digital heart full of wishes... ❤️
        </motion.p>

        <motion.button
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.1 }}
          whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(244,63,94,0.3)" }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="bg-rose-500 text-white px-12 py-5 rounded-full text-xl font-bold shadow-xl shadow-rose-300/50 transition-all hover:bg-rose-600 group"
        >
          Click to Begin 💌
          <motion.span 
            animate={{ x: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="inline-block ml-2"
          >
            →
          </motion.span>
        </motion.button>
      </div>
    </motion.div>
  );
};
