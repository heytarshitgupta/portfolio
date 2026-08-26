"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const certDrawers = [
  {
    id: 1,
    category: "Web Development",
    icon: "🌐",
    color: "#38bdf8",
    certs: [
      {
        title: "Placeholder Certificate",
        issuer: "Issuer Name",
        date: "2024",
        image: "/certs/cert1.jpg",
        credentialId: "XXXX-XXXX"
      }
    ]
  },
  {
    id: 2,
    category: "Mobile Development",
    icon: "📱",
    color: "#a78bfa",
    certs: [
      {
        title: "Placeholder Certificate",
        issuer: "Issuer Name",
        date: "2024",
        image: "/certs/cert2.jpg",
        credentialId: "XXXX-XXXX"
      }
    ]
  },
  {
    id: 3,
    category: "AI & Machine Learning",
    icon: "🤖",
    color: "#34d399",
    certs: [
      {
        title: "Placeholder Certificate",
        issuer: "Issuer Name",
        date: "2024",
        image: "/certs/cert3.jpg",
        credentialId: "XXXX-XXXX"
      }
    ]
  },
  {
    id: 4,
    category: "Cloud & DevOps",
    icon: "☁️",
    color: "#fbbf24",
    certs: [
      {
        title: "Placeholder Certificate",
        issuer: "Issuer Name",
        date: "2024",
        image: "/certs/cert4.jpg",
        credentialId: "XXXX-XXXX"
      }
    ]
  }
]

export default function CertificationsSection() {
  const [openDrawerId, setOpenDrawerId] = useState(null)

  const toggleDrawer = (id) => {
    setOpenDrawerId(openDrawerId === id ? null : id)
  }

  return (
    <section id="certifications" className="relative w-full bg-[#030712] py-20 overflow-hidden flex flex-col items-center">
      {/* Subtle top border gradient */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#a78bfa] to-transparent opacity-50" />
      
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center z-10 w-full px-8 mb-12"
      >
        <div className="font-mono text-accent-blue text-sm mb-4">
          {'// achievements'}
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          My Certifications
        </h2>
        <p className="text-[#94a3b8] text-sm">
          Click a drawer to explore
        </p>
      </motion.div>

      {/* Filing Cabinet Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-[680px] mx-auto px-4 relative z-10"
      >
        <div 
          className="p-6 rounded-2xl"
          style={{
            background: 'linear-gradient(145deg, #1e2530, #151a22)',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 25px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)'
          }}
        >
          {/* Cabinet top label strip */}
          <div 
            className="flex items-center mb-6 rounded-lg px-6 py-3"
            style={{
              background: 'rgba(255,255,255,0.03)',
              borderBottom: '1px solid rgba(255,255,255,0.05)'
            }}
          >
            <span className="text-[#94a3b8] text-sm font-medium tracking-wide">
              📁 Certifications & Achievements
            </span>
          </div>

          {/* Drawers */}
          <div className="flex flex-col">
            {certDrawers.map((drawer) => {
              const isOpen = openDrawerId === drawer.id
              
              return (
                <div key={drawer.id} className="mb-3 relative group">
                  {/* DRAWER HANDLE */}
                  <div 
                    onClick={() => toggleDrawer(drawer.id)}
                    className="flex justify-between items-center px-6 py-4 min-h-[56px] cursor-pointer transition-all duration-200"
                    style={{
                      background: 'linear-gradient(135deg, #1a2035, #222d42)',
                      border: `1px solid ${isOpen ? `${drawer.color}99` : 'rgba(255,255,255,0.08)'}`,
                      borderRadius: isOpen ? '10px 10px 0 0' : '10px',
                      boxShadow: isOpen ? `0 0 30px ${drawer.color}26` : 'none',
                    }}
                    onMouseEnter={(e) => {
                      if (!isOpen) {
                        e.currentTarget.style.borderColor = `${drawer.color}66`
                        e.currentTarget.style.boxShadow = `0 0 20px ${drawer.color}1a`
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isOpen) {
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                        e.currentTarget.style.boxShadow = 'none'
                      }
                    }}
                  >
                    {/* LEFT content */}
                    <div className="flex items-center">
                      <div 
                        className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{
                          background: `${drawer.color}26`,
                          border: `1px solid ${drawer.color}4d`
                        }}
                      >
                        <span className="text-lg">{drawer.icon}</span>
                      </div>
                      <span className="text-white font-semibold ml-3 select-none">
                        {drawer.category}
                      </span>
                      <div 
                        className="ml-4 rounded-full px-2.5 py-1 text-[0.75rem] font-medium"
                        style={{
                          background: `${drawer.color}1a`,
                          color: drawer.color
                        }}
                      >
                        {drawer.certs.length} certs
                      </div>
                    </div>

                    {/* RIGHT content */}
                    <div className="flex items-center gap-4">
                      {/* Pull bar */}
                      <div 
                        className="hidden sm:flex w-10 h-1.5 rounded-full items-center justify-center relative"
                        style={{ background: 'rgba(255,255,255,0.15)' }}
                      >
                        <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'rgba(255,255,255,0.3)' }} />
                      </div>
                      
                      {/* Chevron */}
                      <svg 
                        width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" 
                        strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                        className="transition-transform duration-300"
                        style={{ 
                          color: drawer.color,
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)'
                        }}
                      >
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </div>
                  </div>

                  {/* DRAWER CONTENT */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div 
                          className="p-6 overflow-x-auto no-scrollbar flex"
                          style={{
                            background: 'rgba(0,0,0,0.3)',
                            border: `1px solid ${drawer.color}33`,
                            borderTop: 'none',
                            borderRadius: '0 0 10px 10px'
                          }}
                        >
                          <style dangerouslySetInnerHTML={{__html: `
                            .no-scrollbar::-webkit-scrollbar { display: none; }
                          `}} />
                          
                          {drawer.certs.map((cert, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.3, delay: 0.08 * index }}
                              className="w-[160px] md:w-[200px] flex-shrink-0 mr-4 relative group transition-transform duration-200"
                              style={{
                                background: 'rgba(255,255,255,0.03)',
                                border: '1px solid rgba(255,255,255,0.08)',
                                borderRadius: '12px',
                                padding: '1rem'
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-4px)'
                                e.currentTarget.style.borderColor = `${drawer.color}80`
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)'
                                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                              }}
                            >
                              {/* Colored top accent bar */}
                              <div 
                                className="h-[3px] w-full rounded-sm mb-3"
                                style={{ background: drawer.color }}
                              />
                              
                              {/* Cert Thumbnail */}
                              <div className="w-full h-[110px] rounded-lg bg-[#1a1f2e] mb-3 overflow-hidden flex items-center justify-center relative">
                                <span className="absolute text-2xl opacity-50">{drawer.icon}</span>
                                <img 
                                  src={cert.image} 
                                  alt={cert.title}
                                  className="w-full h-full object-cover relative z-10"
                                  onError={(e) => e.currentTarget.style.display = 'none'}
                                />
                              </div>

                              <h4 className="text-white text-[0.85rem] font-semibold line-clamp-2 leading-tight">
                                {cert.title}
                              </h4>
                              <p className="text-[#94a3b8] text-[0.75rem] mt-1">
                                {cert.issuer}
                              </p>
                              
                              <div className="mt-3 flex justify-between items-end">
                                <div 
                                  className="rounded-full px-2 py-0.5 text-[0.7rem]"
                                  style={{
                                    background: `${drawer.color}1a`,
                                    color: drawer.color
                                  }}
                                >
                                  {cert.date}
                                </div>
                                <div className="text-[0.65rem] font-mono text-[#64748b]">
                                  ID: {cert.credentialId}
                                </div>
                              </div>

                              {/* Watermark */}
                              <div 
                                className="absolute bottom-2 right-2 font-extrabold text-[0.65rem] tracking-widest pointer-events-none select-none"
                                style={{
                                  color: `${drawer.color}14`,
                                  transform: 'rotate(-20deg)',
                                }}
                              >
                                ✓ VERIFIED
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </motion.div>

      <div className="text-center mt-8 z-10">
        <p className="text-[#475569] text-[0.75rem]">
          🗂 Add your cert images to /public/certs/ and update data in the component
        </p>
      </div>
    </section>
  )
}
