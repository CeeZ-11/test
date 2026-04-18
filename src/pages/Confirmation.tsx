import React, { useEffect } from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, CalendarPlus, Share2, MapPin, QrCode } from 'lucide-react';
import { Guest, PlusOne, MealChoice } from '../utils/types';
interface LocationState {
  guest: Guest;
  isAttending: boolean;
  plusOnes: PlusOne[];
  guestMeal: MealChoice;
}
export function Confirmation() {
  const location = useLocation();
  const state = location.state as LocationState;
  // Redirect if accessed directly without state
  if (!state || !state.guest) {
    return <Navigate to="/rsvp" replace />;
  }
  const { guest, isAttending, plusOnes, guestMeal } = state;
  return (
    <div className="min-h-screen pt-32 pb-24 px-6 bg-cream-light flex items-center justify-center">
      <div className="max-w-2xl w-full">
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9,
            y: 20
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0
          }}
          transition={{
            duration: 0.6,
            ease: 'easeOut'
          }}
          className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-soft border border-champagne/20 text-center relative overflow-hidden">
          
          {/* Decorative Background Elements */}
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-champagne/10 to-transparent" />

          <div className="relative z-10">
            <motion.div
              initial={{
                scale: 0
              }}
              animate={{
                scale: 1
              }}
              transition={{
                delay: 0.3,
                type: 'spring',
                stiffness: 200
              }}
              className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
              
              <CheckCircle size={40} className="text-success" />
            </motion.div>

            <h1 className="text-4xl md:text-5xl font-serif text-charcoal mb-4">
              {isAttending ? "We can't wait!" : "You'll be missed"}
            </h1>

            <p className="text-lg text-muted mb-8">
              {isAttending ?
              `Thank you for RSVPing, ${guest.name}. We are so excited to celebrate with you!` :
              `Thank you for letting us know, ${guest.name}. We will miss you on our special day.`}
            </p>

            {isAttending &&
            <>
                {/* Summary Card */}
                <div className="bg-cream-light rounded-2xl p-6 mb-8 text-left border border-champagne/10">
                  <h3 className="font-serif text-xl text-charcoal mb-4 border-b border-champagne/20 pb-2">
                    Your Details
                  </h3>

                  <div className="space-y-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted">Party Size</span>
                      <span className="font-medium text-charcoal">
                        {1 + plusOnes.length}
                      </span>
                    </div>

                    <div>
                      <span className="text-muted block mb-1">
                        Menu Selections
                      </span>
                      <ul className="space-y-1">
                        <li className="flex justify-between">
                          <span className="text-charcoal">{guest.name}</span>
                          <span className="font-medium text-champagne-dark">
                            {guestMeal}
                          </span>
                        </li>
                        {plusOnes.map((p, i) =>
                      <li key={i} className="flex justify-between">
                            <span className="text-charcoal">
                              {p.name || `Guest ${i + 1}`}
                            </span>
                            <span className="font-medium text-champagne-dark">
                              {p.mealChoice}
                            </span>
                          </li>
                      )}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <button className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-champagne/30 text-charcoal hover:bg-champagne/5 transition-colors">
                    <CalendarPlus size={18} className="text-champagne" /> Add to
                    Calendar
                  </button>
                  <button className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-champagne/30 text-charcoal hover:bg-champagne/5 transition-colors">
                    <Share2 size={18} className="text-champagne" /> Share
                    Details
                  </button>
                </div>

                {/* QR Code Placeholder */}
                <div className="border-t border-champagne/20 pt-8 mt-8">
                  <p className="text-sm text-muted mb-4 uppercase tracking-widest">
                    Your Event Pass
                  </p>
                  <div className="w-32 h-32 mx-auto bg-white border-2 border-champagne/20 rounded-xl flex items-center justify-center mb-4">
                    <QrCode size={80} className="text-charcoal/20" />
                  </div>
                  <p className="text-xs text-muted">
                    Show this code upon arrival
                  </p>
                </div>
              </>
            }

            {!isAttending &&
            <div className="mt-8">
                <Link
                to="/"
                className="text-champagne hover:text-champagne-dark font-medium underline underline-offset-4">
                
                  Return to Home
                </Link>
              </div>
            }
          </div>
        </motion.div>

        {isAttending &&
        <div className="text-center mt-8">
            <Link
            to="/details"
            className="inline-flex items-center gap-2 text-charcoal hover:text-champagne font-medium transition-colors">
            
              View Event Details <MapPin size={16} />
            </Link>
          </div>
        }
      </div>
    </div>);

}