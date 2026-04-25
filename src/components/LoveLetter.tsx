import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';

interface LoveLetterProps {
  text: string;
}

export const LoveLetter = ({ text }: LoveLetterProps) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    let index = 0;
    const intervalId = setInterval(() => {
      setDisplayedText(text.slice(0, index));
      index++;
      if (index > text.length) {
        clearInterval(intervalId);
        setIsTyping(false);
      }
    }, 40); // Typing speed

    return () => clearInterval(intervalId);
  }, [text]);

  const handleReplay = () => {
    setDisplayedText('');
    setIsTyping(true);
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass p-8 md:p-12 rounded-3xl relative overflow-hidden group shadow-2xl border-white/50"
      >
        <div className="absolute top-0 right-0 p-4">
          <motion.button
            whileHover={{ rotate: 180 }}
            onClick={handleReplay}
            className="text-pink-400 hover:text-pink-600 transition-colors p-2"
            title="Replay Message"
          >
            <RotateCcw size={20} />
          </motion.button>
        </div>
        
        <div className="handwritten text-xl md:text-2xl text-rose-900 italic opacity-90 whitespace-pre-wrap leading-relaxed min-h-[200px]">
          {displayedText}
          {isTyping && (
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="inline-block w-1 h-6 bg-rose-500 ml-1 translate-y-1"
            />
          )}
        </div>

        <div className="pt-4 border-t border-rose-100 flex justify-between items-center mt-8">
            <span className="text-xs text-rose-400 uppercase font-bold tracking-tighter">
              {isTyping ? "Typing active..." : "Message complete"}
            </span>
            <button 
              onClick={handleReplay}
              className="text-xs font-bold text-rose-600 hover:underline flex items-center gap-1"
            >
              <RotateCcw size={12} /> Replay Message
            </button>
        </div>
      </motion.div>
    </div>
  );
};
