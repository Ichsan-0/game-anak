import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Star, RotateCcw } from 'lucide-react';
import AudioManager from '../utils/AudioManager';
import VolumeControl from './VolumeControl';
import { useDragClone, DragClone } from '../utils/dragClone';

// Data planet dengan urutan dari matahari
const planets = [
  { id: 1, name: 'Merkurius', image: '/assets/planet/Merkurius.png', color: '#8C7853', size: 50, orbit: 120 },
  { id: 2, name: 'Venus', image: '/assets/planet/Venus.png', color: '#FFC649', size: 60, orbit: 150 },
  { id: 3, name: 'Bumi', image: '/assets/planet/bumi.png', color: '#4A90E2', size: 65, orbit: 180 },
  { id: 4, name: 'Mars', image: '/assets/planet/mars.png', color: '#E27B58', size: 55, orbit: 210 }, // Using Bumi as placeholder
  { id: 5, name: 'Jupiter', image: '/assets/planet/jupiter.png', color: '#C88B3A', size: 90, orbit: 260 },
  { id: 6, name: 'Saturnus', image: '/assets/planet/saturnus.png', color: '#FAD5A5', size: 85, orbit: 310 },
  { id: 7, name: 'Uranus', image: '/assets/planet/Uranus.png', color: '#4FD0E7', size: 70, orbit: 360 },
  { id: 8, name: 'Neptunus', image: '/assets/planet/Neptunus.png', color: '#4166F5', size: 68, orbit: 410 }
];

export default function PlanetMatchingGame({ onBack }) {
  const [shuffledPlanets, setShuffledPlanets] = useState([]);
  const [matchedPlanets, setMatchedPlanets] = useState({});
  const [score, setScore] = useState(() => {
    const savedScore = localStorage.getItem('planetMatchingGameScore');
    return savedScore ? parseInt(savedScore, 10) : 0;
  });
  const [showSuccess, setShowSuccess] = useState(null);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [draggedPlanet, setDraggedPlanet] = useState(null);
  const [showVideo, setShowVideo] = useState(false);
  
  // Drag clone for mobile
  const { startDrag, updateDrag, endDrag, dragState } = useDragClone();

  useEffect(() => {
    AudioManager.enableAutoMusic();
    // Shuffle planets for display
    const shuffled = [...planets].sort(() => Math.random() - 0.5);
    setShuffledPlanets(shuffled);
  }, []);

  // Save score to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('planetMatchingGameScore', score.toString());
  }, [score]);

  const handleBackClick = () => {
    AudioManager.playClickSound();
    onBack();
  };

  const handleReset = () => {
    const shuffled = [...planets].sort(() => Math.random() - 0.5);
    setShuffledPlanets(shuffled);
    setMatchedPlanets({});
    setScore(0);
    setGameCompleted(false);
    setShowVideo(false);
    AudioManager.playClickSound();
  };

  const handlePlayVideo = () => {
    setShowVideo(true);
    AudioManager.playClickSound();
  };

  const handleCloseVideo = () => {
    setShowVideo(false);
    AudioManager.playClickSound();
  };

  const checkMatch = (planetId, shadowId) => {
    if (planetId === shadowId) {
      // Correct match!
      setMatchedPlanets(prev => ({ ...prev, [planetId]: true }));
      setScore(prev => prev + 100);
      
      const planet = planets.find(p => p.id === planetId);
      setShowSuccess(planet);
      
      AudioManager.playSuccessSound();
      AudioManager.playCorrectVoiceOver(); // Play random voice over
      
      setTimeout(() => setShowSuccess(null), 2000);

      // Check if all planets matched
      const newMatched = { ...matchedPlanets, [planetId]: true };
      if (Object.keys(newMatched).length === planets.length) {
        setTimeout(() => setGameCompleted(true), 2500);
      }
    } else {
      // Wrong match
      AudioManager.playErrorSound();
      AudioManager.playWrongVoiceOver(); // Play random wrong voice over
    }
  };

  // Desktop drag handlers
  const handleDragStart = (e, planet) => {
    setDraggedPlanet(planet);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, shadowPlanet) => {
    e.preventDefault();
    if (draggedPlanet && !matchedPlanets[draggedPlanet.id]) {
      checkMatch(draggedPlanet.id, shadowPlanet.id);
    }
    setDraggedPlanet(null);
  };

  // Mobile touch handlers
  const handleTouchStart = (e, planet) => {
    if (matchedPlanets[planet.id]) return;
    setDraggedPlanet(planet);
    
    const touch = e.touches[0];
    const rect = e.currentTarget.getBoundingClientRect();
    startDrag(
      planet.image,
      touch.clientX,
      touch.clientY,
      rect.width,
      rect.height
    );
  };

  const handleTouchMove = (e) => {
    if (!draggedPlanet) return;
    e.preventDefault();
    
    const touch = e.touches[0];
    updateDrag(touch.clientX, touch.clientY);
  };

  const handleTouchEnd = (e) => {
    if (!draggedPlanet) return;
    
    const touch = e.changedTouches[0];
    const element = document.elementFromPoint(touch.clientX, touch.clientY);
    const dropZone = element?.closest('[data-droppable]');
    
    if (dropZone) {
      const shadowId = parseInt(dropZone.getAttribute('data-planet-id'));
      checkMatch(draggedPlanet.id, shadowId);
    }
    
    setDraggedPlanet(null);
    endDrag();
  };

  // Completion screen with orbiting animation
  if (gameCompleted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-indigo-900 via-purple-900 to-black flex items-center justify-center p-6 relative overflow-hidden">
        {/* Stars background */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(100)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0.2, 1, 0.2],
                scale: [1, 1.5, 1]
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 2
              }}
            />
          ))}
        </div>

        {/* Sun in center */}
        <motion.div
          className="absolute"
          style={{
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 1
          }}
          animate={{
            scale: [1, 1.1, 1],
            rotate: 360
          }}
          transition={{
            scale: { duration: 4, repeat: Infinity },
            rotate: { duration: 20, repeat: Infinity, ease: 'linear' }
          }}
        >
          <div className="relative">
            <img 
              src="/assets/planet/matahari.png" 
              alt="Matahari"
              className="w-32 h-32 drop-shadow-2xl"
            />
            <div className="absolute inset-0 bg-yellow-400 rounded-full blur-2xl opacity-50" />
          </div>
        </motion.div>

        {/* Orbiting planets */}
        {planets.map((planet, index) => (
          <motion.div
            key={planet.id}
            className="absolute"
            style={{
              left: '50%',
              top: '50%',
              zIndex: 10
            }}
            animate={{
              rotate: 360
            }}
            transition={{
              duration: 15 + index * 3,
              repeat: Infinity,
              ease: 'linear'
            }}
          >
            <motion.div
              style={{
                width: planet.orbit,
                height: planet.orbit,
                position: 'relative',
                transform: 'translate(-50%, -50%)'
              }}
            >
              {/* Orbit path */}
              <div 
                className="absolute inset-0 border border-white/20 rounded-full"
                style={{
                  width: planet.orbit * 2,
                  height: planet.orbit * 2,
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)'
                }}
              />
              
              {/* Planet */}
              <motion.div
                className="absolute"
                style={{
                  right: 0,
                  top: '50%',
                  transform: 'translateY(-50%)'
                }}
                whileHover={{ scale: 1.2 }}
              >
                <img 
                  src={planet.image}
                  alt={planet.name}
                  style={{ width: planet.size, height: planet.size }}
                  className="drop-shadow-lg"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        ))}

        {/* Success message */}
        <motion.div
          className="relative z-50 bg-white/95 rounded-3xl p-8 shadow-2xl text-center max-w-md backdrop-blur-sm"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1, type: "spring", bounce: 0.6 }}
        >
          <motion.div
            className="text-8xl mb-4"
            animate={{ 
              rotate: [0, 10, -10, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 0.5, repeat: 3 }}
          >
            🌟
          </motion.div>
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Hebat Sekali!
          </h2>
          <p className="text-xl text-gray-700 mb-2">
            Kamu sudah menyusun tata surya dengan benar! 🪐
          </p>
          <p className="text-2xl font-bold text-yellow-600 mb-4">
            Skor: {score} ⭐
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <motion.button
              className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-3 rounded-full font-bold hover:shadow-xl transition-shadow flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePlayVideo}
            >
              <span className="text-2xl">▶️</span>
              Putar Video
            </motion.button>
            <motion.button
              className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-full font-bold hover:shadow-xl transition-shadow"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleReset}
            >
              Main Lagi
            </motion.button>
            <motion.button
              className="bg-gray-500 text-white px-6 py-3 rounded-full font-bold hover:bg-gray-600 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleBackClick}
            >
              Kembali
            </motion.button>
          </div>
        </motion.div>

        {/* Video Modal */}
        <AnimatePresence>
          {showVideo && (
            <motion.div
              className="fixed inset-0 bg-black/90 flex items-center justify-center z-[100] p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseVideo}
            >
              <motion.div
                className="relative w-full max-w-4xl bg-black rounded-2xl overflow-hidden shadow-2xl"
                initial={{ scale: 0.5, y: 100 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.5, y: 100 }}
                transition={{ type: 'spring', bounce: 0.3 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close button */}
                <motion.button
                  className="absolute top-4 right-4 z-10 bg-red-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold shadow-lg"
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleCloseVideo}
                >
                  ✕
                </motion.button>

                {/* Video Player */}
                <div className="relative aspect-video bg-black">
                  <video
                    className="w-full h-full"
                    controls
                    autoPlay
                    src="/assets/planet/lagu planet tata surya untuk anak-anak belajar planet galaksi planet song Kids Educational Rhymes.mp4"
                  >
                    Browser Anda tidak mendukung video.
                  </video>
                </div>

                {/* Video Info */}
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-4 text-white">
                  <h3 className="text-lg font-bold mb-1">
                    🎵 Lagu Planet Tata Surya
                  </h3>
                  <p className="text-sm text-white/80">
                    Sumber: <a 
                      href="https://www.youtube.com/watch?v=nHjqkCCbky4&list=RDnHjqkCCbky4&start_radio=1" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="underline hover:text-yellow-300 transition-colors"
                    >
                      YouTube - Kids Educational Rhymes
                    </a>
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-900 via-purple-800 to-indigo-950 p-6 relative overflow-hidden">
      {/* Animated stars background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      {/* Header */}
      <motion.div 
        className="flex items-center justify-between mb-6 relative z-[9999]"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <motion.button
          onClick={handleBackClick}
          className="bg-white/90 p-3 rounded-full shadow-lg flex items-center gap-2 backdrop-blur-sm"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft className="w-5 h-5 text-purple-600" />
          <span className="text-purple-600 font-semibold">Kembali</span>
        </motion.button>

        <div className="flex items-center gap-4">
          <div className="bg-white/90 px-4 py-2 rounded-full flex items-center gap-2 backdrop-blur-sm">
            <Star className="w-5 h-5 text-yellow-500" />
            <span className="font-bold text-gray-700">{score}</span>
          </div>
          <motion.button
            onClick={handleReset}
            className="bg-white/90 p-3 rounded-full shadow-lg backdrop-blur-sm"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <RotateCcw className="w-5 h-5 text-purple-600" />
          </motion.button>
          <VolumeControl />
        </div>
      </motion.div>

      {/* Title */}
      <motion.div
        className="text-center mb-8 relative z-10"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 drop-shadow-lg">
          🪐 Susun Tata Surya
        </h1>
        <p className="text-white/90 text-lg">
          Tarik planet ke bayangannya yang sesuai!
        </p>
        <p className="text-xs text-white mb-6 italic">
          Gambar planet dibawah ini dibuat menggunakan Gemini AI
        </p>
      </motion.div>

      {/* Game Area - Horizontal Solar System */}
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Planets to drag - Top area */}
        <motion.div
          className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border-2 border-white/20 mb-8"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold text-white mb-4 text-center">
            🌍 Planet-Planet yang Harus Disusun
          </h2>
         
          <div className="flex flex-wrap justify-center gap-4">
            {shuffledPlanets.map((planet) => (
              <AnimatePresence key={planet.id}>
                {!matchedPlanets[planet.id] && (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: 'spring', bounce: 0.5 }}
                  >
                    <motion.div
                      className="bg-white/20 backdrop-blur-sm rounded-2xl p-3 cursor-move border-2 border-white/30 hover:border-white/60 transition-all"
                      draggable
                      onDragStart={(e) => handleDragStart(e, planet)}
                      onTouchStart={(e) => handleTouchStart(e, planet)}
                      onTouchMove={handleTouchMove}
                      onTouchEnd={handleTouchEnd}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className="flex flex-col items-center gap-1">
                        <img 
                          src={planet.image}
                          alt={planet.name}
                          className="w-16 h-16 object-contain drop-shadow-lg pointer-events-none"
                        />
                        <span className="text-white font-bold text-xs">
                          {planet.name}
                        </span>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            ))}
          </div>
        </motion.div>

        {/* Horizontal Solar System - Drop zones */}
        <motion.div
          className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border-2 border-white/20 overflow-x-auto"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            ☀️ Susun Planet dari Matahari
          </h2>
          
          <div className="flex items-center gap-4 min-w-max px-4">
            {/* Sun in the center */}
            <motion.div
              className="flex flex-col items-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: 'spring', bounce: 0.5 }}
            >
              <div className="relative">
                <img 
                  src="/assets/planet/matahari.png"
                  alt="Matahari"
                  className="w-24 h-24 drop-shadow-2xl"
                />
                <motion.div 
                  className="absolute inset-0 bg-yellow-400 rounded-full blur-xl opacity-50"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
              <span className="text-yellow-300 font-bold text-sm mt-2">
                ☀️ Matahari
              </span>
            </motion.div>

            {/* Planet drop zones */}
            {planets.map((planet, index) => (
              <motion.div
                key={planet.id}
                data-droppable
                data-planet-id={planet.id}
                className={`
                  flex flex-col items-center justify-center
                  rounded-2xl p-4 border-2 border-dashed transition-all
                  min-w-[110px] min-h-[140px]
                  ${matchedPlanets[planet.id] 
                    ? 'bg-green-500/30 border-green-400' 
                    : 'bg-black/20 border-white/30 hover:border-white/60'
                  }
                `}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, planet)}
                initial={{ scale: 0, x: -50 }}
                animate={{ scale: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1, type: 'spring' }}
              >
                {matchedPlanets[planet.id] ? (
                  <motion.div
                    className="flex flex-col items-center"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', bounce: 0.6 }}
                  >
                    <img 
                      src={planet.image}
                      alt={planet.name}
                      className="w-16 h-16 object-contain drop-shadow-2xl"
                    />
                    <span className="text-white font-bold text-xs text-center mt-2">
                      {planet.name}
                    </span>
                  </motion.div>
                ) : (
                  <>
                    <div 
                      className="w-16 h-16 rounded-full opacity-30 mb-2"
                      style={{ backgroundColor: planet.color }}
                    />
                    <span className="text-white/50 font-bold text-xs">
                      {index + 1}
                    </span>
                  </>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Success popup */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-3xl p-8 shadow-2xl text-center pointer-events-auto"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              transition={{ type: 'spring', bounce: 0.5 }}
            >
              <motion.div
                className="text-6xl mb-4"
                animate={{ 
                  scale: [1, 1.3, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ duration: 0.5 }}
              >
                🎉
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                Itu Planet {showSuccess.name}!
              </h3>
              <p className="text-gray-600">Hebat sekali! 🌟</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Drag clone for mobile */}
      <DragClone dragState={dragState} />
    </div>
  );
}
