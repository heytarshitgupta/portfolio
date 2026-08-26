"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SolarSystemScene from '../three/SolarSystemScene'

const planetsData = [
  {
    name: "Mobile",
    color: "#38bdf8",
    moons: ["Flutter", "Dart", "Supabase"]
  },
  {
    name: "Web",
    color: "#a78bfa",
    moons: ["Next.js", "Vue.js", "React", "Node.js"]
  },
  {
    name: "AI/ML",
    color: "#34d399",
    moons: ["Python", "Claude API", "Gemini"]
  },
  {
    name: "Backend",
    color: "#fbbf24",
    moons: ["MongoDB", "PostgreSQL", "Express"]
  },
  {
    name: "Tools",
    color: "#f472b6",
    moons: ["Git", "Vercel", "Figma", "ESP32"]
  }
]

export default function SkillsSection() {
  const [openCard, setOpenCard] = useState(null)

  const toggleCard = (name) => {
    setOpenCard(openCard === name ? null : name)
  }

  return (
    <section id="skills" className="relative w-full bg-[#030712] pt-20 pb-12 overflow-hidden flex flex-col">
      <div className="max-w-7xl mx-auto px-8 w-full z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center"
        >
          <div className="font-mono text-accent-blue text-sm mb-4">
            {'// skills'}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My Universe of Skills
          </h2>
          <p className="text-[#94a3b8] text-lg">
            Hover any planet to explore the tech
          </p>
        </motion.div>
      </div>

      {/* 3D Solar System (Desktop) */}
      <div className="hidden md:block w-full h-[650px] relative mt-4 z-0">
        <SolarSystemScene />
      </div>

      {/* Legend Row (Desktop) */}
      <div className="hidden md:flex justify-center flex-wrap gap-8 mt-4 z-10">
        {planetsData.map((planet, index) => (
          <motion.div
            key={planet.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 * index }}
            className="flex items-center gap-2"
          >
            <div 
              className="w-2 h-2 rounded-full" 
              style={{ backgroundColor: planet.color, boxShadow: `0 0 8px ${planet.color}` }}
            />
            <span className="text-[#94a3b8] text-sm">{planet.name}</span>
          </motion.div>
        ))}
      </div>

      {/* Mobile Accordion Cards */}
      <div className="md:hidden max-w-lg mx-auto px-6 w-full mt-12 space-y-4 z-10">
        {planetsData.map((planet, index) => (
          <motion.div
            key={planet.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 * index }}
            className="bg-white/5 backdrop-blur-md rounded-xl overflow-hidden transition-all duration-300 w-full"
            style={{ borderLeft: `4px solid ${planet.color}` }}
          >
            <button 
              onClick={() => toggleCard(planet.name)}
              className="w-full min-h-[48px] px-6 py-4 flex justify-between items-center text-left focus:outline-none"
            >
              <h3 className="text-lg font-bold text-white">{planet.name}</h3>
              <span className="text-[#94a3b8] text-xl font-light">
                {openCard === planet.name ? '−' : '+'}
              </span>
            </button>
            <AnimatePresence>
              {openCard === planet.name && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="px-6 pb-6 flex flex-wrap gap-2 pt-2 border-t border-white/5">
                    {planet.moons.map(moon => (
                      <span 
                        key={moon} 
                        className="text-xs bg-white/10 text-white/90 px-3 py-1 rounded-full border border-white/10"
                      >
                        {moon}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
