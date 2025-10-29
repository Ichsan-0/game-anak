import { motion } from "framer-motion";
import { ArrowLeft, Settings, Info } from "lucide-react";
import { useState } from "react";
import AudioManager from "../utils/AudioManager";
import VolumeControl from "./VolumeControl";
import { GuideModal, ResetConfirmModal, CreditsModal } from "./SharedModals";

const spaceGames = [
  {
    id: "planetMatching",
    title: "🪐 Susun Tata Surya",
    description: "Cocokkan planet dengan bayangannya!",
    color: "from-indigo-500 to-purple-500",
    icon: "🌍",
    difficulty: "Mudah",
    comingSoon: false
  },
  {
    id: "planetColoring",
    title: "🎨 Mewarnai Planet",
    description: "Warnai planet dan luar angkasa!",
    color: "from-pink-500 to-purple-500",
    icon: "🖍️",
    difficulty: "Mudah",
    comingSoon: false
  },
  {
    id: "planetPuzzle",
    title: "🧩 Puzzle Planet",
    description: "Susun puzzle gambar planet!",
    color: "from-cyan-500 to-blue-500",
    icon: "🧩",
    difficulty: "Sedang",
    comingSoon: false
  }
];

export default function SpaceGameSubmenu({ onBack, onSelectGame }) {
  const [showGuide, setShowGuide] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showCredits, setShowCredits] = useState(false);

  const handleResetScore = () => {
    AudioManager.playClickSound();
    setShowResetConfirm(true);
  };

  const confirmResetScore = () => {
    localStorage.removeItem('animalPuzzleGameScore');
    localStorage.removeItem('planetPuzzleGameScore');
    localStorage.removeItem('plantPuzzleGameScore');
    localStorage.removeItem('animalMatchingGameScore');
    localStorage.removeItem('plantMatchingGameScore');
    localStorage.removeItem('animalSoundGameScore');
    localStorage.removeItem('plantShadowMatchingGameScore');
    localStorage.removeItem('planetMatchingGameScore');
    
    AudioManager.playSuccessSound();
    setShowResetConfirm(false);
    setShowGuide(false);
  };

  const handleGameSelect = (gameType) => {
    AudioManager.playClickSound();
    onSelectGame(gameType);
  };

  const handleBackClick = () => {
    AudioManager.playClickSound();
    onBack();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-900 via-purple-800 to-black p-6 relative overflow-hidden">
      {/* Animated stars background */}
      <div className="absolute inset-0">
        {[...Array(100)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-white rounded-full"
            style={{ 
              left: `${Math.random() * 100}%`, 
              top: `${Math.random() * 100}%`,
              width: Math.random() * 3 + 1,
              height: Math.random() * 3 + 1
            }}
            animate={{ 
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.5, 1]
            }}
            transition={{ 
              duration: Math.random() * 3 + 2, 
              repeat: Infinity, 
              ease: 'easeInOut', 
              delay: Math.random() * 2 
            }}
          />
        ))}
      </div>

      {/* Header */}
      <motion.div 
        className="flex items-center justify-between mb-8 relative" 
        style={{ zIndex: 999900 }} 
        initial={{ y: -30, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ duration: 0.6 }}
      >
        <motion.button 
          onClick={handleBackClick} 
          className="bg-white/90 p-3 rounded-full shadow-lg flex items-center gap-2 hover:bg-white transition-all backdrop-blur-sm" 
          whileHover={{ scale: 1.04 }} 
          whileTap={{ scale: 0.96 }}
        >
          <ArrowLeft className="w-5 h-5 text-purple-600" />
          <span className="text-purple-600 font-semibold">Kembali</span>
        </motion.button>
        
        <div className="flex items-center gap-3">
          <motion.button 
            className="bg-white/90 p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.1, rotate: 180 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              AudioManager.playClickSound();
              setShowGuide(true);
            }}
            title="Panduan Bermain"
          >
            <Settings className="text-gray-700 w-6 h-6" />
          </motion.button>

          <motion.button 
            className="bg-white/90 p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              AudioManager.playClickSound();
              setShowCredits(true);
            }}
            title="Kreator & Syarat Ketentuan"
          >
            <Info className="text-blue-600 w-6 h-6" />
          </motion.button>

          <VolumeControl />
        </div>
      </motion.div>

      {/* Title */}
      <motion.div 
        className="text-center mb-8 relative z-10" 
        initial={{ scale: 0.9, opacity: 0 }} 
        animate={{ scale: 1, opacity: 1 }} 
        transition={{ duration: 0.6, ease: 'easeInOut' }}
      >
        <h1 
          className="text-5xl md:text-6xl font-bold text-white drop-shadow-lg mb-4" 
          style={{ fontFamily: 'Fredoka One, cursive' }}
        >
          🌌 Alam Semesta 🚀
        </h1>
        <p className="text-xl text-white/90 font-semibold drop-shadow-md">
          Jelajahi keajaiban luar angkasa!
        </p>
      </motion.div>

      {/* Game Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto relative z-10">
        {spaceGames.map((game, index) => (
          <motion.div 
            key={game.id} 
            className={`bg-gradient-to-br ${game.color} rounded-3xl p-6 shadow-2xl cursor-pointer border-4 border-white/30 ${game.comingSoon ? 'opacity-70' : ''} relative overflow-hidden backdrop-blur-sm`} 
            initial={{ scale: 0.92, y: 30, opacity: 0 }} 
            animate={{ scale: 1, y: 0, opacity: 1 }} 
            transition={{ 
              duration: 0.6, 
              delay: index * 0.12, 
              type: 'spring', 
              stiffness: 220, 
              damping: 20 
            }} 
            whileHover={{ 
              scale: game.comingSoon ? 1 : 1.02, 
              y: game.comingSoon ? 0 : -6, 
              boxShadow: '0 14px 30px rgba(0,0,0,0.18)', 
              transition: { type: 'spring', stiffness: 360, damping: 24 } 
            }} 
            whileTap={{ scale: game.comingSoon ? 1 : 0.98 }} 
            onClick={() => !game.comingSoon && handleGameSelect(game.id)}
          >
            {game.comingSoon && (
              <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                😊 Segera Hadir
              </div>
            )}

            <div className="text-center">
              <motion.div 
                className="text-6xl mb-4" 
                animate={{ 
                  scale: [1, 1.08, 1], 
                  y: [0, -6, 0],
                  rotate: [0, 5, -5, 0]
                }} 
                transition={{ 
                  duration: 3.2, 
                  repeat: Infinity, 
                  ease: 'easeInOut', 
                  delay: index * 0.4 
                }}
              >
                {game.icon}
              </motion.div>

              <h3 className="text-2xl font-bold text-white mb-2 drop-shadow-lg">
                {game.title}
              </h3>
              <p className="text-white/90 text-lg mb-4">
                {game.description}
              </p>

              <div className="flex justify-between items-center">
                <span 
                  className={`px-3 py-1 rounded-full text-sm font-bold ${
                    game.difficulty === 'Mudah' 
                      ? 'bg-green-500' 
                      : game.difficulty === 'Menengah' 
                      ? 'bg-yellow-500' 
                      : 'bg-red-500'
                  } text-white`}
                >
                  {game.difficulty}
                </span>
                {!game.comingSoon && (
                  <motion.div 
                    className="bg-white/20 rounded-full p-2" 
                    whileHover={{ scale: 1.08 }}
                  >
                    <ArrowLeft className="w-5 h-5 text-white rotate-180" />
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Fun Animation at Bottom */}
      <motion.div 
        className="mt-12 text-center relative z-10" 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <div className="flex justify-center gap-4 text-5xl">
          {['🌙', '⭐', '🪐', '🌍', '🚀'].map((emoji, idx) => (
            <motion.span 
              key={idx} 
              animate={{ 
                y: [0, -8, 0], 
                scale: [1, 1.08, 1],
                rotate: [0, 10, -10, 0]
              }} 
              transition={{ 
                duration: 2.6, 
                repeat: Infinity, 
                ease: 'easeInOut', 
                delay: idx * 0.25 
              }}
            >
              {emoji}
            </motion.span>
          ))}
        </div>
      </motion.div>

      {/* Modals */}
      <GuideModal showGuide={showGuide} setShowGuide={setShowGuide} handleResetScore={handleResetScore} />
      <ResetConfirmModal showResetConfirm={showResetConfirm} setShowResetConfirm={setShowResetConfirm} confirmResetScore={confirmResetScore} />
      <CreditsModal showCredits={showCredits} setShowCredits={setShowCredits} />
    </div>
  );
}
