import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Camera, Download, Heart, X } from 'lucide-react';
import { mockPhotos } from '../utils/mockData';
const categories = ['All', 'Ceremony', 'Reception', 'Behind the Scenes'];
export function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const filteredPhotos =
  activeCategory === 'All' ?
  mockPhotos :
  mockPhotos.filter((photo) => photo.category === activeCategory);
  return (
    <div className="min-h-screen pt-32 pb-24 bg-cream-light">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header & Upload CTA */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-serif text-charcoal mb-4">
              Photo Gallery
            </h1>
            <p className="text-muted">
              Relive the magic through the eyes of our guests.
            </p>
          </div>
          <button
            onClick={() => setIsUploadModalOpen(true)}
            className="w-full md:w-auto px-6 py-3 bg-champagne hover:bg-champagne-dark text-white rounded-full font-medium transition-all shadow-md flex items-center justify-center gap-2">
            
            <Camera size={20} /> Share Your Photos
          </button>
        </div>

        {/* Category Filter */}
        <div className="flex overflow-x-auto pb-4 mb-8 gap-2 scrollbar-hide">
          {categories.map((category) =>
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-6 py-2 rounded-full whitespace-nowrap transition-all ${activeCategory === category ? 'bg-charcoal text-white shadow-md' : 'bg-white text-muted hover:bg-champagne/10 border border-champagne/20'}`}>
            
              {category}
            </button>
          )}
        </div>

        {/* Photo Grid (Masonry-ish layout using CSS columns) */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          <AnimatePresence>
            {filteredPhotos.map((photo, index) =>
            <motion.div
              key={photo.id}
              layout
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              exit={{
                opacity: 0,
                scale: 0.9
              }}
              transition={{
                duration: 0.4,
                delay: index * 0.05
              }}
              className="break-inside-avoid relative group cursor-pointer rounded-2xl overflow-hidden shadow-soft"
              onClick={() => setSelectedPhoto(photo.url)}>
              
                <img
                src={photo.url}
                alt={`Wedding ${photo.category}`}
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700" />
              

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-white font-medium text-sm">
                        {photo.author}
                      </p>
                      <p className="text-white/70 text-xs">{photo.category}</p>
                    </div>
                    <button
                    className="w-8 h-8 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      // Mock download
                    }}>
                    
                      <Download size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {filteredPhotos.length === 0 &&
        <div className="text-center py-20">
            <p className="text-muted text-lg">
              No photos in this category yet.
            </p>
          </div>
        }
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto &&
        <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}>
          
            <button
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
            onClick={() => setSelectedPhoto(null)}>
            
              <X size={32} />
            </button>
            <motion.img
            initial={{
              scale: 0.9
            }}
            animate={{
              scale: 1
            }}
            exit={{
              scale: 0.9
            }}
            src={selectedPhoto}
            alt="Enlarged wedding photo"
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()} />
          
          </motion.div>
        }
      </AnimatePresence>

      {/* Upload Modal */}
      <AnimatePresence>
        {isUploadModalOpen &&
        <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          className="fixed inset-0 z-[60] bg-charcoal/40 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsUploadModalOpen(false)}>
          
            <motion.div
            initial={{
              scale: 0.95,
              y: 20
            }}
            animate={{
              scale: 1,
              y: 0
            }}
            exit={{
              scale: 0.95,
              y: 20
            }}
            className="bg-white rounded-3xl p-8 max-w-md w-full shadow-xl relative"
            onClick={(e) => e.stopPropagation()}>
            
              <button
              className="absolute top-6 right-6 text-muted hover:text-charcoal transition-colors"
              onClick={() => setIsUploadModalOpen(false)}>
              
                <X size={24} />
              </button>

              <h2 className="text-2xl font-serif text-charcoal mb-2">
                Share Photos
              </h2>
              <p className="text-muted text-sm mb-6">
                Upload your favorite moments from the day.
              </p>

              <div className="border-2 border-dashed border-champagne/40 rounded-2xl p-8 text-center hover:bg-champagne/5 transition-colors cursor-pointer group mb-6">
                <div className="w-16 h-16 bg-champagne/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Upload size={28} className="text-champagne" />
                </div>
                <p className="font-medium text-charcoal mb-1">
                  Click to browse or drag & drop
                </p>
                <p className="text-xs text-muted">Supports JPG, PNG, HEIC</p>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-1">
                    Your Name
                  </label>
                  <input
                  type="text"
                  placeholder="So we know who to thank!"
                  className="w-full px-4 py-2 rounded-lg border border-champagne/30 focus:border-champagne outline-none" />
                
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-1">
                    Category
                  </label>
                  <select className="w-full px-4 py-2 rounded-lg border border-champagne/30 focus:border-champagne outline-none bg-white">
                    <option>Ceremony</option>
                    <option>Reception</option>
                    <option>Behind the Scenes</option>
                  </select>
                </div>
              </div>

              <button
              className="w-full py-3 bg-charcoal hover:bg-charcoal-light text-white rounded-xl font-medium transition-colors"
              onClick={() => {
                // Mock upload
                setIsUploadModalOpen(false);
              }}>
              
                Upload Photos
              </button>
            </motion.div>
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}