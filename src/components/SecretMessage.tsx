import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, Unlock, X, Heart } from 'lucide-react';
import { SECRET_MESSAGE } from '../constants';

export const SecretMessage = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState(false);

  const correctDate = "june 17"; // Simple validation for our "special date"

  const handleUnlock = (e: FormEvent) => {
    e.preventDefault();
    if (answer.toLowerCase().includes('june') && answer.toLowerCase().includes('17')) {
      setIsUnlocked(true);
      setError(false);
    } else {
      setError(true);
      setTimeout(() => setError(false), 500);
    }
  };

  return (
    <div className="py-20 flex flex-col items-center w-full max-w-4xl mx-auto px-4">
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="w-full h-40 bg-fuchsia-900 rounded-[2.5rem] p-8 flex items-center justify-between text-white relative overflow-hidden group shadow-2xl"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-rose-500/30 to-transparent opacity-50"></div>
        <div className="relative z-10">
          <h3 className="text-xl md:text-2xl font-bold">Open Your Secret Message</h3>
          <p className="text-sm text-fuchsia-200 opacity-80 mt-1">A little surprise just for your eyes.</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(true)}
          className="relative z-10 w-16 h-16 md:w-20 md:h-20 bg-white rounded-full text-fuchsia-900 flex items-center justify-center text-3xl shadow-2xl transition-all"
        >
          {isUnlocked ? <Unlock /> : <Lock />}
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-pink-100/40 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass max-w-md w-full p-8 rounded-[2.5rem] relative shadow-2xl border-white/60"
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-2 text-pink-400 hover:text-pink-600 transition-colors"
              >
                <X size={24} />
              </button>

              {!isUnlocked ? (
                <div className="text-center">
                  <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-6 text-rose-400 animate-float">
                    <Lock size={32} />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-rose-700 mb-2">Our Special Date?</h3>
                  <p className="text-rose-600/70 mb-6 text-sm">Hint: When is your favorite person's birthday?</p>
                  
                  <form onSubmit={handleUnlock} className="space-y-4">
                    <input
                      type="text"
                      value={answer}
                      onChange={(e) => setAnswer(e.target.value)}
                      placeholder="e.g. June 17"
                      className={`w-full bg-white/60 border-2 rounded-2xl px-6 py-3 outline-none transition-all duration-300 ${
                        error ? 'border-red-300 shake' : 'border-rose-200 focus:border-rose-500'
                      }`}
                    />
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-rose-500 text-white font-bold py-4 rounded-2xl shadow-lg shadow-rose-200 hover:bg-rose-600 transition-all"
                    >
                      Unlock Heart 💌
                    </motion.button>
                  </form>
                </div>
              ) : (
                <div className="text-center">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1.2, 1] }}
                    className="w-20 h-20 bg-rose-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white"
                  >
                    <Unlock size={32} />
                  </motion.div>
                  <h3 className="text-2xl font-serif font-bold text-rose-700 mb-4 italic">My Secret Message</h3>
                  <div className="handwritten text-xl text-rose-900 italic bg-white/60 p-6 rounded-3xl border border-white/60 shadow-inner">
                    "{SECRET_MESSAGE}"
                  </div>
                  <div className="mt-6 flex justify-center gap-2">
                    {[1,2,3].map(i => <Heart key={i} size={16} className="text-rose-400 fill-rose-400 animate-pulse-soft" />)}
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .shake { animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both; }
        @keyframes shake {
          10%, 90% { transform: translate3d(-1px, 0, 0); }
          20%, 80% { transform: translate3d(2px, 0, 0); }
          30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
          40%, 60% { transform: translate3d(4px, 0, 0); }
        }
      `}</style>
    </div>
  );
};
