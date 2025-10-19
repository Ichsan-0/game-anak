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
    icon: "🦁",
    games: ["Tebak Suara Hewan", "Puzzle Hewan", "Memori Hewan"]
  },
  {
    id: 2,
    title: "🌱 Dunia Tumbuhan",
    description: "Jelajahi keajaiban tumbuhan!",
    color: "from-green-400 to-blue-400",
    icon: "🌻",
    games: ["Tanam Bunga", "Puzzle Daun", "Petualangan Hutan"]
  },
  {
    id: 3,
    title: "🌌 Alam Semesta",
    description: "Petualangan ke luar angkasa!",
    color: "from-purple-400 to-pink-400",
    icon: "🚀",
    games: ["Jelajahi Planet", "Astronot Kecil", "Bintang Berkedip"]
  },
  {
    id: 4,
    title: "🌈 Warna & Bentuk",
    description: "Bermain dengan warna dan bentuk!",
    color: "from-yellow-400 to-orange-400",
    icon: "🎨",
    games: ["Mix Warna", "Bentuk Ajaib", "Lukisan Digital"]
  }
];

export default function GameMenu({ onBack, onSelectGame }) {
  useEffect(() => {
    // Ensure music continues playing when entering menu
    AudioManager.enableAutoMusic();
  }, []);
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-300 via-purple-200 to-pink-200 p-6 relative overflow-hidden">
      {/* Background elemen */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 360],
              scale: [0.8, 1.2, 0.8]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          >
            {["⭐", "🌟", "✨", "💫", "🌙", "☀️"][Math.floor(Math.random() * 6)]}
          </motion.div>
        ))}
      </div>

      {/* Header */}
      <motion.div 
        className="flex items-center justify-between mb-8 relative z-10"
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto relative z-10">
        {gameCategories.map((category, index) => (
          <motion.div
            key={category.id}
            className={`bg-gradient-to-br ${category.color} rounded-3xl p-6 shadow-2xl cursor-pointer transform hover:scale-105 transition-all duration-300 border-4 border-white/30`}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ 
              duration: 0.8, 
              delay: index * 0.2,
              type: "spring",
              bounce: 0.6 
            }}
            whileHover={{ 
              scale: 1.05,
              rotate: 2,
              boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
            }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              AudioManager.playClickSound();
              onSelectGame?.(category);
            }}
          >
            <div className="text-center">
              <motion.div
                className="text-6xl mb-4"
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.5
                }}
              >
                {category.icon}
              </motion.div>
              
              <h3 className="text-2xl font-bold text-white mb-2 drop-shadow-lg">
                {category.title}
              </h3>
              
              <p className="text-white/90 text-lg mb-4">
                {category.description}
              </p>

              <div className="space-y-2">
                {category.games.map((game, gameIndex) => (
                  <motion.div
                    key={gameIndex}
                    className="bg-white/20 rounded-full px-4 py-2 text-white font-semibold text-sm"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.2 + gameIndex * 0.1 }}
                  >
                    {game}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer fun elements */}
      <motion.div
        className="mt-12 text-center relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
      >
        <div className="flex justify-center gap-4 text-4xl">
          {["🎈", "🎉", "🎊", "🌈", "🎯"].map((emoji, index) => (
            <motion.span
              key={index}
              animate={{
                y: [0, -10, 0],
                rotate: [0, 10, -10, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: index * 0.2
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