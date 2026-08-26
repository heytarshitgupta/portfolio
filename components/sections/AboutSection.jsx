"use client"

import { motion } from 'framer-motion'

const cards = [
  {
    title: "CS @ Chitkara",
    subtitle: "B.E. Computer Science & Engineering",
    icon: "🎓"
  },
  {
    title: "1+ Year Building",
    subtitle: "Full-stack & cross-platform products",
    icon: "💻"
  },
  {
    title: "3 Years Lifting",
    subtitle: "Fitness + discipline outside code",
    icon: "🏋️"
  },
  {
    title: "Punjab, India",
    subtitle: "Open to remote & freelance work",
    icon: "📍"
  }
]

const stack = [
  "Flutter", "Dart", "Next.js", "Vue.js", "Node.js", "Supabase", "Python", "MongoDB", "Three.js"
]

export default function AboutSection() {
  return (
    <section id="about" className="relative w-full bg-[#030712] py-24 overflow-hidden">
      {/* Subtle top border gradient */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent-blue to-transparent opacity-50" />
      
      <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* LEFT SIDE - Bio Text */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex-1"
          >
            <div className="font-mono text-accent-blue text-sm mb-4">
              {'// about me'}
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              More Than Just Code
            </h2>
            
            <div className="space-y-6 text-[#94a3b8] text-base leading-[1.8]">
              <p>
                I&apos;m Tarshit, a Computer Science student at Chitkara University, Punjab. 
                I&apos;ve been building full-stack and cross-platform products since early 2025 — 
                learning by shipping real things, not just tutorials.
              </p>
              <p>
                I work across Flutter, Next.js, Vue, Node.js, and Python — whatever the 
                problem needs. I&apos;ve delivered freelance client websites and built products 
                like SafeCircle, VakalatNama, MeriMaa, and HostelHive from scratch.
              </p>
              <p>
                Outside of code — I&apos;m into fitness (3 years of lifting), love pranks with 
                friends, and believe the best ideas come from real-world problems.
              </p>
            </div>
          </motion.div>

          {/* RIGHT SIDE - 4 Personality/Stats Cards */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {cards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md transition-all duration-300 hover:border-accent-blue hover:shadow-[0_0_20px_rgba(56,189,248,0.15)] flex flex-col justify-center"
              >
                <div className="text-3xl mb-4">{card.icon}</div>
                <h3 className="text-white font-semibold text-lg mb-1">{card.title}</h3>
                <p className="text-[#94a3b8] text-sm leading-relaxed">{card.subtitle}</p>
              </motion.div>
            ))}
          </div>

        </div>

        {/* Bottom Strip - Tech Stack Pills */}
        <div className="mt-24 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[#94a3b8] text-sm mb-6"
          >
            My go-to stack
          </motion.div>
          
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl w-full">
            {stack.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.05 * index }}
                className="bg-accent-blue/10 border border-accent-blue/25 text-accent-blue rounded-full px-5 py-2 text-sm transition-colors duration-300 hover:bg-accent-blue/15 cursor-default"
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
