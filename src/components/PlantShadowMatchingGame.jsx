import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Star, Heart } from "lucide-react";
import AudioManager from "../utils/AudioManager";
import VolumeControl from "./VolumeControl";
import { DragClone, useDragClone } from "../utils/dragClone";

// Data tumbuhan dengan emoji
const plantData = [
  {
    id: 1,
    name: "Apel",
    emoji: "🍎",
    shadow: "🌑",
    color: "#FF4D4F",
    fact: "Apel kaya serat dan baik untuk pencernaan."
  },
  {
    id: 2,
    name: "Pisang",
    emoji: "🍌",
    shadow: "🌑",
    color: "#FFD966",
    fact: "Pisang mengandung kalium tinggi yang baik untuk jantung."
  },
  {
    id: 3,
    name: "Jeruk",
    emoji: "🍊",
    shadow: "🌑",
    color: "#FFA500",
    fact: "Jeruk sumber vitamin C yang membantu daya tahan tubuh."
  },
  {
    id: 4,
    name: "Anggur",
    emoji: "🍇",
    shadow: "🌑",
    color: "#7B3F00",
    fact: "Anggur bisa dimakan segar atau dijadikan jus dan kismis."
  },
  {
    id: 5,
    name: "Nanas",
    emoji: "🍍",
    shadow: "🌑",
    color: "#FFD12A",
    fact: "Nanas mengandung enzim bromelain yang membantu pencernaan."
  },
  {
    id: 6,
    name: "Semangka",
    emoji: "🍉",
    shadow: "🌑",
    color: "#FF4B4B",
    fact: "Semangka mengandung banyak air, bagus untuk menghidrasi tubuh."
  },
  {
    id: 7,
    name: "Stroberi",
    emoji: "🍓",
    shadow: "🌑",
    color: "#FF2D55",
    fact: "Stroberi kaya akan antioksidan dan vitamin C."
  },
  {
    id: 8,
    name: "Melon",
    emoji: "🍈",
    shadow: "🌑",
    color: "#9AD34D",
    fact: "Melon juga banyak mengandung air dan cocok untuk camilan segar."
  },
  {
    id: 9,
    name: "Kiwi",
    emoji: "🥝",
    shadow: "🌑",
    color: "#7ED957",
    fact: "Kiwi kecil tapi kaya vitamin C dan serat."
  },
  {
    id: 10,
    name: "Mangga",
    emoji: "🥭",
    shadow: "🌑",
    color: "#FFB347",
    fact: "Mangga disebut 'raja buah' karena rasanya manis dan kaya nutrisi."
  },
  {
    id: 11,
    name: "Kelapa",
    emoji: "🥥",
    shadow: "🌑",
    color: "#D2B48C",
    fact: "Air kelapa menyegarkan dan kaya elektrolit alami."
  },
  {
    id: 12,
    name: "Pir",
    emoji: "🍐",
    shadow: "🌑",
    color: "#C9E265",
    fact: "Pir lembut dan mengandung serat yang baik untuk pencernaan."
  },
  {
    id: 13,
    name: "Persik",
    emoji: "🍑",
    shadow: "🌑",
    color: "#FFB6C1",
    fact: "Persik memiliki kulit berbulu dan rasa manis segar."
  },
  {
    id: 14,
    name: "Ceri",
    emoji: "🍒",
    shadow: "🌑",
    color: "#D7263D",
    fact: "Ceri kecil namun penuh antioksidan dan rasa manis asam."
  },
  {
    id: 15,
    name: "Tomat",
    emoji: "🍅",
    shadow: "🌑",
    color: "#FF6347",
    fact: "Tomat secara botanikal adalah buah dan kaya likopen yang baik untuk jantung."
  },
  {
    id: 16,
    name: "Mawar",
    emoji: "🌹",
    shadow: "🌑",
    color: "#E02020",
    fact: "Mawar sering dipakai sebagai simbol cinta dan memiliki banyak varietas."
  },
  {
    id: 17,
    name: "Bunga Matahari",
    emoji: "🌻",
    shadow: "🌑",
    color: "#FFD23F",
    fact: "Bunga matahari mengikuti arah matahari saat tumbuh (heliotropisme)."
  },
  {
    id: 18,
    name: "Tulip",
    emoji: "🌷",
    shadow: "🌑",
    color: "#FF6FA3",
    fact: "Tulip terkenal di Belanda dan datang dalam berbagai warna cerah."
  },
  {
    id: 19,
    name: "Pohon Ek",
    emoji: "🌳",
    shadow: "🌑",
    color: "#5A8F29",
    fact: "Pohon ek bisa hidup sangat lama dan sering menjadi rumah bagi banyak hewan."
  },
  {
    id: 20,
    name: "Palem",
    emoji: "🌴",
    shadow: "🌑",
    color: "#2FAF5B",
    fact: "Palem sering tumbuh di daerah tropis dan pantai, terkenal sebagai pohon ikonik pantai."
  }
];

export default function PlantShadowMatchingGame({ onBack }) {
  const [shuffledPlants, setShuffledPlants] = useState([]);
  const [currentPlantIndex, setCurrentPlantIndex] = useState(0);
  const [score, setScore] = useState(() => {
    const savedScore = localStorage.getItem('plantShadowMatchingGameScore');
    return savedScore ? parseInt(savedScore, 10) : 0;
  });
  const [lives, setLives] = useState(3);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [draggedPlant, setDraggedPlant] = useState(null);
  const [plantOptions, setPlantOptions] = useState([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showFact, setShowFact] = useState(false);
  const [matchedPlants, setMatchedPlants] = useState([]);
  const [touchedPlant, setTouchedPlant] = useState(null);
  
  // Drag clone for visual feedback
  const { dragClone, position, startDrag, endDrag } = useDragClone();

  // Shuffle plants on mount
  useEffect(() => {
    const shuffled = [...plantData].sort(() => Math.random() - 0.5);
    setShuffledPlants(shuffled);
  }, []);

  const currentPlant = shuffledPlants[currentPlantIndex];

  // Generate plant options when plant changes
  useEffect(() => {
    if (currentPlant && shuffledPlants.length > 0) {
      // Get current plant
      const correctPlant = currentPlant;
      
      // Get 2 random wrong plants
      const wrongPlants = shuffledPlants
        .filter(item => item.id !== currentPlant.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 2);
      
      // Combine and shuffle
      const options = [correctPlant, ...wrongPlants].sort(() => Math.random() - 0.5);
      setPlantOptions(options);
    }
  }, [currentPlant, currentPlantIndex, shuffledPlants]);

  // Enable background music
  useEffect(() => {
    AudioManager.enableAutoMusic();
  }, []);

  // Save score to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('plantShadowMatchingGameScore', score.toString());
  }, [score]);

  // Loading state
  if (!currentPlant || shuffledPlants.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-300 via-teal-300 to-blue-300 flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <div className="text-6xl mb-4 animate-bounce">🌻</div>
          <p className="text-2xl font-bold text-white">Memuat permainan...</p>
        </motion.div>
      </div>
    );
  }

  const handleDragStart = (e, plant) => {
    setDraggedPlant(plant);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (!draggedPlant) return;

    checkMatch(draggedPlant);
    setDraggedPlant(null);
  };

  const checkMatch = (plant) => {
    if (!plant) return;

    // Check if correct match
    if (plant.id === currentPlant.id) {
      // Correct!
      setIsCorrect(true);
      setShowFeedback(true);
      setShowFact(true);
      setMatchedPlants([...matchedPlants, plant.id]);
      AudioManager.playSuccessSound();
      AudioManager.playCorrectVoiceOver(); // Play random voice over
      setScore(prev => prev + 100);

      setTimeout(() => {
        setShowFeedback(false);
        setShowFact(false);
        
        // Move to next plant
        if (currentPlantIndex === shuffledPlants.length - 1) {
          setGameWon(true);
        } else {
          setCurrentPlantIndex(prev => prev + 1);
        }
      }, 4000);
    } else {
      // Wrong!
      setIsCorrect(false);
      setShowFeedback(true);
      AudioManager.playErrorSound();
      AudioManager.playWrongVoiceOver(); // Play random wrong voice over
      
      setLives(prev => {
        const newLives = prev - 1;
        if (newLives === 0) {
          setTimeout(() => setGameOver(true), 2500);
        }
        return newLives;
      });

      setTimeout(() => {
        setShowFeedback(false);
      }, 2500);
    }
  };

  // Touch handlers for mobile with visual feedback
  const handleTouchStart = (e, plant) => {
    setTouchedPlant(plant);
    const touch = e.touches[0];
    
    // Create clone content for visual feedback
    const cloneContent = (
      <div className="text-6xl animate-pulse">
        {plant.emoji}
      </div>
    );
    
    startDrag(cloneContent, touch.clientX, touch.clientY);
  };

  const handleTouchEnd = (e) => {
    if (!touchedPlant) return;

    const touch = e.changedTouches[0];
    const element = document.elementFromPoint(touch.clientX, touch.clientY);
    
    if (element && element.closest('[data-droppable="true"]')) {
      checkMatch(touchedPlant);
    }
    
    setTouchedPlant(null);
    endDrag(); // End drag clone
  };

  const handleBackClick = () => {
    AudioManager.playClickSound();
    onBack();
  };

  const resetGame = () => {
    const shuffled = [...plantData].sort(() => Math.random() - 0.5);
    setShuffledPlants(shuffled);
    setCurrentPlantIndex(0);
    setScore(0);
    setLives(3);
    setGameOver(false);
    setGameWon(false);
    setShowFeedback(false);
    setShowFact(false);
    setMatchedPlants([]);
    AudioManager.playClickSound();
  };

  if (gameOver || gameWon) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-300 via-teal-300 to-blue-300 flex items-center justify-center p-6">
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
            {gameWon ? "Hebat Sekali!" : "Game Over"}
          </h2>
          <p className="text-xl text-gray-600 mb-2">
            Skor Akhir: <span className="font-bold text-green-600">{score}</span>
          </p>
          <p className="text-lg text-gray-500 mb-6">
            {gameWon 
              ? "Kamu berhasil mencocokkan semua tumbuhan dengan bayangannya!" 
              : "Jangan menyerah! Coba lagi ya!"
            }
          </p>
          <div className="flex gap-4 justify-center">
            <motion.button
              className="bg-green-500 text-white px-6 py-3 rounded-full font-bold hover:bg-green-600 transition-colors"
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
              onClick={handleBackClick}
            >
              Kembali
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-300 via-teal-300 to-blue-300 p-4 flex flex-col">
      {/* Header */}
      <motion.div 
        className="flex items-center justify-between mb-6 relative"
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
          <ArrowLeft className="w-5 h-5 text-green-600" />
          <span className="text-green-600 font-semibold">Kembali</span>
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

      {/* Title */}
      <motion.div
        className="text-center mb-6"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">
          🔍 Tebak Bayangan Tumbuhan
        </h1>
        <p className="text-xl text-white/90 font-semibold">
          Tarik gambar tumbuhan ke bayangannya!
        </p>
      </motion.div>

      {/* Progress */}
      <div className="mb-6">
        <div className="bg-white/30 rounded-full h-3 overflow-hidden max-w-md mx-auto">
          <motion.div
            className="bg-gradient-to-r from-green-400 to-teal-500 h-full"
            initial={{ width: 0 }}
            animate={{ width: `${((currentPlantIndex + 1) / shuffledPlants.length) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <p className="text-center text-white font-semibold mt-2">
          Tumbuhan {currentPlantIndex + 1} dari {shuffledPlants.length}
        </p>
      </div>

      {/* Game Area */}
      <div className="flex-1 flex flex-col items-center justify-center gap-12 px-4">
        {/* Drop Zone - Shadow */}
        <motion.div
          className="relative"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          key={currentPlantIndex}
        >
          <motion.div
            className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl p-12 shadow-2xl border-4 border-dashed border-white min-w-[320px]"
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            data-droppable="true"
            whileHover={{ scale: 1.02, borderColor: "#ffffff" }}
          >
            <div className="text-center">
              <motion.div
                className={`text-9xl mb-4 ${isCorrect && showFeedback ? '' : 'filter brightness-0'}`}
                animate={{ 
                  scale: [1, 1.05, 1],
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                {currentPlant.emoji}
              </motion.div>
              <h3 className="text-2xl font-bold text-black mb-2">
                {isCorrect && showFeedback ? `✨ ${currentPlant.name}!` : "🤔 Gambar Apakah Ini?"}
              </h3>
              <p className="text-lg text-black/80">
                {isCorrect && showFeedback ? "Benar sekali!" : "Tarik gambar yang tepat ke sini!"}
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Plant Options */}
        <div className="flex gap-4 justify-center overflow-x-auto pb-2 w-full max-w-full px-2">
          {plantOptions.map((plant, index) => (
            <motion.div
              key={`${plant.id}-${index}`}
              className="bg-white/90 rounded-2xl p-4 shadow-xl cursor-grab active:cursor-grabbing border-4 border-white flex-shrink-0"
              draggable
              onDragStart={(e) => handleDragStart(e, plant)}
              onTouchStart={(e) => handleTouchStart(e, plant)}
              onTouchEnd={handleTouchEnd}
              initial={{ scale: 0, rotate: 90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileDrag={{ scale: 1.2, rotate: 10 }}
            >
              <div className="text-center">
                <div className="text-5xl mb-2">{plant.emoji}</div>
                <p className="text-xs font-bold text-gray-700 whitespace-nowrap">{plant.name}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Feedback and Fact Combined - Center */}
      <AnimatePresence>
        {showFeedback && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className={`${isCorrect ? 'bg-green-500 border-4 border-green-400' : 'bg-white border-4 border-red-400'} rounded-3xl p-8 shadow-2xl text-center max-w-md w-full`}
              initial={{ scale: 0, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0, y: 20 }}
              transition={{ type: "spring", bounce: 0.5 }}
            >
              <div className="text-8xl mb-4">
                {isCorrect ? "🎉" : "😔"}
              </div>
              <h3 className={`text-3xl font-bold mb-4 ${isCorrect ? 'text-white' : 'text-red-600'}`}>
                {isCorrect ? "Benar Sekali!" : "Salah!"}
              </h3>
              {isCorrect ? (
                showFact && (
                  <>
                    <div className="border-t-2 border-white/30 my-3"></div>
                    <p className="text-sm font-semibold mb-1 text-white">💡 Tahukah Kamu?</p>
                    <p className="text-base font-semibold text-white">{currentPlant.fact}</p>
                  </>
                )
              ) : (
                <p className="text-xl text-gray-600">
                  Jawaban yang benar adalah {currentPlant.name}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Drag Clone Visual Feedback */}
      <DragClone content={dragClone} position={position} />
    </div>
  );
}
