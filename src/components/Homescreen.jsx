import { Sun } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect } from "react";
import AudioManager from "../utils/AudioManager";
import VolumeControl from "./VolumeControl";

export default function HomeScreen({ onStartGame }) {
  useEffect(() => {
    // Ensure music is playing when entering home screen
    AudioManager.enableAutoMusic();
  }, []);

  const handleStartGame = () => {
    AudioManager.resumeAudioContext(); // Resume audio context
    AudioManager.playClickSound();
    onStartGame();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden text-white">
      {/* Awan bergerak dengan easing yang lebih halus */}
      <motion.div 
        className="absolute top-10 left-0 text-4xl opacity-80"
        animate={{ x: ["-10%", "110%"] }}
        transition={{ 
          duration: 20, 
          repeat: Infinity, 
          ease: "easeInOut",
          repeatType: "loop"
        }}
      >
        ☁️
      </motion.div>
      <motion.div 
        className="absolute top-20 left-0 text-3xl opacity-60"
        animate={{ x: ["-15%", "115%"] }}
        transition={{ 
          duration: 25, 
          repeat: Infinity, 
          ease: "easeInOut", 
          delay: 5,
          repeatType: "loop"
        }}
      >
        ☁️
      </motion.div>
      <motion.div 
        className="absolute top-32 left-0 text-5xl opacity-40"
        animate={{ x: ["-20%", "120%"] }}
        transition={{ 
          duration: 30, 
          repeat: Infinity, 
          ease: "easeInOut", 
          delay: 10,
          repeatType: "loop"
        }}
      >
        ☁️
      </motion.div>

      {/* Background gradien langit */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-300 via-blue-200 to-green-200"></div>

      {/* Background gunung hijau dengan lebih banyak layer */}
      <div className="absolute bottom-0 w-full h-56 bg-gradient-to-t from-green-700 to-green-500 rounded-t-[60%] transform scale-110"></div>
      <div className="absolute bottom-0 w-full h-48 bg-gradient-to-t from-green-600 to-green-400 rounded-t-[50%] opacity-80"></div>
      <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-green-500 to-green-300 rounded-t-[40%] opacity-60"></div>

      {/* Pohon dan elemen alam */}
      <div className="absolute bottom-16 left-8 text-6xl z-10">🌳</div>
      <div className="absolute bottom-20 right-12 text-5xl z-10">🌲</div>
      <div className="absolute bottom-24 left-1/3 text-4xl z-10">🌿</div>
      <div className="absolute bottom-18 right-1/4 text-7xl z-10">🌳</div>

      {/* Hewan bergerak dengan animasi yang lebih halus */}
      <motion.div 
        className="absolute bottom-28 left-20 text-3xl z-20"
        animate={{ 
          y: [0, -8, 0], 
          rotate: [0, 3, 0, -3, 0] 
        }}
        transition={{ 
          duration: 3, 
          repeat: Infinity,
          ease: "easeInOut",
          repeatType: "reverse"
        }}
      >
        🐰
      </motion.div>
      
      <motion.div 
        className="absolute bottom-32 right-20 text-4xl z-20"
        animate={{ 
          x: [0, 8, 0, -8, 0],
          y: [0, -5, 0, -3, 0],
          scale: [1, 1.05, 1, 0.98, 1]
        }}
        transition={{ 
          duration: 4, 
          repeat: Infinity, 
          delay: 1,
          ease: "easeInOut",
          repeatType: "reverse"
        }}
      >
        🦋
      </motion.div>

      <motion.div 
        className="absolute bottom-24 left-1/2 text-2xl z-20"
        animate={{ 
          y: [0, -12, 0],
          x: [0, 3, 0, -3, 0],
          rotate: [0, 5, 0, -5, 0]
        }}
        transition={{ 
          duration: 2.5, 
          repeat: Infinity, 
          delay: 0.5,
          ease: "easeInOut",
          repeatType: "reverse"
        }}
      >
        🐝
      </motion.div>

      {/* Ikon kanan atas dengan Volume Control */}
      <div className="absolute top-6 right-6 flex gap-3 z-30">
        <motion.button 
          className="bg-white/90 p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
          whileHover={{ scale: 1.1, rotate: 180 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => AudioManager.playClickSound()}
        >
          <Sun className="text-yellow-500 w-6 h-6" />
        </motion.button>
        
        <VolumeControl />
      </div>

      {/* Judul dengan animasi yang lebih menarik */}
      <motion.div className="text-center z-20 relative">
        <motion.h1
          className="text-6xl md:text-7xl font-bold drop-shadow-2xl leading-tight"
          initial={{ scale: 0.5, opacity: 0, y: -50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 1.2, type: "spring", bounce: 0.5 }}
        >
          <motion.span
            className="inline-block"
            animate={{ rotate: [0, 10, 0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          >
            ☀️
          </motion.span>
          <span className="bg-gradient-to-r from-yellow-300 via-orange-400 to-red-400 bg-clip-text text-transparent">
            {" "}Taman Ciptaan{" "}
          </span>
          <br />
          <span className="bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Tuhan
          </span>
          <motion.span
            className="inline-block ml-2"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 2 }}
          >
            🌟
          </motion.span>
        </motion.h1>
      </motion.div>

      {/* Subteks dengan animasi */}
      <motion.p 
        className="text-xl mt-6 text-center drop-shadow-lg font-semibold text-yellow-100 z-20 relative px-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        🎮 Ayo belajar tentang hewan, tumbuhan, dan alam semesta! 🌍
      </motion.p>

      {/* Credit dengan animasi */}
      <motion.p 
        className="text-lg mt-4 flex items-center gap-2 drop-shadow-md text-yellow-200 z-20 relative"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
      >
        <motion.span
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          🦒
        </motion.span>
        <span>Created by: <b className="text-white">Muhammad Ichsan, S.Kom</b></span>
        <motion.span
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, delay: 0.5 }}
        >
          🌳
        </motion.span>
      </motion.p>

      {/* Tombol Mulai dengan animasi yang lebih menarik */}
      <motion.button
        className="mt-10 bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 text-white text-2xl font-bold px-12 py-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 z-20 relative border-4 border-white/30"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 1, delay: 1.5, type: "spring", bounce: 0.6 }}
        whileHover={{ 
          scale: 1.15, 
          rotate: 5,
          boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
        }}
        whileTap={{ scale: 0.95 }}
        onClick={handleStartGame}
      >
        <motion.span
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          🎯 Mulai Bermain! 🎮
        </motion.span>
      </motion.button>

      {/* Matahari di kiri atas dengan animasi */}
      <motion.div 
        className="absolute top-8 left-8 text-8xl z-10"
        animate={{ 
          rotate: [0, 360],
          scale: [1, 1.1, 1]
        }}
        transition={{ 
          rotate: { duration: 10, repeat: Infinity, ease: "linear" },
          scale: { duration: 2, repeat: Infinity }
        }}
      >
        🌞
      </motion.div>

      {/* Bintang berkedip */}
      <motion.div 
        className="absolute top-16 right-1/4 text-3xl"
        animate={{ 
          opacity: [0.3, 1, 0.3],
          scale: [0.8, 1.2, 0.8]
        }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        ⭐
      </motion.div>
      
      <motion.div 
        className="absolute top-28 left-1/4 text-2xl"
        animate={{ 
          opacity: [0.5, 1, 0.5],
          scale: [0.9, 1.1, 0.9]
        }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.7 }}
      >
        ✨
      </motion.div>

      <motion.div 
        className="absolute top-40 right-1/3 text-4xl"
        animate={{ 
          opacity: [0.4, 1, 0.4],
          scale: [0.7, 1.3, 0.7]
        }}
        transition={{ duration: 1.8, repeat: Infinity, delay: 1.2 }}
      >
        💫
      </motion.div>

      {/* Bunga di tanah */}
      <div className="absolute bottom-12 left-16 text-3xl z-15">🌸</div>
      <div className="absolute bottom-14 right-24 text-2xl z-15">🌺</div>
      <div className="absolute bottom-10 left-1/3 text-3xl z-15 transform rotate-12">🌻</div>
      <div className="absolute bottom-16 right-1/3 text-2xl z-15 transform -rotate-12">�</div>
    </div>
  );
}
