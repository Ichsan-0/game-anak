import { motion } from "framer-motion";
import { ArrowLeft, Settings, Info } from "lucide-react";
import { useEffect, useState } from "react";
import AudioManager from "../utils/AudioManager";
import VolumeControl from "./VolumeControl";
import { GuideModal, ResetConfirmModal, CreditsModal } from "./SharedModals";

const gameCategories = [
  {
    id: 1,
    title: "🐾 Dunia Hewan",
    description: "Belajar tentang hewan-hewan lucu!",
    color: "from-orange-400 to-red-400",
    icon: "🦁"
  },
  {
    id: 2,
    title: "🌱 Dunia Tumbuhan",
    description: "Jelajahi keajaiban tumbuhan!",
    color: "from-green-400 to-blue-400",
    icon: "🌻"
  },
  {
    id: 3,
    title: "🌌 Alam Semesta",
    description: "Petualangan ke luar angkasa!",
    color: "from-purple-400 to-pink-400",
    icon: "🚀",
    comingSoon: false
  }
];

export default function GameMenu({ onBack, onSelectGame, onSelectAnimalGame }) {
  const [showGuide, setShowGuide] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showCredits, setShowCredits] = useState(false);

  useEffect(() => {
    // Ensure music continues playing when entering menu
    AudioManager.enableAutoMusic();
  }, []);

  const handleResetScore = () => {
    AudioManager.playClickSound();
    setShowResetConfirm(true);
  };

  const confirmResetScore = () => {
    // Reset semua score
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

  const handleCategoryClick = (category) => {
    AudioManager.playClickSound();
    if (category.comingSoon) {
      return; // Do nothing if coming soon
    }
    if (category.id === 1) {
      // Animal category - show submenu
      onSelectGame?.(category);
    } else if (category.id === 2) {
      // Plant category - show submenu
      onSelectGame?.(category);
    } else {
      onSelectGame?.(category);
    }
  };
  return (
      <div className="min-h-screen bg-gradient-to-b from-sky-400 via-sky-200 to-gray-300 p-6 relative overflow-hidden">

      {/* WRAPPER: beri z lebih tinggi supaya konten tampil di depan bukit */}
      <div className="relative z-20">
        {/* Header */}
        <motion.div 
          className="flex items-center justify-between mb-8 relative"
          style={{ zIndex: 999900 }}
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.button
            onClick={() => {
              AudioManager.playClickSound();
              onBack();
            }}
            className="bg-white/90 p-3 rounded-full shadow-lg flex items-center gap-2 hover:bg-white transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft className="w-5 h-5 text-blue-600" />
            <span className="text-blue-600 font-semibold">Kembali</span>
          </motion.button>

          <div className="flex items-center gap-4">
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

        {/* Judul */}
        <motion.h1
          className="text-5xl md:text-6xl font-bold text-center mb-4 text-white drop-shadow-lg"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, type: "spring", bounce: 0.5 }}
          style={{ fontFamily: 'Fredoka One, cursive' }}
        >
          🎮 Pilih Petualanganmu! 🌟
        </motion.h1>

        <motion.p
          className="text-center text-xl text-white/90 mb-8 font-semibold"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Mana yang ingin kamu jelajahi hari ini?
        </motion.p>

        {/* Grid kategori game */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto relative z-10">
          {gameCategories.map((category, index) => (
            <motion.div
              key={category.id}
              className={`bg-gradient-to-br ${category.color} rounded-3xl p-6 shadow-2xl cursor-pointer border-4 border-white/30 relative overflow-hidden ${category.comingSoon ? 'opacity-70' : ''}`}
              initial={{ scale: 0.92, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.12,
                type: "spring",
                stiffness: 220,
                damping: 20
              }}
              whileHover={{ 
                scale: category.comingSoon ? 1 : 1.02,
                y: category.comingSoon ? 0 : -6,
                boxShadow: "0 14px 30px rgba(0,0,0,0.18)",
                transition: { type: "spring", stiffness: 360, damping: 24 }
              }}
              whileTap={{ scale: category.comingSoon ? 1 : 0.98 }}
              onClick={() => handleCategoryClick(category)}
            >
              {category.comingSoon && (
                <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                  😊 Segera Hadir
                </div>
              )}

              <div className="text-center">
                <motion.div
                  className="text-6xl mb-4"
                  animate={{
                    scale: [1, 1.08, 1],
                    y: [0, -6, 0]
                  }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.4
                  }}
                >
                  {category.icon}
                </motion.div>
                
                <h3 className="text-2xl font-bold text-white mb-2 drop-shadow-lg">
                  {category.title}
                </h3>
                
                <p className="text-white/90 text-lg">
                  {category.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div> {/* end wrapper z-20 */}

      {/* Perbaikan bukit bawah: lebih halus, gradient, dan responsif
          turunkan z supaya berada DI BELAKANG kartu */}
      <div className="absolute bottom-0 left-0 w-full z-0 pointer-events-none">
        <svg width="100%" height="320" viewBox="0 0 1440 320" fill="none" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="hill-back" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#D8F0D8" stopOpacity="1" />
              <stop offset="100%" stopColor="#A8D5A8" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="hill-mid" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#BEE5B9" stopOpacity="1" />
              <stop offset="100%" stopColor="#8BC88B" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="hill-front" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#95D07E" stopOpacity="1" />
              <stop offset="100%" stopColor="#6FB86F" stopOpacity="1" />
            </linearGradient>
          </defs>

          {/* Back hills (paling jauh) */}
          <path d="M0,220 C120,180 280,180 420,200 C560,220 720,200 900,190 C1080,180 1260,200 1440,170 L1440,320 L0,320 Z"
                fill="url(#hill-back)" opacity="0.7" />

          {/* Middle hills */}
          <path d="M0,240 C160,200 320,210 480,230 C640,250 800,230 980,215 C1160,200 1260,220 1440,200 L1440,320 L0,320 Z"
                fill="url(#hill-mid)" opacity="0.95" />

          {/* Front hills (depan) */}
          <path d="M0,280 C180,220 320,230 480,250 C640,270 820,255 980,245 C1120,235 1260,250 1440,230 L1440,320 L0,320 Z"
                fill="url(#hill-front)" />

        </svg>
      </div>

      {/* Modals from SharedModals */}
      <GuideModal showGuide={showGuide} setShowGuide={setShowGuide} handleResetScore={handleResetScore} />
      <ResetConfirmModal showResetConfirm={showResetConfirm} setShowResetConfirm={setShowResetConfirm} confirmResetScore={confirmResetScore} />
      <CreditsModal showCredits={showCredits} setShowCredits={setShowCredits} />
    </div>
  );
}