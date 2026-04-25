import { motion } from 'motion/react';
import { Sparkles, Heart, Star, Cloud, Moon, Sun, Music } from 'lucide-react';
import { REASONS_WHY_I_LOVE_YOU } from '../constants';

const icons = [Sparkles, Heart, Star, Cloud, Moon, Sun, Music];

export const Reasons = () => {
  const borderColors = ['border-l-rose-400', 'border-l-fuchsia-400', 'border-l-purple-400', 'border-l-pink-400', 'border-l-rose-500', 'border-l-fuchsia-500', 'border-l-purple-500'];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-16">
      <motion.h2 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-3xl md:text-5xl font-serif text-center mb-16 text-rose-600 italic"
      >
        Reasons Why I Love You
      </motion.h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {REASONS_WHY_I_LOVE_YOU.map((reason, index) => {
          const Icon = icons[index % icons.length];
          const borderColor = borderColors[index % borderColors.length];
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className={`bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-sm border border-rose-50 border-l-4 ${borderColor} group transition-all duration-300`}
            >
              <div className="w-12 h-12 bg-rose-100 rounded-2xl flex items-center justify-center mb-6 text-rose-500 group-hover:bg-rose-500 group-hover:text-white transition-colors duration-300">
                <Icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-rose-900 mb-3 font-serif italic">{reason.title}</h3>
              <p className="text-rose-600 leading-relaxed font-medium text-sm">{reason.description}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
