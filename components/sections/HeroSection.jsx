"use client"

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import HeroScene from '../three/HeroScene'

const roles = [
  "Full Stack Developer",
  "Flutter Developer",
  "AI Enthusiast",
  "Problem Solver"
]

export default function HeroSection() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="hero" className="relative w-full h-screen flex flex-col md:flex-row bg-[#030712] overflow-hidden">
      {/* LEFT SIDE */}
      <div className="w-full h-full flex flex-col justify-center items-center md:items-start text-center md:text-left md:w-[60%] px-8 md:px-16 lg:px-24 z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-[#64748b] text-lg mb-2"
        >
          👋 Hey, I&apos;m
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-[clamp(3rem,10vw,5rem)] md:text-[clamp(4rem,8vw,8rem)] font-bold text-white leading-none tracking-tight"
          style={{ textShadow: "0 0 20px rgba(56, 189, 248, 0.4)" }}
        >
          Tarshit
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="text-2xl md:text-3xl lg:text-4xl mt-4 font-light flex items-center justify-center md:justify-start h-12"
        >
          <span className="text-[#64748b] mr-2">I build</span>
          <div className="relative flex-1 h-full flex items-center justify-center md:justify-start min-w-[200px]">
            <AnimatePresence mode="wait">
              <motion.span
                key={currentRoleIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="text-[#38bdf8] font-medium absolute whitespace-nowrap"
              >
                {roles[currentRoleIndex]}<span className="animate-pulse text-white">_</span>
              </motion.span>
            </AnimatePresence>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-[#64748b] text-lg md:text-xl mt-4 max-w-lg"
        >
          Building products that solve real problems
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="flex flex-col md:flex-row w-full md:w-auto gap-4 mt-8"
        >
          <button 
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full md:w-auto bg-[#38bdf8] text-[#030712] font-semibold py-3 px-8 rounded-full hover:scale-105 transition-transform duration-300"
          >
            View My Work
          </button>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full md:w-auto border border-[#fb923c] text-[#fb923c] font-semibold py-3 px-8 rounded-full hover:scale-105 transition-transform duration-300"
          >
            Contact Me
          </button>
        </motion.div>

        {/* Mobile Glowing Circle Fallback */}
        <div className="block md:hidden mt-12">
          <div 
            className="w-[200px] h-[200px] rounded-full mx-auto"
            style={{
              background: 'radial-gradient(circle, rgba(56,189,248,0.15), transparent)',
              border: '1px solid rgba(56,189,248,0.3)',
              animation: 'pulse-glow 3s infinite'
            }}
          />
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 md:translate-x-0 md:left-16 lg:left-24 flex flex-col items-center text-[#64748b] text-sm animate-bounce cursor-pointer"
        >
          <span>↓ Scroll to explore</span>
        </motion.div>
      </div>

      {/* RIGHT SIDE (3D Canvas) */}
      <div className="hidden md:block absolute right-0 top-0 w-[40%] h-full z-0">
        <HeroScene />
      </div>
    </section>
  )
}
