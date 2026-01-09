import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function useParticles() {
  const [particles, setParticles] = useState([])
  function spawn(x, y, color){
    const id = Math.random().toString(36).slice(2)
    const count = 8
    const newParticles = Array.from({length: count}).map((_, i) => ({ id: id + i, x, y, color, delay: i * 25 }))
    setParticles(p => [...p, ...newParticles])
    setTimeout(() => {
      setParticles(p => p.filter(pt => pt.id.indexOf(id) === -1))
    }, 900)
  }
  return { particles, spawn }
}

export default function LikeCounter(){
  const [count, setCount] = useState(0)
  const [ripples, setRipples] = useState([])
  const { particles, spawn } = useParticles()

  function handleChange(delta, e){
    setCount(c => c + delta)
    const rect = e.currentTarget.getBoundingClientRect()
    spawn(e.clientX - rect.left, e.clientY - rect.top, delta > 0 ? '#ff6b6b' : '#60a5fa')
    const rippleId = Math.random().toString(36).slice(2)
    setRipples(r => [...r, { id: rippleId, x: e.clientX - rect.left, y: e.clientY - rect.top }])
    setTimeout(() => setRipples(r => r.filter(x => x.id !== rippleId)), 700)
  }

  useEffect(() => {
    // short glow pulse when positive
  }, [count])

  const numberVariants = {
    enter: { opacity: 0, y: -10, scale: 0.92 },
    center: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: 10, scale: 0.92 },
  }

  return (
    <div className="relative select-none">
      <div className="flex items-center justify-center flex-col gap-6">
        <div className="text-center">
          <div className="inline-flex items-baseline gap-3">
            <div className={`px-5 py-3 rounded-full bg-gradient-to-br from-slate-800 to-slate-700 shadow-lg border border-white/10`}>
              <AnimatePresence mode="wait">
                <motion.span
                  key={count}
                  className={`text-6xl font-extrabold text-white count-smooth ${count > 0 ? 'text-green-400' : count < 0 ? 'text-red-400' : 'text-white'}`}
                  variants={numberVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                >
                  {count}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={(e) => handleChange(-1, e)}
            className="relative overflow-hidden inline-flex items-center justify-center w-16 h-16 rounded-xl bg-white/6 border border-white/6 text-white shadow-md hover:scale-[1.03] transition-transform duration-150"
            aria-label="decrement"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
            </svg>
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={(e) => handleChange(1, e)}
            className="relative overflow-hidden inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 border border-white/8 text-white shadow-2xl hover:scale-[1.03] transition-transform duration-150"
            aria-label="increment"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
          </motion.button>
        </div>
      </div>

      {/* Ripples */}
      <div className="pointer-events-none absolute inset-0">
        {ripples.map(r => (
          <span key={r.id} className="ripple" style={{ left: r.x, top: r.y }} />
        ))}

        {particles.map((p, idx) => (
          <span key={p.id} className="particle" style={{ left: p.x + (Math.random()*30-15), top: p.y + (Math.random()*30-15), background: p.color, boxShadow: `0 6px 18px ${p.color}55` }} />
        ))}
      </div>
    </div>
  )
}
