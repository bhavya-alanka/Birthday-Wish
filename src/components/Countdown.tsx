import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { BIRTHDAY_PERSON } from '../constants';

const calculateTimeLeft = () => {
  const now = new Date();
  const currentYear = now.getFullYear();
  let birthdayDate = new Date(`${BIRTHDAY_PERSON.date}, ${currentYear} 00:00:00`);

  if (now > birthdayDate) {
    birthdayDate = new Date(`${BIRTHDAY_PERSON.date}, ${currentYear + 1} 00:00:00`);
  }

  const difference = +birthdayDate - +now;
  
  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isBirthday: true };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    isBirthday: false,
  };
};

export const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
  const [showCelebrate, setShowCelebrate] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const remaining = calculateTimeLeft();
      setTimeLeft(remaining);
      
      if (remaining.isBirthday && !showCelebrate) {
        setShowCelebrate(true);
        const duration = 15 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

        const interval: any = setInterval(function() {
          const timeLeft = animationEnd - Date.now();

          if (timeLeft <= 0) {
            return clearInterval(interval);
          }

          const particleCount = 50 * (timeLeft / duration);
          confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
          confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [showCelebrate]);

  const Item = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center mx-2 md:mx-4">
      <motion.div 
        key={value}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`w-16 h-16 md:w-24 md:h-24 flex items-center justify-center rounded-2xl md:rounded-3xl shadow-lg ${
          label === 'Days' ? 'bg-rose-600 text-white shadow-rose-200' : 'bg-white/80 backdrop-blur-md border border-rose-100 text-rose-900 shadow-sm'
        }`}
      >
        <span className={`text-2xl md:text-4xl font-bold font-serif ${label === 'Days' ? 'text-white' : 'text-rose-900'}`}>{value}</span>
      </motion.div>
      <span className="text-[10px] md:text-sm uppercase tracking-widest mt-2 font-bold text-rose-400">{label}</span>
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 relative overflow-hidden">
      <AnimatePresence mode="wait">
        {timeLeft.isBirthday ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-rose-600 mb-4 animate-pulse-soft">
              Happy {BIRTHDAY_PERSON.age} Birthday!
            </h2>
            <p className="text-xl md:text-2xl text-rose-500 font-cursive italic">
              May your day be filled with love and laughter ❤️
            </p>
          </motion.div>
        ) : (
          <div className="flex justify-center items-center">
            <Item value={timeLeft.days} label="Days" />
            <Item value={timeLeft.hours} label="Hours" />
            <Item value={timeLeft.minutes} label="Minutes" />
            <Item value={timeLeft.seconds} label="Seconds" />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
