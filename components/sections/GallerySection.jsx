"use client"

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const galleryItems = [
  {
    id: 1,
    image: "/gallery/photo1.jpg",
    caption: "Add your caption here",
    rotation: "-3deg"
  },
  {
    id: 2,
    image: "/gallery/photo2.jpg",
    caption: "Add your caption here",
    rotation: "2deg"
  },
  {
    id: 3,
    image: "/gallery/photo3.jpg",
    caption: "Add your caption here",
    rotation: "-1.5deg"
  },
  {
    id: 4,
    image: "/gallery/photo4.jpg",
    caption: "Add your caption here",
    rotation: "3.5deg"
  }
]

export default function GallerySection() {
  const [selectedPhoto, setSelectedPhoto] = useState(null)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)
  
  const scrollRef = useRef(null)

  // Handle escape key to close lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedPhoto(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Drag to scroll logic
  const handleMouseDown = (e) => {
    if (!scrollRef.current) return
    setIsDragging(true)
    setStartX(e.pageX - scrollRef.current.offsetLeft)
    setScrollLeft(scrollRef.current.scrollLeft)
  }

  const handleMouseLeave = () => {
    setIsDragging(false)
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleMouseMove = (e) => {
    if (!isDragging || !scrollRef.current) return
    e.preventDefault()
    const x = e.pageX - scrollRef.current.offsetLeft
    const walk = (x - startX) * 1.5 // Scroll-fast
    scrollRef.current.scrollLeft = scrollLeft - walk
  }

  const handlePhotoClick = (item, e) => {
    // Basic click handler. 
    // In a production app, we might prevent click if distance dragged > threshold.
    setSelectedPhoto(item)
  }

  return (
    <section className="relative w-full bg-[#030712] pt-20 pb-12 overflow-hidden flex flex-col items-center">
      {/* Subtle top border gradient */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent-blue to-transparent opacity-50" />
      
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center z-10 w-full px-8"
      >
        <div className="font-mono text-accent-blue text-sm mb-4">
          // life beyond code
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          A Glimpse Into My World
        </h2>
        <p className="text-[#94a3b8] text-[0.85rem]">
          Drag to explore →
        </p>
      </motion.div>

      {/* Horizontal Scroll Gallery */}
      <div 
        ref={scrollRef}
        className="w-full overflow-x-auto overflow-y-visible cursor-grab active:cursor-grabbing no-scrollbar mt-4"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
      >
        {/* Style block for hiding webkit scrollbar specifically */}
        <style dangerouslySetInnerHTML={{__html: `
          .no-scrollbar::-webkit-scrollbar {
            display: none;
          }
        `}} />
        
        <div className="flex items-center gap-10 py-12 px-16 min-w-max w-max mx-auto">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              onClick={(e) => handlePhotoClick(item, e)}
              className="relative flex-shrink-0 group transition-all duration-300 ease-out"
              style={{
                width: '220px',
                backgroundColor: '#f8f4ef',
                padding: '12px 12px 40px 12px',
                borderRadius: '4px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.5), 0 2px 8px rgba(0,0,0,0.3)',
                transform: `rotate(${item.rotation})`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = `rotate(0deg) scale(1.05) translateY(-8px)`;
                e.currentTarget.style.boxShadow = `0 20px 60px rgba(0,0,0,0.6)`;
                e.currentTarget.style.zIndex = '10';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = `rotate(${item.rotation})`;
                e.currentTarget.style.boxShadow = `0 8px 32px rgba(0,0,0,0.5), 0 2px 8px rgba(0,0,0,0.3)`;
                e.currentTarget.style.zIndex = '1';
              }}
            >
              <div className="w-full aspect-square bg-[#2a2a2a] relative overflow-hidden flex items-center justify-center pointer-events-none">
                {/* Fallback emoji behind the image */}
                <span className="absolute text-4xl">📷</span>
                <img 
                  src={item.image} 
                  alt={item.caption}
                  className="w-full h-full object-cover relative z-10"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'; // Hide broken image to show emoji
                  }}
                  draggable={false}
                />
              </div>
              <p 
                className="text-[#444] text-center mt-2 px-1 overflow-hidden pointer-events-none"
                style={{
                  fontFamily: 'var(--font-caveat), cursive',
                  fontSize: '1rem',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  lineHeight: '1.2'
                }}
              >
                {item.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="text-center mt-6 z-10">
        <p className="text-[#475569] text-[0.75rem]">
          📷 Photos load from /public/gallery/ — drop your images there
        </p>
      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-[1000] bg-black/95 flex flex-col items-center justify-center p-4"
          >
            <button 
              className="fixed top-8 right-8 w-11 h-11 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center text-xl transition-colors z-[1010]"
              onClick={(e) => {
                e.stopPropagation()
                setSelectedPhoto(null)
              }}
            >
              ✕
            </button>
            
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative max-w-[80vw] max-h-[80vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()} // Prevent click inside from closing
            >
              <img 
                src={selectedPhoto.image} 
                alt={selectedPhoto.caption}
                className="max-w-[80vw] max-h-[75vh] object-contain shadow-2xl rounded-sm"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <p 
                className="text-white text-center mt-4 tracking-wide"
                style={{ fontFamily: 'var(--font-caveat), cursive', fontSize: '1.2rem' }}
              >
                {selectedPhoto.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  )
}
