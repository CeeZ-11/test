import React, { Children } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Clock, MapPin, Calendar, ArrowRight } from 'lucide-react';
import { CountdownTimer } from '../components/CountdownTimer';
import { mockSchedule } from '../utils/mockData';
export function Landing() {
  const weddingDate = '2025-10-18T16:00:00';
  const fadeUp = {
    hidden: {
      opacity: 0,
      y: 30
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut'
      }
    }
  };
  const staggerContainer = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
            'url("https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80")'
          }}>
          
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-cream-light/90" />
        </div>

        <div className="relative z-10 text-center px-6 w-full max-w-4xl mx-auto mt-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-6">
            
            <motion.p
              variants={fadeUp}
              className="text-white/90 tracking-[0.3em] uppercase text-sm md:text-base font-medium">
              
              We are getting married
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="text-6xl md:text-8xl lg:text-9xl font-serif text-white drop-shadow-lg">
              
              Sarah{' '}
              <span className="font-accent text-champagne-light italic">&</span>{' '}
              James
            </motion.h1>

            <motion.div
              variants={fadeUp}
              className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-white/90 font-medium text-lg md:text-xl mt-8">
              
              <div className="flex items-center gap-2">
                <Calendar size={20} className="text-champagne-light" />
                <span>October 18, 2025</span>
              </div>
              <div className="hidden md:block w-1.5 h-1.5 rounded-full bg-champagne-light" />
              <div className="flex items-center gap-2">
                <MapPin size={20} className="text-champagne-light" />
                <span>The Grand Estate, Napa Valley</span>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="pt-12 pb-8">
              <CountdownTimer targetDate={weddingDate} />
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
              
              <Link
                to="/rsvp"
                className="w-full sm:w-auto px-8 py-4 bg-champagne hover:bg-champagne-dark text-white rounded-full font-medium tracking-wide transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2">
                
                RSVP Now <ArrowRight size={18} />
              </Link>
              <Link
                to="/details"
                className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-full font-medium tracking-wide transition-all flex items-center justify-center">
                
                View Details
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-24 px-6 bg-cream-light">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              margin: '-100px'
            }}
            variants={fadeUp}
            className="text-center mb-16">
            
            <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-4">
              Our Story
            </h2>
            <div className="w-24 h-0.5 bg-champagne mx-auto" />
          </motion.div>

          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-champagne/30 before:to-transparent">
            {[
            {
              year: '2018',
              title: 'First Met',
              desc: "At a mutual friend's summer barbecue. We talked for hours about our shared love for vintage records."
            },
            {
              year: '2019',
              title: 'First Date',
              desc: 'A rainy evening at a cozy Italian restaurant in the city, followed by a walk under one umbrella.'
            },
            {
              year: '2023',
              title: 'The Proposal',
              desc: 'A surprise weekend trip to the coast. James proposed at sunset on the cliffs of Big Sur.'
            },
            {
              year: '2025',
              title: 'The Wedding',
              desc: "We can't wait to celebrate the beginning of our next chapter with all of our favorite people."
            }].
            map((item, index) =>
            <motion.div
              key={item.year}
              initial={{
                opacity: 0,
                y: 20
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: index * 0.2
              }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-cream-light bg-champagne text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <Heart
                  size={16}
                  className={index === 3 ? 'fill-current' : ''} />
                
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-white shadow-soft border border-champagne/10">
                  <span className="font-accent italic text-champagne text-xl">
                    {item.year}
                  </span>
                  <h3 className="font-serif text-2xl text-charcoal mt-1 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Event Schedule Preview */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true
            }}
            variants={fadeUp}
            className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            
            <div>
              <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-4">
                The Details
              </h2>
              <div className="w-24 h-0.5 bg-champagne" />
            </div>
            <Link
              to="/details"
              className="text-champagne hover:text-champagne-dark font-medium flex items-center gap-2 transition-colors">
              
              View Full Schedule <ArrowRight size={16} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockSchedule.map((event, index) =>
            <motion.div
              key={event.id}
              initial={{
                opacity: 0,
                y: 20
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: index * 0.1
              }}
              className="bg-cream-light p-8 rounded-3xl text-center hover:shadow-soft transition-shadow border border-transparent hover:border-champagne/20">
              
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-6 text-champagne shadow-sm">
                  <Clock size={20} />
                </div>
                <h3 className="font-serif text-xl text-charcoal mb-2">
                  {event.title}
                </h3>
                <p className="font-accent italic text-champagne mb-4">
                  {event.time}
                </p>
                <p className="text-muted text-sm leading-relaxed">
                  {event.description}
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Dress Code & Gallery Preview */}
      <section className="py-24 px-6 bg-cream-light">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{
              opacity: 0,
              x: -30
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            className="bg-white p-10 md:p-16 rounded-[2.5rem] shadow-soft border border-champagne/10 text-center">
            
            <h2 className="text-3xl font-serif text-charcoal mb-2">
              Dress Code
            </h2>
            <p className="font-accent italic text-2xl text-champagne mb-8">
              Black Tie Optional
            </p>
            <p className="text-muted leading-relaxed mb-8">
              We ask that men wear a tuxedo or a dark suit and tie, and women
              wear an evening gown or midi-length cocktail dress.
            </p>
            <div className="flex justify-center gap-4">
              <div
                className="w-10 h-10 rounded-full bg-charcoal shadow-sm"
                title="Charcoal" />
              
              <div
                className="w-10 h-10 rounded-full bg-champagne shadow-sm"
                title="Champagne" />
              
              <div
                className="w-10 h-10 rounded-full bg-blush-dark shadow-sm"
                title="Blush" />
              
              <div
                className="w-10 h-10 rounded-full bg-accent-sage shadow-sm"
                title="Sage" />
              
            </div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              x: 30
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            className="grid grid-cols-2 gap-4">
            
            <img
              src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=400&h=500"
              alt="Wedding"
              className="rounded-2xl w-full h-64 object-cover mt-8 shadow-soft" />
            
            <img
              src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=400&h=500"
              alt="Wedding rings"
              className="rounded-2xl w-full h-64 object-cover shadow-soft" />
            
            <div className="col-span-2 text-center mt-4">
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 text-charcoal hover:text-champagne font-medium transition-colors">
                
                View Photo Gallery <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>);

}