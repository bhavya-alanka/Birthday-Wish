/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { FloatingHearts } from './components/FloatingHearts';
import { Countdown } from './components/Countdown';
import { LoveLetter } from './components/LoveLetter';
import { Reasons } from './components/Reasons';
import { SecretMessage } from './components/SecretMessage';
import { HandwrittenLetter } from './components/HandwrittenLetter';
import { FinalSection } from './components/FinalSection';
import { LOVE_LETTER } from './constants';

export default function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-pink-100 via-purple-50 to-pink-200">
      <FloatingHearts />
      
      {/* Cursor Glow Effect */}
      <div 
        className="cursor-glow hidden md:block" 
        style={{ left: mousePosition.x, top: mousePosition.y }} 
      />

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-rose-500 origin-left z-[110] rounded-r-full"
        style={{ scaleX }}
      />

      <AnimatePresence>
        {!hasStarted && (
          <WelcomeScreen onStart={() => setHasStarted(true)} />
        )}
      </AnimatePresence>

      <main className={`transition-all duration-1000 ${hasStarted ? 'opacity-100' : 'opacity-0 scale-95'}`}>
        <div className="container mx-auto px-4 relative z-10">
          {/* Hero / Header Spacer */}
          <div className="h-20" />

          {/* Section 1: Countdown */}
          <section className="min-h-[50vh] flex flex-col items-center justify-center">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-2xl md:text-3xl font-serif text-pink-700 tracking-[0.2em] mb-8 font-semibold text-center italic"
            >
              COUNTING DOWN TO THE DAY...
            </motion.h2>
            <Countdown />
          </section>

          {/* Section 2: Typed Love Letter */}
          <section className="py-20">
             <LoveLetter text={LOVE_LETTER} />
          </section>

          {/* Section 3: Reasons */}
          <section id="reasons">
            <Reasons />
          </section>

          {/* Section 4: Secret Interaction */}
          <section>
            <SecretMessage />
          </section>

          {/* Section 5: Handwritten Letter */}
          <section>
            <HandwrittenLetter />
          </section>

          {/* Section 6: Final Love Message */}
          <section>
             <FinalSection />
          </section>

          {/* Footer Info */}
          <footer className="py-12 text-center text-pink-400 font-medium tracking-widest text-xs uppercase opacity-60">
            Created with love for Srikanth &bull; 2026
          </footer>
        </div>
      </main>
    </div>
  );
}
