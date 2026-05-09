import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Heart, Crown, RefreshCcw, X, Sparkles } from 'lucide-react'
import './App.css'

// Importing your photos
import sis1 from './assets/sis1.jpg'
import sis2 from './assets/sis2.jpg'
import sis3 from './assets/sis3.jpg'
import sis4 from './assets/sis4.jpg'
import sis5 from './assets/sis5.jpg'
import cakeRealImg from './assets/cake-real.png'

const sisterPhotos = [
  { url: sis1, caption: "Pure Happiness 💖" },
  { url: sis2, caption: "Best Memories ✨" },
  { url: sis3, caption: "Sisterly Love 🌸" },
  { url: sis4, caption: "Better Together 👯‍♀️" },
  { url: sis5, caption: "Our Special Bond 💫" }
]

// --- Components ---

const FloatingBackground = () => (
  <div className="fixed-bg">
    {[...Array(20)].map((_, i) => (
      <motion.div
        key={i}
        className="floating-element"
        initial={{ y: '110vh', opacity: 0, x: `${Math.random() * 100}vw` }}
        animate={{ 
          y: '-10vh', 
          opacity: [0, 1, 1, 0],
          rotate: 360 
        }}
        transition={{
          duration: 10 + Math.random() * 10,
          repeat: Infinity,
          delay: Math.random() * 10,
          ease: "linear"
        }}
      >
        <Heart 
          fill={i % 3 === 0 ? "#ff6eb4" : i % 3 === 1 ? "#ffd700" : "#e0a39a"} 
          stroke="none" 
          size={15 + Math.random() * 25} 
        />
      </motion.div>
    ))}
  </div>
)

const Cake = ({ onBlow }) => {
  const [isBlown, setIsBlown] = useState(false)
  const handleBlow = () => {
    if (!isBlown) {
      setIsBlown(true)
      setTimeout(onBlow, 1500)
    }
  }

  return (
    <div className="cake-container" onClick={handleBlow}>
      <svg className="cake-svg" viewBox="0 0 300 300">
        <rect x="50" y="180" width="200" height="60" rx="15" fill="#8b0057" />
        <rect x="65" y="140" width="170" height="40" rx="15" fill="#c026a0" />
        <rect x="80" y="110" width="140" height="35" rx="15" fill="#ff6eb4" />
        <path d="M50 185 Q75 200 100 185 Q125 170 150 185 Q175 200 200 185 Q225 170 250 185" fill="none" stroke="#ffd700" strokeWidth="6" />
        <rect x="145" y="70" width="10" height="40" rx="5" fill="#ffd700" />
        {!isBlown && (
          <motion.path
            d="M150 40 Q160 55 150 70 Q140 55 150 40"
            fill="#ff8c00"
            animate={{ 
              scale: [1, 1.3, 1],
              rotate: [-3, 3, -3],
              opacity: [0.8, 1, 0.8]
            }}
            transition={{ repeat: Infinity, duration: 0.15 }}
          />
        )}
      </svg>
      <p className="cake-instruction mt-4">{isBlown ? "✨ Your wish is on its way... ✨" : "Click the candle to blow it out! 🎂"}</p>
    </div>
  )
}

const Celebration = ({ onRestart }) => {
  const [selectedImg, setSelectedImg] = useState(null)

  useEffect(() => {
    const end = Date.now() + 15 * 1000
    const frame = () => {
      confetti({ particleCount: 3, angle: 60, spread: 60, origin: { x: 0 }, colors: ['#ff6eb4', '#ffd700', '#c026a0'] })
      confetti({ particleCount: 3, angle: 120, spread: 60, origin: { x: 1 }, colors: ['#ff6eb4', '#ffd700', '#c026a0'] })
      if (Date.now() < end) requestAnimationFrame(frame)
    }
    frame()
  }, [])

  return (
    <motion.div className="page active final-page">
      <FloatingBackground />
      
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="z-20 text-center"
      >
        <div className="bday-crown"><Crown size={80} color="#ffd700" /></div>
        <h1 className="bday-title">Happy Birthday Chinni</h1>
        <h2 className="bday-name text-gradient">To My Dearest Hucchhi 💖</h2>
      </motion.div>
      
      <div className="glass-card bday-msg-card z-10">
        <p className="bday-msg">
          "Cheers to another year of you and all the joy you bring to the world! ✨"
        </p>
      </div>

      <div className="gallery-container z-10">
        <h3 className="gallery-title flex items-center justify-center gap-2">
          <Sparkles size={20} color="#ffd700" />
          Click to see our moments
          <Sparkles size={20} color="#ffd700" />
        </h3>
        <div className="gallery">
          {sisterPhotos.map((item, i) => (
            <motion.div 
              key={i} 
              className="gallery-item-wrapper"
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.2 * i, type: 'spring' }}
              whileHover={{ scale: 1.08, rotate: i % 2 === 0 ? 2 : -2 }}
              onClick={() => setSelectedImg(item)}
            >
              <div className="gallery-item-inner">
                <img src={item.url} alt="memory" />
                <div className="photo-overlay">
                  <Heart fill="white" stroke="none" size={24} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImg && (
          <motion.div 
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImg(null)}
          >
            <motion.div 
              className="lightbox-content"
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="close-btn" onClick={() => setSelectedImg(null)}>
                <X size={32} />
              </button>
              <div className="lightbox-img-wrapper">
                <img src={selectedImg.url} alt="full" />
                <div className="lightbox-caption">
                  <p>{selectedImg.caption}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <button className="restart-btn mt-12 z-10" onClick={onRestart}>
        <RefreshCcw size={18} className="inline mr-2" /> Start Over
      </button>
    </motion.div>
  )
}

function App() {
  const [stage, setStage] = useState('landing')
  return (
    <div className="app-container">
      <AnimatePresence mode="wait">
        {stage === 'landing' && (
          <motion.div 
            key="landing" 
            className="page active"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -100 }}
          >
            <FloatingBackground />
            <p className="landing-sub">✨ A special surprise for my dear sister ✨</p>
            <motion.h1 
              className="landing-title"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
            >
              Happy Birthday! Chinni 💖
            </motion.h1>
            <div className="photo-strip">
              {sisterPhotos.slice(0, 3).map((item, i) => (
                <div key={i} className="photo-card">
                  <img src={item.url} alt="sis" />
                </div>
              ))}
            </div>
            <button className="btn-primary" onClick={() => setStage('cake')}>
              Open Your Surprise
            </button>
          </motion.div>
        )}

        {stage === 'cake' && (
          <motion.div key="cake" className="page active dark-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Cake onBlow={() => setStage('celebration')} />
          </motion.div>
        )}

        {stage === 'celebration' && <Celebration key="celebration" onRestart={() => setStage('landing')} />}
      </AnimatePresence>
    </div>
  )
}

export default App
