import { Settings, Info } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import AudioManager from "../utils/AudioManager";
import VolumeControl from "./VolumeControl";
import { GuideModal, ResetConfirmModal, CreditsModal } from "./SharedModals";

export default function HomeScreen({ onStartGame }) {
  const [showGuide, setShowGuide] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showCredits, setShowCredits] = useState(false);

  useEffect(() => {
    // Ensure music is playing when entering home screen
    AudioManager.enableAutoMusic();
  }, []);

  const handleStartGame = () => {
    AudioManager.resumeAudioContext(); // Resume audio context
    AudioManager.playClickSound();
    onStartGame();
  };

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

  return (
    
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-b from-gray-100 to-white">
      
      {/* Matahari di kiri atas */}
      <motion.div 
        className="absolute top-8 left-8 z-10"
        animate={{ 
          rotate: [0, 360],
        }}
        transition={{ 
          rotate: { duration: 20, repeat: Infinity, ease: "linear" },
        }}
      >
        <div className="relative">
          <div className="w-24 h-24 bg-yellow-300 rounded-full flex items-center justify-center shadow-lg">
            <div className="text-4xl">😊</div>
          </div>
          {/* Sinar matahari */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-3 h-8 bg-yellow-300 rounded-full"
              style={{
                top: '50%',
                left: '50%',
                transformOrigin: 'center',
                transform: `translate(-50%, -50%) rotate(${i * 45}deg) translateY(-40px)`
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* Ikon kanan atas */}
      <div className="absolute top-6 right-6 flex gap-3 z-30">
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

      {/* Awan bergerak dengan SVG */}
      <motion.div 
        className="absolute top-16 left-[5%] z-10"
        animate={{ x: [0, 30, 0] }}
        transition={{ 
          duration: 8, 
          repeat: Infinity, 
          ease: "easeInOut",
        }}
      >
        <svg width="120" height="60" viewBox="0 0 120 60" fill="none">
          <ellipse cx="30" cy="35" rx="25" ry="20" fill="#B8E0F6"/>
          <ellipse cx="55" cy="30" rx="30" ry="25" fill="#D4EBF8"/>
          <ellipse cx="85" cy="35" rx="28" ry="22" fill="#B8E0F6"/>
        </svg>
      </motion.div>

      <motion.div 
        className="absolute top-32 right-[8%] z-10"
        animate={{ x: [0, -40, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      >
        <svg width="100" height="50" viewBox="0 0 100 50" fill="none">
          <ellipse cx="25" cy="30" rx="20" ry="18" fill="#B8E0F6"/>
          <ellipse cx="48" cy="25" rx="25" ry="20" fill="#D4EBF8"/>
          <ellipse cx="72" cy="30" rx="22" ry="18" fill="#B8E0F6"/>
        </svg>
      </motion.div>

      <motion.div 
        className="absolute top-[45%] right-[15%] z-10"
        animate={{ x: [0, 25, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 4 }}
      >
        <svg width="90" height="45" viewBox="0 0 90 45" fill="none">
          <ellipse cx="22" cy="27" rx="18" ry="16" fill="#B8E0F6"/>
          <ellipse cx="42" cy="23" rx="22" ry="18" fill="#D4EBF8"/>
          <ellipse cx="64" cy="27" rx="20" ry="16" fill="#B8E0F6"/>
        </svg>
      </motion.div>

      {/* Paper plane */}
      <motion.div 
        className="absolute top-[35%] left-[10%] z-20"
        animate={{ 
          x: [0, 150, 300],
          y: [0, -30, -10],
          rotate: [0, -5, 5]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
          <path d="M5 25L45 5L30 45L25 30L5 25Z" fill="white" stroke="#E0E0E0" strokeWidth="2"/>
        </svg>
      </motion.div>

      <motion.div 
        className="absolute top-[60%] right-[25%] z-20"
        animate={{ 
          x: [0, -120, -240],
          y: [0, 20, 5],
          rotate: [10, 5, 15]
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 3 }}
      >
        <svg width="45" height="45" viewBox="0 0 50 50" fill="none">
          <path d="M5 25L45 5L30 45L25 30L5 25Z" fill="white" stroke="#E0E0E0" strokeWidth="2"/>
        </svg>
      </motion.div>

      {/* Judul dengan gradient colorful seperti gambar */}
      <motion.div 
        className="text-center z-20 relative mb-8"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.h1
          className="text-7xl md:text-8xl font-black tracking-tight leading-none mb-4"
          style={{ fontFamily: 'Fredoka One, cursive' }}
        >
          <span className="inline-block bg-gradient-to-r from-orange-400 via-yellow-400 to-orange-400 bg-clip-text text-transparent">
            Taman{" "}
          </span>
          <span className="inline-block bg-gradient-to-r from-yellow-400 via-green-400 to-teal-400 bg-clip-text text-transparent">
            Ciptaan{" "}
          </span>
          <span className="inline-block bg-gradient-to-r from-teal-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Tuhan
          </span>
          <motion.span
            className="inline-block ml-3 text-yellow-400"
            animate={{ 
              rotate: [0, -15, 15, -15, 0],
              scale: [1, 1.2, 1, 1.2, 1]
            }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          >
            ⭐
          </motion.span>
        </motion.h1>

        <motion.p 
          className="text-2xl text-gray-700 font-semibold mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Ayo belajar tentang hewan, tumbuhan, dan alam semesta!
        </motion.p>

        <motion.p 
          className="text-lg text-gray-600 font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Created by: <span className="font-bold text-gray-800">Muhammad Ichsan, S.Kom</span>
        </motion.p>
      </motion.div>

      {/* Tombol Mulai Bermain */}
      <motion.button
        className="mt-8 bg-gradient-to-r from-orange-400 via-pink-400 to-red-400 text-white text-3xl font-bold px-16 py-5 rounded-full shadow-2xl z-20 relative border-4 border-white"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        whileHover={{ scale: 1.1, transition: { duration: 0.2 } }}
        whileTap={{ scale: 0.95 }}
        onClick={handleStartGame}
      >
        Mulai Bermain!
      </motion.button>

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

      {/* Bukit hijau dengan SVG wave */}
      <div className="absolute bottom-0 w-full z-10">
        <svg width="100%" height="280" viewBox="0 0 1440 280" fill="none" preserveAspectRatio="none">
          {/* Wave 1 - Paling belakang */}
          <path d="M0,120 C240,160 480,100 720,120 C960,140 1200,100 1440,120 L1440,280 L0,280 Z" fill="#A8D5A8" opacity="0.6"/>
          {/* Wave 2 - Tengah */}
          <path d="M0,140 C240,180 480,130 720,150 C960,170 1200,130 1440,150 L1440,280 L0,280 Z" fill="#8BC88B" opacity="0.8"/>
          {/* Wave 3 - Depan */}
          <path d="M0,160 C240,200 480,150 720,170 C960,190 1200,150 1440,170 L1440,280 L0,280 Z" fill="#6FB86F"/>
        </svg>
      </div>

      {/* Dekorasi di bukit */}
      

      {/* Bunga */}
      <motion.div 
        className="absolute bottom-[120px] left-[22%] z-15"
        animate={{ rotate: [-5, 5, -5] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <div className="text-5xl">🌸</div>
      </motion.div>

     
      {/* Lebah */}
      <motion.div 
        className="absolute bottom-[180px] left-[32%] z-20"
        animate={{ x: [0, 30, 0], y: [0, -15, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="text-4xl">🐝</div>
      </motion.div>

      {/* Pohon */}
      <div className="absolute bottom-[100px] left-[52%] z-15">
        <div className="relative">
          <div className="w-3 h-16 bg-amber-700 rounded mx-auto"></div>
          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-20 h-20 bg-green-600 rounded-full"></div>
          <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-green-500 rounded-full"></div>
        </div>
      </div>

      {/* Bunga kuning */}
      <motion.div 
        className="absolute bottom-[125px] left-[62%] z-15"
        animate={{ rotate: [0, 10, 0] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      >
        <div className="text-4xl">🌻</div>
      </motion.div>

      {/* Rusa */}
      <motion.div 
        className="absolute bottom-[115px] right-[22%] z-20"
        animate={{ x: [0, 10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <div className="text-5xl">🦌</div>
      </motion.div>

      {/* Ladybug */}
      <motion.div 
        className="absolute bottom-[175px] right-[28%] z-20"
        animate={{ y: [0, -20, 0], rotate: [0, 15, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
      >
        <div className="text-3xl">🐞</div>
      </motion.div>

      {/* Bunga kuning kanan */}
      <motion.div 
        className="absolute bottom-[130px] right-[12%] z-15"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="text-5xl">🌻</div>
      </motion.div>

      {/* Modals from SharedModals */}
      <GuideModal showGuide={showGuide} setShowGuide={setShowGuide} handleResetScore={handleResetScore} />
      <ResetConfirmModal showResetConfirm={showResetConfirm} setShowResetConfirm={setShowResetConfirm} confirmResetScore={confirmResetScore} />
      <CreditsModal showCredits={showCredits} setShowCredits={setShowCredits} />
    </div>
  );
}
