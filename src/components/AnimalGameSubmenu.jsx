import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import AudioManager from "../utils/AudioManager";
import VolumeControl from "./VolumeControl";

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
      {/* Background elements (gentle float) */}
      <div className="absolute inset-0">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-3xl opacity-18"
            style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
            animate={{ y: [0, -10 + Math.random() * -8, 0], scale: [0.88, 1.03, 0.88] }}
            transition={{ duration: 5 + Math.random() * 4, repeat: Infinity, ease: 'easeInOut', delay: Math.random() * 2 }}
          >{['🦁','🐯','🐨','🐼','🦊','🐺','🐸','🐵'][Math.floor(Math.random()*8)]}</motion.div>
        ))}
      </div>

      {/* Header */}
      <motion.div className="flex items-center justify-between mb-8 relative" style={{ zIndex: 999900 }} initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }}>
        <motion.button onClick={handleBackClick} className="bg-white/90 p-3 rounded-full shadow-lg flex items-center gap-2 hover:bg-white transition-all" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
          <ArrowLeft className="w-5 h-5 text-blue-600" />
          <span className="text-blue-600 font-semibold">Kembali</span>
        </motion.button>
        
        <VolumeControl />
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

      {/* Fun Animation at Bottom */}
      <motion.div className="mt-12 text-center relative z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }}>
        <div className="flex justify-center gap-4 text-5xl">
          {['🐶','🐱','🐭','🐹','🐰'].map((emoji, idx) => (
            <motion.span key={idx} animate={{ y: [0, -8, 0], scale: [1, 1.08, 1] }} transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: idx * 0.25 }}>{emoji}</motion.span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}