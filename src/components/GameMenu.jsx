import { motion } from "framer-motion";
import { ArrowLeft, Star, Trophy, Heart } from "lucide-react";
import { useEffect } from "react";
import AudioManager from "../utils/AudioManager";
import VolumeControl from "./VolumeControl";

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
    icon: "🚀"
  }
];

export default function GameMenu({ onBack, onSelectGame, onSelectAnimalGame }) {
  useEffect(() => {
    // Ensure music continues playing when entering menu
    AudioManager.enableAutoMusic();
  }, []);

  const handleCategoryClick = (category) => {
    AudioManager.playClickSound();
    if (category.id === 1) {
      // For animal category, we could show submenu or go directly to first game
      onSelectGame?.(category);
    } else {
      onSelectGame?.(category);
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-300 via-purple-200 to-pink-200 p-6 relative overflow-hidden">
      {/* Background elemen */}
      <div className="absolute inset-0">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -10 + Math.random() * -8, 0],
              scale: [0.88, 1.03, 0.88]
            }}
            transition={{
              duration: 5 + Math.random() * 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2
            }}
          >
            {["⭐", "🌟", "✨", "💫", "🌙", "☀️"][Math.floor(Math.random() * 6)]}
          </motion.div>
        ))}
      </div>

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
          <div className="bg-white/90 px-4 py-2 rounded-full flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-500" />
            <span className="font-bold text-gray-700">0</span>
          </div>
          <div className="bg-white/90 px-4 py-2 rounded-full flex items-center gap-2">
            <Trophy className="w-5 h-5 text-orange-500" />
            <span className="font-bold text-gray-700">0</span>
          </div>
          <div className="bg-white/90 px-4 py-2 rounded-full flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-500" />
            <span className="font-bold text-gray-700">5</span>
          </div>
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
      <div className="flex flex-wrap gap-6 max-w-4xl mx-auto relative z-10 justify-center">
        {gameCategories.map((category, index) => (
          <motion.div
            key={category.id}
            className={`bg-gradient-to-br ${category.color} rounded-3xl p-6 shadow-2xl cursor-pointer border-4 border-white/30 relative overflow-hidden`}
            style={{ width: 'calc(50% - 12px)', minWidth: '280px' }}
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
              scale: 1.02,
              y: -6,
              boxShadow: "0 14px 30px rgba(0,0,0,0.18)",
              transition: { type: "spring", stiffness: 360, damping: 24 }
            }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleCategoryClick(category)}
          >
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

      {/* Footer fun elements */}
      <motion.div
        className="mt-12 text-center relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <div className="flex justify-center gap-4 text-4xl">
          {["🎈", "🎉", "🎊", "🌈", "🎯"].map((emoji, index) => (
            <motion.span
                key={index}
                animate={{
                  y: [0, -8, 0],
                  scale: [1, 1.08, 1]
                }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.25
                }}
              >
                {emoji}
              </motion.span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}