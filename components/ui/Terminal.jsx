"use client"

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const commands = {
  help: {
    output: `Available commands:
  whoami       → Learn about Tarshit
  skills       → View tech stack
  projects     → List all projects
  contact      → Get contact info
  hire         → Why hire Tarshit
  social       → Social media links
  clear        → Clear terminal
  exit         → Close terminal`,
    color: "#38bdf8"
  },

  whoami: {
    output: `Tarshit — Full Stack Developer
CS Student @ Chitkara University, Punjab, India
Building cross-platform products since 2025
Flutter • Next.js • Vue • Node.js • Python
Learning by shipping real things, not tutorials.`,
    color: "#34d399"
  },

  skills: {
    output: `Mobile    → Flutter, Dart, Supabase
Web       → Next.js, Vue.js, React, Node.js
AI/ML     → Python, Claude API, Gemini
Backend   → MongoDB, PostgreSQL, Express
Tools     → Git, Vercel, Figma, ESP32, Arduino`,
    color: "#a78bfa"
  },

  projects: {
    output: `[1] HostelHive      → Flutter hostel marketplace
[2] VakalatNama     → AI legal drafting tool
[3] SafeCircle      → Personal safety app
[4] MeriMaa         → Mother's Day gift builder
[5] EasyShop        → Full-stack e-commerce
[6] AI Khata Book   → AI account management`,
    color: "#fbbf24"
  },

  contact: {
    output: `Email    → tarshit@example.com
GitHub   → https://github.com/heytarshitgupta
LinkedIn → https://www.linkedin.com/in/tarshit-gupta-3850862b4/
Instagram→ https://www.instagram.com/guptatarshit/
Location → Punjab, India`,
    color: "#38bdf8"
  },

  hire: {
    output: `Why hire Tarshit?
✓ Ships real products, not just side projects
✓ Full-stack across mobile + web + AI
✓ Fast learner — picks up new tech by building
✓ Freelance experience with client delivery
✓ Available for internships & remote work

→ Let's build something together.`,
    color: "#34d399"
  },

  social: {
    output: `GitHub   → https://github.com/heytarshitgupta
LinkedIn → https://www.linkedin.com/in/tarshit-gupta-3850862b4/
Instagram→ https://www.instagram.com/guptatarshit/`,
    color: "#fb923c"
  },

  clear: {
    output: "__CLEAR__",
    color: ""
  },

  exit: {
    output: "__EXIT__",
    color: ""
  }
}

const notFound = (cmd) => ({
  output: `Command not found: "${cmd}". Type "help" to see available commands.`,
  color: "#ef4444"
})

export default function Terminal() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState("")
  const [history, setHistory] = useState([
    {
      type: "system",
      text: `Tarshit's Portfolio Terminal v1.0.0
Type "help" to see available commands.
Press \` or Escape to close.`,
      color: "#38bdf8"
    }
  ])
  const [commandHistory, setCommandHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  
  const inputRef = useRef(null)
  const bottomRef = useRef(null)

  // Global backtick toggle
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === '`') {
        e.preventDefault()
        setIsOpen(prev => !prev)
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  // Auto focus input when terminal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [isOpen])

  // Auto scroll to bottom on new output
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [history, isOpen])

  const handleCommand = (cmd) => {
    const trimmed = cmd.trim().toLowerCase()

    // Add user input to history display
    const newHistory = [
      ...history,
      { type: "input", text: `tarshit@portfolio:~$ ${cmd}` }
    ]

    if (trimmed === "") {
      setHistory(newHistory)
      setInput("")
      return
    }

    // Save to command history for up/down arrow
    setCommandHistory(prev => [cmd, ...prev])
    setHistoryIndex(-1)

    const result = commands[trimmed] || notFound(trimmed)

    if (result.output === "__CLEAR__") {
      setHistory([])
      setInput("")
      return
    }

    if (result.output === "__EXIT__") {
      setIsOpen(false)
      setInput("")
      return
    }

    setHistory([
      ...newHistory,
      { type: "output", text: result.output, color: result.color }
    ])
    setInput("")
  }

  // Up/Down arrow key navigation through command history
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand(input)
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      const newIndex = Math.min(historyIndex + 1, commandHistory.length - 1)
      if (commandHistory[newIndex] !== undefined) {
        setHistoryIndex(newIndex)
        setInput(commandHistory[newIndex])
      }
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      const newIndex = Math.max(historyIndex - 1, -1)
      setHistoryIndex(newIndex)
      setInput(newIndex === -1 ? "" : commandHistory[newIndex])
    }
  }

  return (
    <>
      {/* Hint Button (always visible on screen) */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        onClick={() => setIsOpen(true)}
        className="hidden md:block fixed bottom-8 right-8 z-[900] bg-[#38bdf814] hover:bg-[#38bdf826] border border-[#38bdf840] rounded-full px-4 py-2 text-[#38bdf8] text-[0.78rem] font-mono transition-colors"
      >
        [ ` ] Open Terminal
      </motion.button>

      {/* Terminal UI */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* BACKDROP */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 z-[998]"
            />

            {/* TERMINAL PANEL */}
            <motion.div
              initial={{ y: 420, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 420, opacity: 0 }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full h-[60vh] md:w-[860px] md:h-[420px] z-[999]"
            >
              {/* TERMINAL WINDOW CHROME */}
              <div className="h-[36px] bg-[#1a1f2e] rounded-t-[20px] md:rounded-t-xl flex items-center justify-between px-4">
                <div className="flex items-center gap-1.5">
                  <button 
                    onClick={() => setIsOpen(false)}
                    className="w-[10px] h-[10px] rounded-full bg-[#ef4444]"
                  />
                  <div className="w-[10px] h-[10px] rounded-full bg-[#fbbf24]" />
                  <div className="w-[10px] h-[10px] rounded-full bg-[#22c55e]" />
                </div>
                <div className="text-[#94a3b8] font-mono text-[0.78rem] ml-6">
                  tarshit@portfolio: ~
                </div>
                <div className="text-[#64748b] font-mono text-[0.7rem]">
                  [ ` ] to toggle
                </div>
              </div>

              {/* TERMINAL BODY */}
              <div 
                className="h-[calc(60vh-36px)] md:h-[calc(420px-36px)] bg-[#0d1117] border border-white/10 border-t-0 rounded-b-[20px] md:rounded-b-xl overflow-y-auto p-4 no-scrollbar font-mono text-[0.75rem] md:text-[0.82rem]"
              >
                <style dangerouslySetInnerHTML={{__html: `
                  .no-scrollbar::-webkit-scrollbar { display: none; }
                `}} />

                {/* HISTORY RENDERING */}
                {history.map((item, i) => (
                  <div key={i}>
                    {item.type === "system" && (
                      <div 
                        className="whitespace-pre-line mb-2 text-[0.8rem]"
                        style={{ color: item.color }}
                      >
                        {item.text}
                      </div>
                    )}
                    {item.type === "input" && (
                      <div className="text-[#e2e8f0] mt-2 mb-[0.1rem]">
                        {item.text}
                      </div>
                    )}
                    {item.type === "output" && (
                      <div 
                        className="whitespace-pre-line mb-3 pl-4 leading-relaxed"
                        style={{ color: item.color, borderLeft: `2px solid ${item.color}33` }}
                      >
                        {item.text}
                      </div>
                    )}
                  </div>
                ))}

                {/* INPUT ROW */}
                <div className="flex items-center mt-2">
                  <span className="text-[#38bdf8] mr-2 flex-shrink-0">
                    tarshit@portfolio:~$
                  </span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="bg-transparent border-none outline-none text-[#e2e8f0] font-mono text-[0.82rem] flex-1 caret-[#38bdf8]"
                    spellCheck={false}
                    autoComplete="off"
                  />
                </div>
                
                <div ref={bottomRef} className="h-4" />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
