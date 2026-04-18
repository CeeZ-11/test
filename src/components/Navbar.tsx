import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);
  const navLinks = [
  {
    name: 'Home',
    path: '/'
  },
  {
    name: 'RSVP',
    path: '/rsvp'
  },
  {
    name: 'Details',
    path: '/details'
  },
  {
    name: 'Gallery',
    path: '/gallery'
  }];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-soft py-3' : 'bg-transparent py-5'}`}>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link
          to="/"
          className="text-2xl font-serif text-charcoal tracking-wider">
          
          S <span className="text-champagne font-accent italic mx-1">&</span> J
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) =>
          <Link
            key={link.name}
            to={link.path}
            className={`text-sm tracking-widest uppercase transition-colors hover:text-champagne ${location.pathname === link.path ? 'text-champagne font-medium' : 'text-charcoal-light'}`}>
            
              {link.name}
            </Link>
          )}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-charcoal focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}>
          
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen &&
        <motion.div
          initial={{
            opacity: 0,
            y: -20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            y: -20
          }}
          className="absolute top-full left-0 w-full bg-white shadow-soft py-6 px-6 flex flex-col space-y-4 md:hidden border-t border-champagne/10">
          
            {navLinks.map((link) =>
          <Link
            key={link.name}
            to={link.path}
            className={`text-lg font-serif tracking-wide ${location.pathname === link.path ? 'text-champagne' : 'text-charcoal'}`}>
            
                {link.name}
              </Link>
          )}
          </motion.div>
        }
      </AnimatePresence>
    </header>);

}