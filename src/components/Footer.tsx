import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail } from 'lucide-react';
export function Footer() {
  return (
    <footer className="bg-white py-12 border-t border-champagne/20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-serif text-charcoal mb-2">
          Sarah & James
        </h2>
        <p className="font-accent text-xl text-champagne italic mb-8">
          October 18, 2025
        </p>

        <div className="flex justify-center space-x-6 mb-8">
          <a
            href="#"
            className="text-charcoal-light hover:text-champagne transition-colors">
            
            <Instagram size={20} />
          </a>
          <a
            href="mailto:hello@sarahandjames.com"
            className="text-charcoal-light hover:text-champagne transition-colors">
            
            <Mail size={20} />
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-4 text-sm text-muted mb-8">
          <Link to="/" className="hover:text-champagne transition-colors">
            Home
          </Link>
          <span>|</span>
          <Link to="/rsvp" className="hover:text-champagne transition-colors">
            RSVP
          </Link>
          <span>|</span>
          <Link
            to="/details"
            className="hover:text-champagne transition-colors">
            
            Details
          </Link>
          <span>|</span>
          <Link
            to="/gallery"
            className="hover:text-champagne transition-colors">
            
            Gallery
          </Link>
        </div>

        <p className="text-xs text-muted/60">
          &copy; {new Date().getFullYear()} Sarah & James. All rights reserved.
        </p>
      </div>
    </footer>);

}