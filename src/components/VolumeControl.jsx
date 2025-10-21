import { motion } from "framer-motion";
import { Volume2, VolumeX, Music, Minus, Plus } from "lucide-react";
import { useState } from "react";
import AudioManager from "../utils/AudioManager";

export default function VolumeControl({ className = "" }) {
  const [showVolumePanel, setShowVolumePanel] = useState(false);
  const [musicVolume, setMusicVolume] = useState(AudioManager.getMusicVolume());
  const [soundVolume, setSoundVolume] = useState(AudioManager.getSoundVolume());
  const [musicEnabled, setMusicEnabled] = useState(AudioManager.isMusicEnabled());
  const [soundEnabled, setSoundEnabled] = useState(AudioManager.isSoundEnabled());

  const handleMusicVolumeChange = (change) => {
    const newVolume = Math.max(0, Math.min(1, musicVolume + change));
    setMusicVolume(newVolume);
    AudioManager.setMusicVolume(newVolume);
    AudioManager.playClickSound();
  };

  const handleSoundVolumeChange = (change) => {
    const newVolume = Math.max(0, Math.min(1, soundVolume + change));
    setSoundVolume(newVolume);
    AudioManager.setSoundVolume(newVolume);
    AudioManager.playClickSound();
  };

  const handleMusicToggle = () => {
    const newState = AudioManager.toggleMusic();
    setMusicEnabled(newState);
    AudioManager.playClickSound();
  };

  const handleSoundToggle = () => {
    const newState = AudioManager.toggleSound();
    setSoundEnabled(newState);
    AudioManager.playClickSound();
  };

  const toggleVolumePanel = () => {
    setShowVolumePanel(!showVolumePanel);
    AudioManager.playClickSound();
  };

  return (
    <div className={`relative ${className}`} style={{ zIndex: 999998 }}>
      {/* Volume Control Button */}
      <motion.button
        className="bg-white/95 backdrop-blur-sm p-3 rounded-full shadow-2xl hover:shadow-xl transition-all duration-300 border-2 border-purple-300"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggleVolumePanel}
      >
        <Volume2 className="text-purple-500 w-6 h-6" />
      </motion.button>

      {/* Volume Panel - Using absolute positioning relative to button */}
      {showVolumePanel && (
        <>
          {/* Backdrop overlay - untuk menutup panel saat klik di luar */}
          <div 
            className="fixed inset-0"
            style={{ zIndex: 999997 }}
            onClick={toggleVolumePanel}
          />
          
          <motion.div
            className="absolute top-full right-0 mt-2 bg-white rounded-2xl p-4 shadow-2xl border-2 border-purple-200 min-w-[280px]"
            style={{ zIndex: 999999 }}
            initial={{ scale: 0, opacity: 0, y: -20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: -20 }}
            transition={{ type: "spring", bounce: 0.3 }}
          >
          <div className="space-y-4">
            {/* Header */}
            <div className="text-center">
              <h3 className="text-lg font-bold text-gray-800 mb-2">🎵 Pengaturan Audio</h3>
            </div>

            {/* Music Controls */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <motion.button
                    className={`p-2 rounded-full transition-all ${musicEnabled ? 'bg-blue-500 text-white' : 'bg-gray-300 text-gray-600'}`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleMusicToggle}
                  >
                    <Music className="w-4 h-4" />
                  </motion.button>
                  <span className="text-sm font-semibold text-gray-700">Musik</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <motion.button
                    className="bg-gray-200 hover:bg-gray-300 p-1 rounded-full"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleMusicVolumeChange(-0.1)}
                    disabled={!musicEnabled}
                  >
                    <Minus className="w-3 h-3" />
                  </motion.button>
                  
                  <div className="w-16 bg-gray-200 rounded-full h-2 relative">
                    <div 
                      className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${musicVolume * 100}%` }}
                    />
                  </div>
                  
                  <motion.button
                    className="bg-gray-200 hover:bg-gray-300 p-1 rounded-full"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleMusicVolumeChange(0.1)}
                    disabled={!musicEnabled}
                  >
                    <Plus className="w-3 h-3" />
                  </motion.button>
                </div>
              </div>
              
              <div className="text-xs text-gray-500 text-center">
                Volume: {Math.round(musicVolume * 100)}%
              </div>
            </div>

            {/* Sound Effects Controls */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <motion.button
                    className={`p-2 rounded-full transition-all ${soundEnabled ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-600'}`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSoundToggle}
                  >
                    {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                  </motion.button>
                  <span className="text-sm font-semibold text-gray-700">Efek Suara</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <motion.button
                    className="bg-gray-200 hover:bg-gray-300 p-1 rounded-full"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleSoundVolumeChange(-0.1)}
                    disabled={!soundEnabled}
                  >
                    <Minus className="w-3 h-3" />
                  </motion.button>
                  
                  <div className="w-16 bg-gray-200 rounded-full h-2 relative">
                    <div 
                      className="bg-green-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${soundVolume * 100}%` }}
                    />
                  </div>
                  
                  <motion.button
                    className="bg-gray-200 hover:bg-gray-300 p-1 rounded-full"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleSoundVolumeChange(0.1)}
                    disabled={!soundEnabled}
                  >
                    <Plus className="w-3 h-3" />
                  </motion.button>
                </div>
              </div>
              
              <div className="text-xs text-gray-500 text-center">
                Volume: {Math.round(soundVolume * 100)}%
              </div>
            </div>

            {/* Test Sound Button */}
            <div className="border-t pt-3">
              <motion.button
                className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg text-sm font-semibold transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  AudioManager.playAnimalSound('cat');
                }}
              >
                🐱 Test Suara Kucing
              </motion.button>
            </div>

            {/* Close button */}
            <motion.button
              className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 py-2 rounded-lg text-sm font-semibold transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={toggleVolumePanel}
            >
              Tutup
            </motion.button>
          </div>
        </motion.div>
        </>
      )}
    </div>
  );
}