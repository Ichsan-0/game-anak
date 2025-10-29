import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Settings, Info } from "lucide-react";
import { useState } from "react";
import AudioManager from "../utils/AudioManager";
import VolumeControl from "./VolumeControl";
import { GuideModal, ResetConfirmModal, CreditsModal } from "./SharedModals";

const animalGames = [
  {
    id: "sounds",
    title: "🔊 Tebak Suara Hewan",
    description: "Dengarkan suara dan tebak hewan nya!",
    color: "from-blue-400 to-purple-400",
    icon: "🎵",
    difficulty: "Mudah"
  },
  {
    id: "puzzle",
    title: "🧩 Puzzle Hewan",
    description: "Susun potongan puzzle menjadi hewan!",
    color: "from-green-400 to-blue-400",
    icon: "🧩",
    difficulty: "Menengah"
  },
  {
    id: "matching",
    title: "Mencocokkan Makanan",
    description: "Cocokkan hewan dengan makanannya!",
    color: "from-purple-400 to-pink-400",
    icon: "🍽️",
    difficulty: "Mudah",
    comingSoon: false
  },
  {
    id: "coloring",
    title: "🎨 Mewarnai Hewan",
    description: "Warnai gambar hewan favoritmu!",
    color: "from-yellow-400 to-orange-400",
    icon: "🖍️",
    difficulty: "Mudah",
    comingSoon: false
  }
];

export default function AnimalGameSubmenu({ onBack, onSelectGame }) {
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
    <div className="min-h-screen bg-gradient-to-b from-orange-300 via-yellow-200 to-green-200 p-6 relative overflow-hidden">
      {/* Header */}
      <motion.div className="flex items-center justify-between mb-8 relative" style={{ zIndex: 999900 }} initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }}>
        <motion.button onClick={handleBackClick} className="bg-white/90 p-3 rounded-full shadow-lg flex items-center gap-2 hover:bg-white transition-all" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
          <ArrowLeft className="w-5 h-5 text-blue-600" />
          <span className="text-blue-600 font-semibold">Kembali</span>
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
      <motion.div className="text-center mb-8 relative z-10" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6, ease: 'easeInOut' }}>
        <h1 className="text-5xl md:text-6xl font-bold text-white drop-shadow-lg mb-4" style={{ fontFamily: 'Fredoka One, cursive' }}>🐾 Dunia Hewan 🦁</h1>
        <p className="text-xl text-white/90 font-semibold drop-shadow-md">Pilih petualangan hewan favoritmu!</p>
      </motion.div>

      {/* Game Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto relative z-10">
        {animalGames.map((game, index) => (
          <motion.div key={game.id} className={`bg-gradient-to-br ${game.color} rounded-3xl p-6 shadow-2xl cursor-pointer border-4 border-white/30 ${game.comingSoon ? 'opacity-70' : ''} relative overflow-hidden`} initial={{ scale: 0.92, y: 30, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} transition={{ duration: 0.6, delay: index * 0.12, type: 'spring', stiffness: 220, damping: 20 }} whileHover={{ scale: game.comingSoon ? 1 : 1.02, y: game.comingSoon ? 0 : -6, boxShadow: '0 14px 30px rgba(0,0,0,0.18)', transition: { type: 'spring', stiffness: 360, damping: 24 } }} whileTap={{ scale: game.comingSoon ? 1 : 0.98 }} onClick={() => !game.comingSoon && handleGameSelect(game.id)}>
            {game.comingSoon && <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">Segera Hadir</div>}

            <div className="text-center">
              <motion.div className="text-6xl mb-4" animate={{ scale: [1, 1.08, 1], y: [0, -6, 0] }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: index * 0.4 }}>{game.icon}</motion.div>

              <h3 className="text-2xl font-bold text-white mb-2 drop-shadow-lg">{game.title}</h3>
              <p className="text-white/90 text-lg mb-4">{game.description}</p>

              <div className="flex justify-between items-center">
                <span className={`px-3 py-1 rounded-full text-sm font-bold ${game.difficulty === 'Mudah' ? 'bg-green-500' : game.difficulty === 'Menengah' ? 'bg-yellow-500' : 'bg-red-500'} text-white`}>{game.difficulty}</span>
                {!game.comingSoon && <motion.div className="bg-white/20 rounded-full p-2" whileHover={{ scale: 1.08 }}><ArrowLeft className="w-5 h-5 text-white rotate-180" /></motion.div>}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modals */}
      <GuideModal showGuide={showGuide} setShowGuide={setShowGuide} handleResetScore={handleResetScore} />
      <ResetConfirmModal showResetConfirm={showResetConfirm} setShowResetConfirm={setShowResetConfirm} confirmResetScore={confirmResetScore} />
      <CreditsModal showCredits={showCredits} setShowCredits={setShowCredits} />
    </div>
  );
}