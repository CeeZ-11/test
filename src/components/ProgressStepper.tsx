import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
interface ProgressStepperProps {
  steps: string[];
  currentStep: number;
}
export function ProgressStepper({ steps, currentStep }: ProgressStepperProps) {
  return (
    <div className="w-full py-6">
      <div className="flex justify-between items-center relative">
        {/* Background Line */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-champagne/20 z-0" />

        {/* Active Line */}
        <motion.div
          className="absolute left-0 top-1/2 -translate-y-1/2 h-0.5 bg-champagne z-0"
          initial={{
            width: '0%'
          }}
          animate={{
            width: `${currentStep / (steps.length - 1) * 100}%`
          }}
          transition={{
            duration: 0.5,
            ease: 'easeInOut'
          }} />
        

        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isActive = index === currentStep;
          return (
            <div
              key={step}
              className="relative z-10 flex flex-col items-center">
              
              <motion.div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors duration-300 ${isActive ? 'bg-champagne text-white shadow-md ring-4 ring-champagne/20' : isCompleted ? 'bg-champagne text-white' : 'bg-white text-muted border-2 border-champagne/20'}`}
                initial={false}
                animate={{
                  scale: isActive ? 1.1 : 1
                }}>
                
                {isCompleted ? <Check size={16} /> : index + 1}
              </motion.div>

              {/* Step Label - Hidden on very small screens, visible on md+ */}
              <span
                className={`absolute top-10 text-xs whitespace-nowrap hidden md:block ${isActive ? 'text-charcoal font-medium' : 'text-muted'}`}>
                
                {step}
              </span>
            </div>);

        })}
      </div>
    </div>);

}