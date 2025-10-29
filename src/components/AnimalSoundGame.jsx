import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Star, Heart, Volume2 } from "lucide-react";
import AudioManager from "../utils/AudioManager";
import VolumeControl from "./VolumeControl";

const animals = [
  {
    id: 1,
    name: "Kucing",
    emoji: "🐱",
    sound: "Meow meow!",
    audioType: "cat",
    voiceOverName: "kucing", // Voice over tersedia
    options: [
      { name: "Kucing", emoji: "🐱" },
      { name: "Anjing", emoji: "🐶" },
      { name: "Burung", emoji: "🐦" },
      { name: "Sapi", emoji: "🐮" }
    ]
  },
  {
    id: 2,
    name: "Anjing",
    emoji: "🐶",
    sound: "Woof woof!",
    audioType: "dog",
    voiceOverName: null, // Tidak ada voice over
    options: [
      { name: "Ayam", emoji: "🐔" },
      { name: "Anjing", emoji: "🐶" },
      { name: "Kambing", emoji: "🐐" },
      { name: "Kucing", emoji: "🐱" }
    ]
  },
  {
    id: 3,
    name: "Sapi",
    emoji: "🐮",
    sound: "Moo moo!",
    audioType: "cow",
    voiceOverName: null, // Tidak ada voice over
    options: [
      { name: "Kuda", emoji: "🐴" },
      { name: "Sapi", emoji: "🐮" },
      { name: "Domba", emoji: "🐑" },
      { name: "Babi", emoji: "🐷" }
    ]
  },
  {
    id: 4,
    name: "Ayam",
    emoji: "🐔",
    sound: "Kukuruyuk!",
    audioType: "chicken",
    voiceOverName: null, // Tidak ada voice over
    options: [
      { name: "Bebek", emoji: "🦆" },
      { name: "Burung", emoji: "🐦" },
      { name: "Ayam", emoji: "🐔" },
      { name: "Angsa", emoji: "🦢" }
    ]
  },
  {
    id: 5,
    name: "Burung",
    emoji: "🐦",
    sound: "Kicau kicau!",
    audioType: "bird",
    voiceOverName: "burung", // Voice over tersedia
    options: [
      { name: "Burung", emoji: "🐦" },
      { name: "Ayam", emoji: "🐔" },
      { name: "Bebek", emoji: "🦆" },
      { name: "Elang", emoji: "🦅" }
    ]
  },
  {
    id: 6,
    name: "Bebek",
    emoji: "🦆",
    sound: "Quack quack!",
    audioType: "duck",
    voiceOverName: null, // Tidak ada voice over
    options: [
      { name: "Bebek", emoji: "🦆" },
      { name: "Burung", emoji: "🐦" },
      { name: "Ayam", emoji: "🐔" },
      { name: "Sapi", emoji: "🐮" }
    ]
  },
  {
    id: 7,
    name: "Kambing",
    emoji: "🐐",
    sound: "Mbee mbee!",
    audioType: "goat",
    voiceOverName: null, // Tidak ada voice over
    options: [
      { name: "Kambing", emoji: "🐐" },
      { name: "Burung", emoji: "🐦" },
      { name: "Sapi", emoji: "🐮" },
      { name: "Kuda", emoji: "🐴" }
    ]
  },
  {
    id: 8,
    name: "Kelinci",
    emoji: "🐰",
    sound: "Squeak squeak!",
    audioType: null, // Tidak ada suara binatang
    voiceOverName: "kelinci", // Voice over tersedia
    options: [
      { name: "Kelinci", emoji: "🐰" },
      { name: "Sapi", emoji: "🐮" },
      { name: "Kambing", emoji: "🐐" },
      { name: "Anjing", emoji: "🐶" }
    ]
  },
  {
    id: 9,
    name: "Kupu-Kupu",
    emoji: "🦋",
    sound: "Flap flap!",
    audioType: null, // Tidak ada suara binatang
    voiceOverName: "kupu-kupu", // Voice over tersedia
    options: [
      { name: "Kupu-Kupu", emoji: "🦋" },
      { name: "Lebah", emoji: "🐝" },
      { name: "Burung", emoji: "🐦" },
      { name: "Sapi", emoji: "🐮" }
    ]
  }
];

export default function AnimalSoundGame({ onBack }) {
  const [shuffledAnimals, setShuffledAnimals] = useState([]);
  const [currentAnimalIndex, setCurrentAnimalIndex] = useState(0);
  const [score, setScore] = useState(() => {
    const savedScore = localStorage.getItem('animalSoundGameScore');
    return savedScore ? parseInt(savedScore, 10) : 0;
  });
  const [lives, setLives] = useState(3);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);

  // Shuffle animals on component mount
  useEffect(() => {
    const shuffled = [...animals].sort(() => Math.random() - 0.5);
    setShuffledAnimals(shuffled);
  }, []);

  const animal = shuffledAnimals[currentAnimalIndex];

  useEffect(() => {
    // Ensure music continues playing during game
    AudioManager.enableAutoMusic();
  }, []);

  // Save score to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('animalSoundGameScore', score.toString());
  }, [score]);

  const handleAnswer = (selectedAnswer) => {
    const correct = selectedAnswer === animal.name;
    setIsCorrect(correct);
    setShowFeedback(true);

    // Play audio feedback
    if (correct) {
      AudioManager.playSuccessSound();
      AudioManager.playCorrectVoiceOver(); // Play random voice over
      setScore(score + 100);
    } else {
      AudioManager.playErrorSound();
      AudioManager.playWrongVoiceOver(); // Play random wrong voice over
      setLives(lives - 1);
    }

    setTimeout(() => {
      setShowFeedback(false);
      if (correct) {
        if (currentAnimalIndex === shuffledAnimals.length - 1) {
          setGameWon(true);
        } else {
          setCurrentAnimalIndex(currentAnimalIndex + 1);
        }
      } else if (lives === 1) {
        setGameOver(true);
      }
    }, 2000);
  };

  const playAnimalSound = () => {
    AudioManager.resumeAudioContext(); // Resume if suspended
    
    // Play voice over first, then animal sound (if exists)
    if (animal.voiceOverName) {
      AudioManager.playAnimalVoiceOver(animal.voiceOverName, animal.audioType);
    } else if (animal.audioType) {
      // If no voice over, just play animal sound
      AudioManager.playAnimalSound(animal.audioType);
    }
  };

  const handleBackClick = () => {
    AudioManager.playClickSound();
    onBack();
  };

  const resetGame = () => {
    // Shuffle ulang saat reset
    const shuffled = [...animals].sort(() => Math.random() - 0.5);
    setShuffledAnimals(shuffled);
    setCurrentAnimalIndex(0);
    setScore(0);
    setLives(3);
    setShowFeedback(false);
    setGameOver(false);
    setGameWon(false);
  };

  if (gameOver || gameWon) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-purple-400 via-pink-300 to-yellow-300 flex items-center justify-center p-6">
        <motion.div
          className="bg-white rounded-3xl p-8 shadow-2xl text-center max-w-md"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1, type: "spring", bounce: 0.6 }}
        >
          <div className="text-8xl mb-4">
            {gameWon ? "🏆" : "😢"}
          </div>
          <h2 className="text-3xl font-bold mb-4 text-gray-800">
            {gameWon ? "Selamat!" : "Game Over"}
          </h2>
          <p className="text-xl text-gray-600 mb-2">
            Skor Akhir: <span className="font-bold text-yellow-600">{score}</span>
          </p>
          <p className="text-lg text-gray-500 mb-6">
            {gameWon 
              ? "Kamu hebat! Semua hewan berhasil ditebak!" 
              : "Jangan menyerah! Coba lagi ya!"
            }
          </p>
          <div className="flex gap-4 justify-center">
            <motion.button
              className="bg-blue-500 text-white px-6 py-3 rounded-full font-bold hover:bg-blue-600 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={resetGame}
            >
              Main Lagi
            </motion.button>
            <motion.button
              className="bg-gray-500 text-white px-6 py-3 rounded-full font-bold hover:bg-gray-600 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onBack}
            >
              Kembali
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-400 via-green-300 to-yellow-300 p-6">
      {/* Header */}
      <motion.div 
        className="flex items-center justify-between mb-8 relative"
        style={{ zIndex: 999900 }}
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <motion.button
          onClick={handleBackClick}
          className="bg-white/90 p-3 rounded-full shadow-lg flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft className="w-5 h-5 text-blue-600" />
          <span className="text-blue-600 font-semibold">Kembali</span>
        </motion.button>

        <div className="flex items-center gap-4">
          <div className="bg-white/90 px-4 py-2 rounded-full flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-500" />
            <span className="font-bold text-gray-700">{score}</span>
          </div>
          <div className="bg-white/90 px-4 py-2 rounded-full flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-500" />
            <span className="font-bold text-gray-700">{lives}</span>
          </div>
          <VolumeControl />
        </div>
      </motion.div>

      {/* Game Content */}
      <div className="max-w-2xl mx-auto">
        {/* Progress */}
        <motion.div 
          className="bg-white/20 rounded-full h-4 mb-8 overflow-hidden"
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
        >
          <motion.div 
            className="bg-gradient-to-r from-green-400 to-blue-500 h-full rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: `${((currentAnimalIndex + 1) / shuffledAnimals.length) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </motion.div>

        {/* Question */}
        <motion.div
          className="text-center mb-8"
          key={currentAnimalIndex}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
        >
          <h2 className="text-3xl font-bold text-white mb-4 drop-shadow-lg">
            🎵 Hewan apa yang bersuara seperti ini?
          </h2>
          
          <motion.div
            className="bg-white/90 rounded-3xl p-8 shadow-2xl mb-6 mx-auto max-w-md"
            whileHover={{ scale: 1.02 }}
          >
            <motion.button
              className="bg-blue-500 text-white px-8 py-4 rounded-full font-bold text-xl hover:bg-blue-600 transition-colors flex items-center gap-3 mx-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={playAnimalSound}
            >
              <Volume2 className="w-6 h-6" />
              Dengarkan Suara Hewan!
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Options */}
        <div className="grid grid-cols-2 gap-4">
          {animal && animal.options && animal.options.map((option, index) => (
            <motion.button
              key={option.name}
              className="bg-white/90 p-6 rounded-2xl shadow-lg hover:bg-white transition-all flex flex-col items-center justify-center gap-2"
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: index * 0.1, type: "spring", bounce: 0.6 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                AudioManager.playClickSound();
                handleAnswer(option.name);
              }}
              disabled={showFeedback}
            >
              <motion.span 
                className="text-6xl"
                whileHover={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ duration: 0.5 }}
              >
                {option.emoji}
              </motion.span>
              <span className="font-bold text-lg text-gray-700">{option.name}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Feedback */}
      <AnimatePresence>
        {showFeedback && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className={`bg-white rounded-3xl p-8 shadow-2xl text-center max-w-md ${
                isCorrect ? 'border-4 border-green-400' : 'border-4 border-red-400'
              }`}
              initial={{ scale: 0, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0, y: 50 }}
            >
              <div className="text-8xl mb-4">
                {isCorrect ? "🎉" : "😔"}
              </div>
              <h3 className={`text-3xl font-bold mb-4 ${
                isCorrect ? 'text-green-600' : 'text-red-600'
              }`}>
                {isCorrect ? "Benar!" : "Salah!"}
              </h3>
              <p className="text-xl text-gray-600">
                {isCorrect 
                  ? `Ya! Itu adalah ${animal.name}!` 
                  : `Jawaban yang benar adalah ${animal.name}`
                }
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}