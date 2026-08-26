"use client"

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      
      // Determine active section (basic implementation)
      const sections = ['about', 'projects', 'skills', 'gallery', 'certifications', 'shipping', 'contact']
      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top >= 0 && rect.top <= window.innerHeight / 2) {
            setActiveSection(section)
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    setMobileMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const navLinks = [
    { name: 'About', id: 'about' },
    { name: 'Projects', id: 'projects' },
    { name: 'Skills', id: 'skills' },
    { name: 'DSA', id: 'dsa' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Certifications', id: 'certifications' },
    { name: 'Contact', id: 'contact' },
  ]

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${
          scrolled ? 'bg-[#030712d9] backdrop-blur-[20px] border-b border-white/5' : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-8 py-4 flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="cursor-pointer text-white text-2xl font-bold flex items-baseline hover:text-[#38bdf8] transition-colors"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            T<span className="text-[#38bdf8]">.</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <div 
                key={link.name}
                onClick={() => scrollTo(link.id)}
                className="relative cursor-pointer text-[0.88rem] transition-colors hover:text-white"
                style={{ color: activeSection === link.id ? '#38bdf8' : '#94a3b8' }}
              >
                {link.name}
                {activeSection === link.id && (
                  <motion.div 
                    layoutId="activeDot"
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#38bdf8]" 
                  />
                )}
              </div>
            ))}
          </div>

          {/* Desktop Hire Me */}
          <a
            href="mailto:heytarshitgupta@gmail.com"
            onClick={(e) => { e.preventDefault(); scrollTo('contact'); }}
            className="hidden md:block bg-[#38bdf8] text-[#030712] rounded-full px-5 py-2 text-[0.85rem] font-semibold hover:opacity-85 hover:scale-105 transition-all"
          >
            Hire Me
          </a>

          {/* Mobile Hamburger */}
          <button 
            className="md:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(true)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {mobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </>
              ) : (
                <>
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 z-[199] md:hidden"
            />
            <motion.div 
              initial={{ x: 300 }}
              animate={{ x: 0 }}
              exit={{ x: 300 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 w-[75vw] max-w-[300px] h-full bg-[#0d1117] border-l border-white/10 z-[200] flex flex-col md:hidden"
            >
              <div className="p-6 flex justify-between items-center border-b border-white/5">
                <div className="text-white text-2xl font-bold" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                  T<span className="text-[#38bdf8]">.</span>
                </div>
                <button onClick={() => setMobileMenuOpen(false)} className="text-white p-2">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>
              
              <div className="flex flex-col py-4 flex-1">
                {navLinks.map(link => (
                  <div 
                    key={link.name}
                    onClick={() => scrollTo(link.id)}
                    className="px-8 py-4 text-[1.1rem] text-white border-b border-white/5"
                  >
                    {link.name}
                  </div>
                ))}
                <div className="mt-auto p-6">
                  <a
                    href="mailto:heytarshitgupta@gmail.com"
                    onClick={(e) => { e.preventDefault(); scrollTo('contact'); }}
                    className="block w-full text-center bg-[#38bdf8] text-[#030712] rounded-full px-5 py-3 text-[1rem] font-semibold"
                  >
                    Hire Me
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
