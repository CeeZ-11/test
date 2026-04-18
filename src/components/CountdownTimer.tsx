import React, { useEffect, useState } from 'react';
interface CountdownTimerProps {
  targetDate: string;
}
export function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(targetDate) - +new Date();
      let timeLeft = {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
      };
      if (difference > 0) {
        timeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor(difference / (1000 * 60 * 60) % 24),
          minutes: Math.floor(difference / 1000 / 60 % 60),
          seconds: Math.floor(difference / 1000 % 60)
        };
      }
      return timeLeft;
    };
    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);
  const timeBlocks = [
  {
    label: 'Days',
    value: timeLeft.days
  },
  {
    label: 'Hours',
    value: timeLeft.hours
  },
  {
    label: 'Minutes',
    value: timeLeft.minutes
  },
  {
    label: 'Seconds',
    value: timeLeft.seconds
  }];

  return (
    <div className="flex justify-center gap-4 md:gap-8">
      {timeBlocks.map((block) =>
      <div key={block.label} className="flex flex-col items-center">
          <div className="w-16 h-16 md:w-20 md:h-20 bg-white/80 backdrop-blur-sm rounded-2xl shadow-soft flex items-center justify-center mb-2 border border-champagne/20">
            <span className="text-2xl md:text-3xl font-serif text-charcoal">
              {block.value}
            </span>
          </div>
          <span className="text-xs md:text-sm uppercase tracking-widest text-charcoal-light font-medium">
            {block.label}
          </span>
        </div>
      )}
    </div>);

}