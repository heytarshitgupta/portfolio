"use client"

import { motion } from 'framer-motion'

const activeProjects = [
  {
    id: 1,
    name: "HostelHive",
    description: "Flutter + Supabase hostel marketplace app",
    status: "In Progress",
    progress: 70,
    color: "#38bdf8",
    tags: ["Flutter", "Supabase", "Dart"],
    lastUpdated: "Active"
  },
  {
    id: 2,
    name: "SafeCircle",
    description: "Personal safety app with real-time location tracking",
    status: "In Progress",
    progress: 55,
    color: "#a78bfa",
    tags: ["Flutter", "Supabase", "Maps"],
    lastUpdated: "Active"
  },
  {
    id: 3,
    name: "VakalatNama",
    description: "AI-powered legal drafting tool for advocates",
    status: "Beta",
    progress: 85,
    color: "#34d399",
    tags: ["Next.js", "AI", "Node.js"],
    lastUpdated: "Active"
  }
]

const techFocus = [
  { label: "Three.js", level: 60, color: "#fb923c" },
  { label: "Flutter", level: 85, color: "#38bdf8" },
  { label: "Next.js", level: 80, color: "#a78bfa" },
  { label: "Python / AI", level: 65, color: "#34d399" },
  { label: "Node.js", level: 75, color: "#fbbf24" }
]

export default function ShippingSection() {
  return (
    <section id="shipping" className="relative w-full bg-[#030712] py-20 overflow-hidden flex flex-col items-center">
      {/* Subtle top border gradient */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#22c55e] to-transparent opacity-50" />
      
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center z-10 w-full px-8 mb-12"
      >
        <div className="font-mono text-accent-blue text-sm mb-4">
          {'// currently shipping'}
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          What I&apos;m Building Now
        </h2>
        <p className="text-[#94a3b8] text-sm">
          Real-time look at my active work
        </p>
      </motion.div>

      {/* Dashboard Grid Container */}
      <div className="w-full max-w-[1200px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        
        {/* LEFT COLUMN — Live Status + Active Projects */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, staggerChildren: 0.1 }}
          className="flex flex-col gap-3 md:col-span-1 lg:col-span-1"
        >
          {/* TOP STATUS BAR CARD */}
          <div 
            className="flex items-center justify-between px-6 py-5 rounded-2xl"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)'
            }}
          >
            <div className="flex items-center gap-4">
              {/* Pulsing green dot */}
              <div className="relative flex items-center justify-center w-2.5 h-2.5">
                <div 
                  className="absolute w-full h-full rounded-full bg-[#22c55e]"
                  style={{ boxShadow: '0 0 8px #22c55e' }}
                />
                <div 
                  className="absolute w-full h-full rounded-full bg-[#22c55e] animate-ping opacity-75"
                  style={{ animationDuration: '1.5s' }}
                />
              </div>
              <span className="text-white font-semibold">Currently Shipping</span>
            </div>
            <div 
              className="rounded-full px-3 py-1 text-[0.75rem] font-medium"
              style={{
                background: 'rgba(34,197,94,0.15)',
                color: '#22c55e'
              }}
            >
              {activeProjects.length} Active
            </div>
          </div>

          {/* ACTIVE PROJECT CARDS */}
          {activeProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="p-5 rounded-xl flex flex-col relative overflow-hidden"
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderLeft: `3px solid ${project.color}`,
              }}
            >
              <div className="flex justify-between items-start mb-1">
                <h3 className="text-white font-semibold text-[1rem]">{project.name}</h3>
                <div 
                  className="rounded-full px-2.5 py-0.5 text-[0.72rem] font-medium"
                  style={{
                    background: project.status === 'In Progress' ? 'rgba(251,146,60,0.15)' : 'rgba(52,211,153,0.15)',
                    color: project.status === 'In Progress' ? '#fb923c' : '#34d399'
                  }}
                >
                  {project.status}
                </div>
              </div>
              
              <p className="text-[#94a3b8] text-[0.82rem] mb-3">
                {project.description}
              </p>

              {/* Progress Bar */}
              <div className="mt-2">
                <div className="flex justify-between items-center mb-1.5 text-[0.7rem] text-[#94a3b8] font-medium">
                  <span>Progress</span>
                  <span>{project.progress}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${project.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut", delay: index * 0.15 }}
                    className="h-full rounded-full"
                    style={{ background: project.color }}
                  />
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-4">
                {project.tags.map(tag => (
                  <span 
                    key={tag} 
                    className="text-[0.7rem] px-2 py-0.5 rounded-full"
                    style={{
                      background: `${project.color}1a`,
                      color: project.color,
                      border: `1px solid ${project.color}40`
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CENTER COLUMN — GitHub Contribution Graph */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col gap-6 md:col-span-1 lg:col-span-1"
        >
          <div 
            className="p-6 rounded-2xl h-full flex flex-col"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)'
            }}
          >
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                </svg>
                <span className="text-white font-semibold">GitHub Activity</span>
              </div>
              <span className="text-[#94a3b8] font-mono text-[0.8rem]">
                @heytarshitgupta
              </span>
            </div>

            <div className="w-full flex-1 flex flex-col justify-center items-center overflow-hidden mb-6">
              {/* Replace tarshitgupta with actual GitHub username below */}
              <img
                src="https://ghchart.rshah.org/38bdf8/heytarshitgupta"
                alt="GitHub Contribution Chart"
                style={{ width: '100%', borderRadius: '8px', opacity: 0.85, objectFit: 'contain' }}
              />
            </div>

            <div className="flex justify-center gap-3 mt-auto">
              {['⭐ Stars', '🍴 Forks', '📦 Repos'].map((stat) => (
                <div 
                  key={stat}
                  className="rounded-full px-3.5 py-1.5 text-[0.78rem] text-[#94a3b8] flex items-center gap-1.5"
                  style={{ background: 'rgba(255,255,255,0.04)' }}
                >
                  <span>{stat}</span>
                  <span className="text-white font-semibold">—</span>
                </div>
              ))}
            </div>

            <p className="text-center text-[#475569] text-[0.65rem] mt-5">
              Update your GitHub username in ShippingSection.jsx
            </p>
          </div>
        </motion.div>

        {/* RIGHT COLUMN — Current Tech Focus */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex flex-col gap-6 md:col-span-2 lg:col-span-1"
        >
          <div 
            className="p-6 rounded-2xl flex-1 flex flex-col"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)'
            }}
          >
            <div className="mb-6">
              <h3 className="text-white font-semibold text-lg flex items-center gap-2">
                <span>🎯</span> Current Focus
              </h3>
              <p className="text-[#94a3b8] text-[0.8rem] mt-1">
                Skills I&apos;m leveling up
              </p>
            </div>

            <div className="flex flex-col gap-5 flex-1 justify-center">
              {techFocus.map((item, index) => (
                <div key={item.label}>
                  <div className="flex justify-between items-center mb-1.5 text-[0.75rem] font-medium">
                    <span style={{ color: item.color }}>{item.label}</span>
                    <span className="text-[#94a3b8]">{item.level}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.1 }}
                      className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, ${item.color}, ${item.color}99)` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* QUOTE CARD */}
            <div 
              className="mt-8 p-4 rounded-r-xl relative"
              style={{
                background: 'rgba(255,255,255,0.02)',
                borderLeft: '3px solid #38bdf8'
              }}
            >
              <p className="text-[#94a3b8] italic text-[0.88rem] leading-relaxed">
                &quot;Learning by shipping real things, not just tutorials.&quot;
              </p>
              <p className="text-[#64748b] text-[0.75rem] font-medium mt-2 text-right">
                — Tarshit
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
