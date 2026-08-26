"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ConstellationScene from '../three/ConstellationScene'
import { projects } from '@/data/projects'

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section className="relative w-full min-h-screen bg-[#030712] py-24 overflow-hidden flex flex-col">
      <div className="max-w-7xl mx-auto px-8 w-full z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="font-mono text-accent-blue text-sm mb-4">
            // projects
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Things I've Built
          </h2>
          <p className="text-[#94a3b8] text-lg">
            Click any node to explore the project
          </p>
        </motion.div>
      </div>

      {/* 3D Constellation (Desktop) */}
      <div className="hidden md:block w-full flex-1 relative mt-8 z-0">
        <ConstellationScene onSelectProject={setSelectedProject} />
      </div>

      {/* Mobile Project Cards */}
      <div className="md:hidden max-w-lg mx-auto px-6 w-full mt-12 space-y-6 z-10">
        {projects.map((project) => (
          <div 
            key={project.id}
            className="bg-white/5 backdrop-blur-md rounded-xl p-6 relative overflow-hidden"
            style={{ borderLeft: `4px solid ${project.color}` }}
          >
            <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
            <p className="text-[#94a3b8] text-sm mb-4">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tags.map(tag => (
                <span key={tag} className="text-xs bg-accent-blue/10 text-accent-blue px-2 py-1 rounded-full border border-accent-blue/20">
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex gap-4">
              <a href={project.github} className="text-sm text-accent-blue font-medium hover:underline">GitHub →</a>
              <a href={project.live} className="text-sm text-white font-medium hover:underline">Live Demo →</a>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Sliding Project Panel */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ x: 340 }}
            animate={{ x: 0 }}
            exit={{ x: 340 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="hidden md:block fixed right-0 top-0 w-[340px] h-full z-50 p-8 shadow-2xl"
            style={{ 
              backgroundColor: 'rgba(3, 7, 18, 0.95)',
              borderLeft: '1px solid rgba(56,189,248,0.2)',
              backdropFilter: 'blur(20px)'
            }}
          >
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 text-[#94a3b8] hover:text-white transition-colors text-xl"
            >
              ✕
            </button>

            <div className="mt-16 flex flex-col h-full">
              <div className="flex items-center gap-3 mb-4">
                <div 
                  className="w-3 h-3 rounded-full flex-shrink-0" 
                  style={{ backgroundColor: selectedProject.color, boxShadow: `0 0 10px ${selectedProject.color}` }}
                />
                <h3 className="text-3xl font-bold text-white leading-tight">
                  {selectedProject.title}
                </h3>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {selectedProject.tags.map(tag => (
                  <span 
                    key={tag} 
                    className="text-xs bg-accent-blue/10 text-accent-blue px-3 py-1 rounded-full border border-accent-blue/25"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-[#94a3b8] text-base leading-relaxed mb-10">
                {selectedProject.description}
              </p>

              <div className="flex flex-col gap-4 mt-auto pb-16">
                <a 
                  href={selectedProject.github} 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-full text-center py-3 rounded-full border border-accent-blue text-accent-blue font-medium hover:bg-accent-blue/10 transition-colors"
                >
                  GitHub →
                </a>
                <a 
                  href={selectedProject.live} 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-full text-center py-3 rounded-full bg-accent-blue text-[#030712] font-semibold hover:bg-accent-blue/90 transition-colors"
                >
                  Live Demo →
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
