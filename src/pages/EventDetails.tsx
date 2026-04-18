import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Clock,
  Car,
  Bed,
  ChevronDown,
  ExternalLink } from
'lucide-react';
import { mockSchedule, mockAccommodations, mockFAQs } from '../utils/mockData';
export function EventDetails() {
  const [openFAQ, setOpenFAQ] = useState<string | null>(mockFAQs[0].id);
  const fadeUp = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };
  return (
    <div className="min-h-screen pt-32 pb-24 bg-cream-light">
      {/* Header */}
      <div className="text-center px-6 mb-16">
        <motion.h1
          initial={{
            opacity: 0,
            y: -20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="text-4xl md:text-5xl font-serif text-charcoal mb-4">
          
          Event Details
        </motion.h1>
        <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            delay: 0.2
          }}
          className="w-24 h-0.5 bg-champagne mx-auto" />
        
      </div>

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Schedule & FAQs */}
        <div className="lg:col-span-7 space-y-16">
          {/* Schedule */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true
            }}
            variants={fadeUp}>
            
            <div className="flex items-center gap-3 mb-8">
              <Clock className="text-champagne" size={28} />
              <h2 className="text-3xl font-serif text-charcoal">Schedule</h2>
            </div>

            <div className="relative border-l-2 border-champagne/30 ml-4 space-y-10 pb-4">
              {mockSchedule.map((event, index) =>
              <div key={event.id} className="relative pl-8">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-champagne ring-4 ring-cream-light" />
                  <span className="font-accent italic text-champagne text-xl block mb-1">
                    {event.time}
                  </span>
                  <h3 className="text-xl font-serif text-charcoal mb-2">
                    {event.title}
                  </h3>
                  <p className="text-muted leading-relaxed">
                    {event.description}
                  </p>
                </div>
              )}
            </div>
          </motion.section>

          {/* FAQs */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true
            }}
            variants={fadeUp}>
            
            <h2 className="text-3xl font-serif text-charcoal mb-8">
              Questions & Answers
            </h2>
            <div className="space-y-4">
              {mockFAQs.map((faq) =>
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-champagne/20 overflow-hidden shadow-sm">
                
                  <button
                  onClick={() =>
                  setOpenFAQ(openFAQ === faq.id ? null : faq.id)
                  }
                  className="w-full px-6 py-5 flex justify-between items-center text-left focus:outline-none">
                  
                    <span className="font-medium text-charcoal pr-4">
                      {faq.question}
                    </span>
                    <ChevronDown
                    size={20}
                    className={`text-champagne transition-transform duration-300 shrink-0 ${openFAQ === faq.id ? 'rotate-180' : ''}`} />
                  
                  </button>
                  <AnimatePresence>
                    {openFAQ === faq.id &&
                  <motion.div
                    initial={{
                      height: 0,
                      opacity: 0
                    }}
                    animate={{
                      height: 'auto',
                      opacity: 1
                    }}
                    exit={{
                      height: 0,
                      opacity: 0
                    }}
                    transition={{
                      duration: 0.3
                    }}>
                    
                        <div className="px-6 pb-5 text-muted leading-relaxed border-t border-champagne/10 pt-4">
                          {faq.answer}
                        </div>
                      </motion.div>
                  }
                  </AnimatePresence>
                </div>
              )}
            </div>
          </motion.section>
        </div>

        {/* Right Column: Location, Parking, Accommodations */}
        <div className="lg:col-span-5 space-y-8">
          {/* Location Card */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true
            }}
            variants={fadeUp}>
            
            <div className="bg-white rounded-3xl p-8 shadow-soft border border-champagne/20">
              <div className="flex items-center gap-3 mb-6">
                <MapPin className="text-champagne" size={24} />
                <h2 className="text-2xl font-serif text-charcoal">The Venue</h2>
              </div>

              <h3 className="font-medium text-lg text-charcoal mb-1">
                The Grand Estate
              </h3>
              <p className="text-muted mb-6">
                123 Vineyard Lane
                <br />
                Napa Valley, CA 94558
              </p>

              {/* Map Placeholder */}
              <div className="w-full h-48 bg-cream-light rounded-xl border border-champagne/20 mb-6 flex items-center justify-center relative overflow-hidden group cursor-pointer">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-50 group-hover:opacity-60 transition-opacity" />
                <div className="relative z-10 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-charcoal flex items-center gap-2 shadow-sm">
                  Open in Maps <ExternalLink size={14} />
                </div>
              </div>
            </div>
          </motion.section>

          {/* Parking Card */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true
            }}
            variants={fadeUp}>
            
            <div className="bg-white rounded-3xl p-8 shadow-soft border border-champagne/20">
              <div className="flex items-center gap-3 mb-4">
                <Car className="text-champagne" size={24} />
                <h2 className="text-2xl font-serif text-charcoal">
                  Parking & Transit
                </h2>
              </div>
              <p className="text-muted leading-relaxed">
                Complimentary valet parking will be available at the main
                entrance. For those staying at recommended hotels, a shuttle
                service will run every 30 minutes starting at 3:00 PM.
              </p>
            </div>
          </motion.section>

          {/* Accommodations */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true
            }}
            variants={fadeUp}>
            
            <div className="bg-white rounded-3xl p-8 shadow-soft border border-champagne/20">
              <div className="flex items-center gap-3 mb-6">
                <Bed className="text-champagne" size={24} />
                <h2 className="text-2xl font-serif text-charcoal">
                  Where to Stay
                </h2>
              </div>

              <div className="space-y-6">
                {mockAccommodations.map((hotel) =>
                <div
                  key={hotel.id}
                  className="border-b border-champagne/10 last:border-0 pb-6 last:pb-0">
                  
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-medium text-charcoal">
                        {hotel.name}
                      </h3>
                      <span className="text-champagne-dark font-medium">
                        {hotel.priceRange}
                      </span>
                    </div>
                    <p className="text-xs text-champagne uppercase tracking-wider mb-2">
                      {hotel.distance}
                    </p>
                    <p className="text-sm text-muted mb-3">
                      {hotel.description}
                    </p>
                    <a
                    href={hotel.link}
                    className="text-sm text-charcoal underline underline-offset-4 hover:text-champagne transition-colors">
                    
                      Book with Group Rate
                    </a>
                  </div>
                )}
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </div>);

}