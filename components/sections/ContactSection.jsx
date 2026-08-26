"use client"

import { motion } from 'framer-motion'

export default function ContactSection() {
  return (
    <section id="contact" className="relative w-full bg-[#030712] py-20 px-8 flex flex-col items-center">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#fb923c] to-transparent opacity-50" />
      
      <div className="max-w-[600px] w-full mx-auto flex flex-col items-center text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="font-mono text-accent-blue text-sm mb-4">
            {'// contact'}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Let&apos;s Build Something
          </h2>
          <p className="text-[#94a3b8] text-[1rem] mb-10">
            Open to internships, freelance work, and collabs.
          </p>
        </motion.div>

        {/* EMAIL CARD */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="w-full"
        >
          <div 
            onClick={() => window.location.href = 'mailto:tarshitgupta03@gmail.com'}
            className="w-full flex items-center gap-4 px-8 py-6 rounded-2xl cursor-pointer transition-all duration-300 group"
            style={{
              background: 'rgba(251,146,60,0.06)',
              border: '1px solid rgba(251,146,60,0.25)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#fb923c';
              e.currentTarget.style.boxShadow = '0 0 30px rgba(251,146,60,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(251,146,60,0.25)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div className="w-12 h-12 rounded-full bg-[#fb923c26] border border-[#fb923c4d] flex items-center justify-center text-xl flex-shrink-0">
              ✉️
            </div>
            <div className="flex flex-col items-start flex-1 text-left">
              <span className="text-[#94a3b8] text-[0.85rem] mb-1">Drop me an email</span>
              <span className="text-white text-[1.1rem] font-semibold break-all">heytarshitgupta@gmail.com</span>
            </div>
            <div className="text-[#fb923c] opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0 duration-300">
              →
            </div>
          </div>
        </motion.div>

        {/* SOCIAL ROW */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 flex flex-col items-center"
        >
          <span className="text-[#94a3b8] text-[0.85rem] mb-4">or find me on</span>
          <div className="flex items-center gap-4">
            {/* GitHub */}
            <a 
              href="https://github.com/heytarshitgupta" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-[52px] h-[52px] rounded-full border flex items-center justify-center text-[#94a3b8] transition-all duration-300 group"
              style={{ borderColor: 'rgba(255,255,255,0.15)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#38bdf8';
                e.currentTarget.style.color = '#38bdf8';
                e.currentTarget.style.boxShadow = '0 0 12px rgba(56,189,248,0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)';
                e.currentTarget.style.color = '#94a3b8';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            </a>
            {/* LinkedIn */}
            <a 
              href="https://www.linkedin.com/in/tarshit-gupta-3850862b4/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-[52px] h-[52px] rounded-full border flex items-center justify-center text-[#94a3b8] transition-all duration-300 group"
              style={{ borderColor: 'rgba(255,255,255,0.15)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#38bdf8';
                e.currentTarget.style.color = '#38bdf8';
                e.currentTarget.style.boxShadow = '0 0 12px rgba(56,189,248,0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)';
                e.currentTarget.style.color = '#94a3b8';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            {/* Instagram */}
            <a 
              href="https://www.instagram.com/guptatarshit/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-[52px] h-[52px] rounded-full border flex items-center justify-center text-[#94a3b8] transition-all duration-300 group"
              style={{ borderColor: 'rgba(255,255,255,0.15)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#38bdf8';
                e.currentTarget.style.color = '#38bdf8';
                e.currentTarget.style.boxShadow = '0 0 12px rgba(56,189,248,0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)';
                e.currentTarget.style.color = '#94a3b8';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
          </div>
        </motion.div>

        {/* AVAILABILITY BADGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex items-center justify-center gap-3 px-6 py-2 rounded-full"
          style={{
            background: 'rgba(34,197,94,0.08)',
            border: '1px solid rgba(34,197,94,0.25)',
            color: '#22c55e'
          }}
        >
          <div className="relative flex items-center justify-center w-2.5 h-2.5">
            <div className="absolute w-full h-full rounded-full bg-[#22c55e]" />
            <div className="absolute w-full h-full rounded-full bg-[#22c55e] animate-ping opacity-75" />
          </div>
          <span className="text-[0.85rem] font-medium">Available for opportunities</span>
        </motion.div>
      </div>
    </section>
  )
}
