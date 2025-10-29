import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Star, Heart, RotateCcw, Eye, Shuffle } from "lucide-react";
import AudioManager from "../utils/AudioManager";
import VolumeControl from "./VolumeControl";

// Data puzzle hewan dengan gambar asli - disesuaikan dengan AnimalSoundGame
const animalPuzzles = [
  {
    id: 1,
    name: "Kucing",
    image: "/assets/puzzle/kucing.jpg",
    audioType: "cat",
    difficulty: "easy",
    gridSize: { rows: 2, cols: 2 },
    totalPieces: 4
  },
  {
    id: 2,
    name: "Kambing", 
    image: "/assets/puzzle/kambing.jpg",
    audioType: "goat",
    difficulty: "medium",
    gridSize: { rows: 2, cols: 3 },
    totalPieces: 6
  },
  {
    id: 3,
    name: "Gajah",
    image: "/assets/puzzle/gajah.jpg",
    audioType: "cow",
    difficulty: "easy",
    gridSize: { rows: 2, cols: 2 },
    totalPieces: 4
  },
  {
    id: 4,
    name: "Kucing Kedua",
    image: "/assets/puzzle/kucing2.jpg",
    audioType: "cat",
    difficulty: "medium",
    gridSize: { rows: 2, cols: 3 },
    totalPieces: 6
  },
  {
    id: 5,
    name: "Sapi",
    image: "/assets/puzzle/sapi.jpg",
    audioType: "cow",
    difficulty: "easy",
    gridSize: { rows: 2, cols: 2 },
    totalPieces: 4
  },
  {
    id: 6,
    name: "Hewan 1",
    image: "/assets/puzzle/1.jpg",
    audioType: "bird",
    difficulty: "easy",
    gridSize: { rows: 2, cols: 2 },
    totalPieces: 4
  },
  {
    id: 7,
    name: "Hewan 2",
    image: "/assets/puzzle/2.jpg",
    audioType: "cat",
    difficulty: "medium",
    gridSize: { rows: 2, cols: 3 },
    totalPieces: 6
  },
  {
    id: 8,
    name: "Hewan 3",
    image: "/assets/puzzle/3.jpg",
    audioType: "dog",
    difficulty: "easy",
    gridSize: { rows: 2, cols: 2 },
    totalPieces: 4
  },
  {
    id: 9,
    name: "Hewan 4",
    image: "/assets/puzzle/4.jpg",
    audioType: "cow",
    difficulty: "medium",
    gridSize: { rows: 2, cols: 3 },
    totalPieces: 6
  },
  {
    id: 10,
    name: "Hewan 5",
    image: "/assets/puzzle/5.jpg",
    audioType: "goat",
    difficulty: "easy",
    gridSize: { rows: 2, cols: 2 },
    totalPieces: 4
  },
  {
    id: 11,
    name: "Hewan 6",
    image: "/assets/puzzle/6.jpg",
    audioType: "duck",
    difficulty: "medium",
    gridSize: { rows: 2, cols: 3 },
    totalPieces: 6
  },
  {
    id: 12,
    name: "Hewan 7",
    image: "/assets/puzzle/7.jpg",
    audioType: "chicken",
    difficulty: "easy",
    gridSize: { rows: 2, cols: 2 },
    totalPieces: 4
  },
  {
    id: 13,
    name: "Hewan 8",
    image: "/assets/puzzle/8.jpg",
    audioType: "bird",
    difficulty: "medium",
    gridSize: { rows: 2, cols: 3 },
    totalPieces: 6
  },
  {
    id: 14,
    name: "Hewan 9",
    image: "/assets/puzzle/9.jpg",
    audioType: "cat",
    difficulty: "easy",
    gridSize: { rows: 2, cols: 2 },
    totalPieces: 4
  }
];

export default function AnimalPuzzleGame({ onBack }) {
  const [shuffledPuzzles, setShuffledPuzzles] = useState([]);
  const [currentPuzzleIndex, setCurrentPuzzleIndex] = useState(0);
  const [puzzlePieces, setPuzzlePieces] = useState([]);
  const [score, setScore] = useState(() => {
    const savedScore = localStorage.getItem('animalPuzzleGameScore');
    return savedScore ? parseInt(savedScore, 10) : 0;
  });
  const [lives, setLives] = useState(3);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [showPreview, setShowPreview] = useState(true);
  const [moves, setMoves] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [draggedItem, setDraggedItem] = useState(null);

  // Shuffle puzzles on component mount
  useEffect(() => {
    const shuffled = [...animalPuzzles].sort(() => Math.random() - 0.5);
    setShuffledPuzzles(shuffled);
  }, []);

  const puzzle = shuffledPuzzles[currentPuzzleIndex];

  useEffect(() => {
    // Ensure music continues playing during game
    AudioManager.enableAutoMusic();
    if (puzzle) {
      initializePuzzle();
    }
  }, [currentPuzzleIndex, shuffledPuzzles]);

  useEffect(() => {
    // Timer
    const timer = setInterval(() => {
      if (!isCompleted && !gameOver && !gameWon) {
        setTimeElapsed(prev => prev + 1);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [isCompleted, gameOver, gameWon]);

  useEffect(() => {
    // Hide preview after 2 seconds (lebih cepat untuk anak 4 tahun)
    const previewTimer = setTimeout(() => {
      setShowPreview(false);
    }, 2000);

    return () => clearTimeout(previewTimer);
  }, [currentPuzzleIndex]);

  // Save score to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('animalPuzzleGameScore', score.toString());
  }, [score]);

  // Loading state while puzzles are being shuffled
  if (!puzzle || shuffledPuzzles.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-400 via-blue-300 to-purple-300 flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <div className="text-6xl mb-4 animate-bounce">🧩</div>
          <p className="text-2xl font-bold text-white">Memuat puzzle...</p>
        </motion.div>
      </div>
    );
  }

  const initializePuzzle = (showPreviewOnInit = true) => {
    if (!puzzle) return;
    
    // Create puzzle pieces based on grid size
    const pieces = [];
    const { rows, cols } = puzzle.gridSize;
    
    for (let i = 0; i < puzzle.totalPieces; i++) {
      pieces.push({
        id: i,
        correctPosition: i,
        currentPosition: i,
        row: Math.floor(i / cols),
        col: i % cols
      });
    }
    
    // Shuffle pieces
    const shuffledPieces = [...pieces].sort(() => Math.random() - 0.5);
    shuffledPieces.forEach((piece, index) => {
      piece.currentPosition = index;
    });
    
    setPuzzlePieces(shuffledPieces);
    setMoves(0);
    setTimeElapsed(0);
    setIsCompleted(false);
    setShowPreview(showPreviewOnInit);
  };

  const handlePieceSwap = (index1, index2) => {
    if (isCompleted || showPreview || index1 === index2) return;

    const newPieces = [...puzzlePieces];
    
    // Swap pieces
    [newPieces[index1], newPieces[index2]] = [newPieces[index2], newPieces[index1]];
    
    // Update positions
    newPieces[index1].currentPosition = index1;
    newPieces[index2].currentPosition = index2;
    
    setPuzzlePieces(newPieces);
    setMoves(prev => prev + 1);
    AudioManager.playClickSound();

    // Check if puzzle is solved
    checkPuzzleCompletion(newPieces);
  };

  const checkPuzzleCompletion = (pieces) => {
    const isCorrect = pieces.every((piece, index) => piece.correctPosition === piece.currentPosition && piece.currentPosition === index);
    
    if (isCorrect) {
      setIsCompleted(true);
      AudioManager.playSuccessSound();
      AudioManager.playAnimalSound(puzzle.audioType);
      
      // Calculate score based on moves and time (lebih mudah untuk anak 4 tahun)
      const timeBonus = Math.max(0, 45 - timeElapsed) * 5; // Lebih banyak waktu
      const moveBonus = Math.max(0, 15 - moves) * 10; // Lebih toleran dengan gerakan
      const difficultyBonus = puzzle.totalPieces === 4 ? 100 : 150; // Bonus berdasarkan jumlah piece
      const completionBonus = 50; // Bonus tambahan untuk menyelesaikan
      const totalScore = difficultyBonus + timeBonus + moveBonus + completionBonus;
      
      setScore(prev => prev + totalScore);

      // Move to next puzzle after delay (lebih cepat untuk anak)
      setTimeout(() => {
        if (currentPuzzleIndex === shuffledPuzzles.length - 1) {
          setGameWon(true);
        } else {
          setCurrentPuzzleIndex(prev => prev + 1);
        }
      }, 2000);
    }
  };

  const resetPuzzle = () => {
    initializePuzzle(false); // Don't show preview on reset
    AudioManager.playClickSound();
  };

  const showSolution = () => {
    setShowPreview(true);
    AudioManager.playClickSound();
    setTimeout(() => setShowPreview(false), 2000); // Lebih cepat
  };

  const shufflePieces = () => {
    if (moves > 0) {
      setLives(prev => {
        const newLives = prev - 1;
        if (newLives === 0) {
          setGameOver(true);
        }
        return newLives;
      });
    }
    initializePuzzle(false); // Don't show preview on shuffle
    AudioManager.playClickSound();
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleBackClick = () => {
    AudioManager.playClickSound();
    onBack();
  };

  // Drag and drop handlers with touch support
  const handleDragStart = (e, index) => {
    setDraggedItem(index);
    e.dataTransfer.effectAllowed = "move";
    // Add visual feedback
    if (e.target) {
      e.target.style.opacity = '0.5';
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e, dropIndex) => {
    e.preventDefault();
    if (draggedItem !== null && draggedItem !== dropIndex) {
      handlePieceSwap(draggedItem, dropIndex);
    }
    setDraggedItem(null);
  };
  
  const handleDragEnd = (e) => {
    if (e.target) {
      e.target.style.opacity = '1';
    }
    setDraggedItem(null);
  };
  
  // Touch handlers for mobile with proper drop detection
  const handleTouchStart = (e, index) => {
    if (showPreview || isCompleted) return;
    setDraggedItem(index);
    // Don't preventDefault here to avoid passive event listener warning
  };
  
  const handleTouchMove = (e) => {
    if (draggedItem === null) return;
    // Prevent scrolling only when actually dragging
    if (e.cancelable) {
      e.preventDefault();
    }
  };
  
  const handleTouchEnd = (e) => {
    if (draggedItem === null) return;
    
    const touch = e.changedTouches[0];
    const element = document.elementFromPoint(touch.clientX, touch.clientY);
    
    // Find the target piece element
    const targetPiece = element?.closest('[data-piece-index]');
    if (targetPiece) {
      const targetIndex = parseInt(targetPiece.getAttribute('data-piece-index'));
      if (targetIndex !== draggedItem && !isNaN(targetIndex)) {
        handlePieceSwap(draggedItem, targetIndex);
      }
    }
    
    setDraggedItem(null);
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
              ? "Semua puzzle berhasil diselesaikan! Kamu hebat!" 
              : "Jangan menyerah! Coba lagi ya!"
            }
          </p>
          <div className="flex gap-4 justify-center">
            <motion.button
              className="bg-blue-500 text-white px-6 py-3 rounded-full font-bold hover:bg-blue-600 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const shuffled = [...animalPuzzles].sort(() => Math.random() - 0.5);
                setShuffledPuzzles(shuffled);
                setCurrentPuzzleIndex(0);
                setScore(0);
                setLives(3);
                setGameOver(false);
                setGameWon(false);
                initializePuzzle();
              }}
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
    <div className="min-h-screen bg-gradient-to-b from-green-400 via-blue-300 to-purple-300 p-2 flex flex-col">
      {/* Header */}
      <motion.div 
        className="flex items-center justify-between mb-2 relative"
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

      {/* Game Info */}
        <motion.div
          className="text-center mb-1"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }} // Lebih cepat untuk anak 4 tahun
        >
          <h1 className="text-3xl font-bold text-white mb-1 drop-shadow-lg">
            🧩 Puzzle {puzzle.name}
          </h1>
          <div className="flex justify-center gap-4 text-white font-semibold text-sm">
            <span>⏱️ {formatTime(timeElapsed)}</span>
            <span>🔄 {moves} gerakan</span>
            <span>🧩 {puzzle.totalPieces} potongan</span>
          </div>
        </motion.div>      {/* Action Buttons */}
      <motion.div
        className="flex justify-center gap-3 mb-1"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <motion.button
          className="bg-blue-500 text-white px-4 py-2 rounded-full font-bold hover:bg-blue-600 transition-colors flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={resetPuzzle}
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </motion.button>
        
        <motion.button
          className="bg-green-500 text-white px-4 py-2 rounded-full font-bold hover:bg-green-600 transition-colors flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={showSolution}
        >
          <Eye className="w-4 h-4" />
          Lihat
        </motion.button>
        
        <motion.button
          className="bg-orange-500 text-white px-4 py-2 rounded-full font-bold hover:bg-orange-600 transition-colors flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={shufflePieces}
        >
          <Shuffle className="w-4 h-4" />
          Acak
        </motion.button>
      </motion.div>

      {/* Puzzle Grid - Diperbesar dan dipusatkan untuk anak 4 tahun */}
      <div className="flex-1 flex justify-center items-center px-2 py-0">
        <motion.div
          className={`grid gap-0 bg-white/25 p-2 rounded-2xl backdrop-blur-sm shadow-2xl border-2 border-white/30`}
          style={{ 
            gridTemplateColumns: `repeat(${puzzle.gridSize.cols}, 1fr)`,
            maxWidth: puzzle.totalPieces === 4 ? 'min(90vw, 400px)' : 'min(90vw, 500px)',
            width: '100%',
            aspectRatio: puzzle.totalPieces === 4 ? '1' : `${puzzle.gridSize.cols}/${puzzle.gridSize.rows}`
          }}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.3 }}
        >
          {puzzlePieces.map((piece, index) => (
            <motion.div
              key={`${piece.id}-${index}`}
              data-piece-index={index}
              className={`
                aspect-square bg-white rounded-xl shadow-lg cursor-pointer
                overflow-hidden border-3 border-white/60
                hover:shadow-2xl transition-all duration-150
                ${draggedItem === index ? 'opacity-50 scale-95' : ''}
                ${isCompleted && piece.correctPosition === piece.currentPosition ? 'ring-4 ring-green-400' : ''}
                min-h-[100px] min-w-[100px]
                touch-none
              `}
              draggable={!showPreview && !isCompleted}
              onDragStart={(e) => handleDragStart(e, index)}
              onDragEnd={handleDragEnd}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, index)}
              onTouchStart={(e) => handleTouchStart(e, index)}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onClick={() => handlePieceSwap(index, (index + 1) % puzzlePieces.length)}
              whileHover={{ scale: showPreview || isCompleted ? 1 : 1.03 }}
              whileTap={{ scale: showPreview || isCompleted ? 1 : 0.97 }}
              initial={{ scale: 0, rotate: 90 }}
              animate={{ 
                scale: draggedItem === index ? 1.1 : 1, 
                rotate: draggedItem === index ? 5 : 0,
                opacity: draggedItem === index ? 0.7 : 1 
              }}
              transition={{ delay: index * 0.03 + 0.2, type: "spring", bounce: 0.3, duration: 0.25 }}
            >
              <div
                className="w-full h-full bg-cover bg-no-repeat"
                style={{
                  backgroundImage: `url(${puzzle.image})`,
                  backgroundSize: `${puzzle.gridSize.cols * 100}% ${puzzle.gridSize.rows * 100}%`,
                  backgroundPosition: `${(piece.correctPosition % puzzle.gridSize.cols) * (100 / (puzzle.gridSize.cols - 1))}% ${Math.floor(piece.correctPosition / puzzle.gridSize.cols) * (100 / (puzzle.gridSize.rows - 1))}%`
                }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Preview Overlay */}
      <AnimatePresence>
        {showPreview && (
          <motion.div
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-3xl p-8 shadow-2xl text-center max-w-md"
              initial={{ scale: 0, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0, y: 50 }}
            >
              <h3 className="text-2xl font-bold mb-4 text-gray-800">
                🔍 Lihat Gambar Lengkap
              </h3>
              <div className="mb-4">
                <img 
                  src={puzzle.image} 
                  alt={puzzle.name}
                  className="w-64 h-64 object-cover rounded-2xl shadow-lg mx-auto"
                />
              </div>
              <h4 className="text-xl font-bold text-gray-700 mb-2">{puzzle.name}</h4>
              <p className="text-gray-600 mb-2">Susun puzzle sesuai dengan gambar ini!</p>
              <p className="text-sm text-gray-500">
                {puzzle.totalPieces} potongan - Level {puzzle.difficulty}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Completion Animation */}
      <AnimatePresence>
        {isCompleted && (
          <motion.div
            className="fixed inset-0 bg-gradient-to-r from-green-400/90 to-blue-400/90 flex items-center justify-center z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="text-center text-white"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="text-8xl mb-4"
                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 0.4, repeat: 2 }}
              >
                🎉
              </motion.div>
              <h2 className="text-4xl font-bold mb-2">Hebat!</h2>
              <p className="text-xl">Puzzle {puzzle.name} selesai!</p>
              <div className="mb-2">
                <img 
                  src={puzzle.image} 
                  alt={puzzle.name}
                  className="w-32 h-32 object-cover rounded-xl mx-auto"
                />
              </div>
              <p className="text-lg">⏱️ {formatTime(timeElapsed)} | 🔄 {moves} gerakan</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}