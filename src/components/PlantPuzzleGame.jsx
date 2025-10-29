import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Star, Heart, RotateCcw, Eye, Shuffle } from 'lucide-react';
import AudioManager from '../utils/AudioManager';
import VolumeControl from './VolumeControl';

// plant puzzle images in public - data puzzle seperti AnimalPuzzleGame
const plantPuzzles = [
  { id: 1, name: 'Tumbuhan 1', image: '/assets/puzzle_tumbuhan/33.png', gridSize: { rows: 2, cols: 2 }, totalPieces: 4 },
  { id: 2, name: 'Tumbuhan 2', image: '/assets/puzzle_tumbuhan/32.png', gridSize: { rows: 2, cols: 2 }, totalPieces: 4 },
  { id: 3, name: 'Tumbuhan 3', image: '/assets/puzzle_tumbuhan/31.png', gridSize: { rows: 2, cols: 2 }, totalPieces: 4 },
  { id: 4, name: 'Tumbuhan 4', image: '/assets/puzzle_tumbuhan/30.png', gridSize: { rows: 2, cols: 2 }, totalPieces: 4 },
  { id: 5, name: 'Tumbuhan 5', image: '/assets/puzzle_tumbuhan/29.png', gridSize: { rows: 2, cols: 2 }, totalPieces: 4 }
];

function makePieces(rows = 2, cols = 2) {
  const total = rows * cols;
  return Array.from({ length: total }, (_, i) => ({
    id: i,
    correctPosition: i,
    currentPosition: i
  }));
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function PlantPuzzleGame({ onBack }) {
  const [shuffledPuzzles, setShuffledPuzzles] = useState([]);
  const [currentPuzzleIndex, setCurrentPuzzleIndex] = useState(0);
  const [pieces, setPieces] = useState([]);
  const [moves, setMoves] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [showPreview, setShowPreview] = useState(true);
  const [isCompleted, setIsCompleted] = useState(false);
  const [score, setScore] = useState(() => {
    const savedScore = localStorage.getItem('plantPuzzleGameScore');
    return savedScore ? parseInt(savedScore, 10) : 0;
  });
  const [lives, setLives] = useState(3);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState(null);

  // Shuffle puzzles on mount
  useEffect(() => {
    const shuffled = [...plantPuzzles].sort(() => Math.random() - 0.5);
    setShuffledPuzzles(shuffled);
  }, []);

  const puzzle = shuffledPuzzles[currentPuzzleIndex];

  // Initialize puzzle when index changes
  useEffect(() => {
    AudioManager.enableAutoMusic();
    if (puzzle) {
      initializePuzzle();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPuzzleIndex, shuffledPuzzles]);

  // Timer
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isCompleted && !gameOver && !gameWon) {
        setTimeElapsed(prev => prev + 1);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [isCompleted, gameOver, gameWon]);

  // Hide preview after 2 seconds
  useEffect(() => {
    const previewTimer = setTimeout(() => {
      setShowPreview(false);
    }, 2000);
    return () => clearTimeout(previewTimer);
  }, [currentPuzzleIndex]);

  // Save score to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('plantPuzzleGameScore', score.toString());
  }, [score]);

  // Loading state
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
    
    const { rows, cols } = puzzle.gridSize;
    const base = makePieces(rows, cols);
    const shuffled = shuffleArray(base).map((p, i) => ({ ...p, currentPosition: i }));
    setPieces(shuffled);
    setMoves(0);
    setTimeElapsed(0);
    setIsCompleted(false);
    setShowPreview(showPreviewOnInit);
  };

  const checkPuzzleCompletion = (newPieces) => {
    const ok = newPieces.every((p, idx) => p.correctPosition === p.currentPosition && p.currentPosition === idx);
    
    if (ok) {
      setIsCompleted(true);
      AudioManager.playSuccessSound();
      
      // Calculate score
      const timeBonus = Math.max(0, 45 - timeElapsed) * 5;
      const moveBonus = Math.max(0, 15 - moves) * 10;
      const difficultyBonus = puzzle.totalPieces === 4 ? 100 : 150;
      const completionBonus = 50;
      const totalScore = difficultyBonus + timeBonus + moveBonus + completionBonus;
      
      setScore(prev => prev + totalScore);

      // Move to next puzzle after delay
      setTimeout(() => {
        if (currentPuzzleIndex === shuffledPuzzles.length - 1) {
          setGameWon(true);
        } else {
          setCurrentPuzzleIndex(prev => prev + 1);
        }
      }, 2000);
    }
  };

  const handleBack = () => {
    AudioManager.playClickSound();
    onBack();
  };

  const reset = () => {
    initializePuzzle(false); // Don't show preview on reset
    AudioManager.playClickSound();
  };

  const showSolution = () => {
    setShowPreview(true);
    AudioManager.playClickSound();
    setTimeout(() => setShowPreview(false), 2000);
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

  const handleSwap = (i1, i2) => {
    if (isCompleted || showPreview || i1 === i2) return;
    const newPieces = [...pieces];
    [newPieces[i1], newPieces[i2]] = [newPieces[i2], newPieces[i1]];
    newPieces[i1].currentPosition = i1;
    newPieces[i2].currentPosition = i2;
    setPieces(newPieces);
    setMoves(m => m + 1);
    AudioManager.playClickSound();
    checkPuzzleCompletion(newPieces);
  };

  // drag/drop handlers with visual feedback
  const onDragStart = (e, idx) => { 
    setDraggedIndex(idx); 
    e.dataTransfer.effectAllowed = 'move';
    if (e.target) {
      e.target.style.opacity = '0.5';
    }
  };
  
  const onDrop = (e, idx) => { 
    e.preventDefault(); 
    if (draggedIndex !== null) handleSwap(draggedIndex, idx); 
    setDraggedIndex(null); 
  };
  
  const onDragOver = (e) => { 
    e.preventDefault(); 
  };
  
  const onDragEnd = (e) => {
    if (e.target) {
      e.target.style.opacity = '1';
    }
    setDraggedIndex(null);
  };
  
  // Touch handlers for mobile with proper drop detection
  const onTouchStart = (e, idx) => {
    if (showPreview || isCompleted) return;
    setDraggedIndex(idx);
    // Don't preventDefault here to avoid passive event listener warning
  };
  
  const onTouchMove = (e) => {
    if (draggedIndex === null) return;
    // Prevent scrolling only when actually dragging
    if (e.cancelable) {
      e.preventDefault();
    }
  };
  
  const onTouchEnd = (e) => {
    if (draggedIndex === null) return;
    
    const touch = e.changedTouches[0];
    const element = document.elementFromPoint(touch.clientX, touch.clientY);
    
    // Find the target piece element
    const targetPiece = element?.closest('[data-piece-index]');
    if (targetPiece) {
      const targetIndex = parseInt(targetPiece.getAttribute('data-piece-index'));
      if (targetIndex !== draggedIndex && !isNaN(targetIndex)) {
        handleSwap(draggedIndex, targetIndex);
      }
    }
    
    setDraggedIndex(null);
  };

  // Game Over / Game Won Screen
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
                const shuffled = [...plantPuzzles].sort(() => Math.random() - 0.5);
                setShuffledPuzzles(shuffled);
                setCurrentPuzzleIndex(0);
                setScore(0);
                setLives(3);
                setGameOver(false);
                setGameWon(false);
              }}
            >
              Main Lagi
            </motion.button>
            <motion.button
              className="bg-gray-500 text-white px-6 py-3 rounded-full font-bold hover:bg-gray-600 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleBack}
            >
              Kembali
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  const { rows, cols } = puzzle.gridSize;

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-300 via-teal-200 to-blue-200 p-2 flex flex-col">
      {/* Header */}
      <motion.div 
        className="flex items-center justify-between mb-2 relative"
        style={{ zIndex: 999900 }}
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <motion.button
          onClick={handleBack}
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

      {/* Game Info */}
      <motion.div
        className="text-center mb-1"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-3xl font-bold text-white mb-1 drop-shadow-lg">
          🧩 Puzzle {puzzle.name}
        </h1>
        <div className="flex justify-center gap-4 text-white font-semibold text-sm">
          <span>⏱️ {formatTime(timeElapsed)}</span>
          <span>🔄 {moves} gerakan</span>
          <span>🧩 {puzzle.totalPieces} potongan</span>
        </div>
      </motion.div>

      {/* Action Buttons */}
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
          onClick={reset}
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

      {/* Puzzle Grid */}
      <div className="flex-1 flex justify-center items-center px-2 py-0">
        <motion.div
          className="grid gap-0 bg-white/25 p-2 rounded-2xl backdrop-blur-sm shadow-2xl border-2 border-white/30"
          style={{ 
            gridTemplateColumns: `repeat(${cols}, 1fr)`,
            maxWidth: 'min(90vw, 400px)',
            width: '100%',
            aspectRatio: '1'
          }}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.3 }}
        >
          {pieces.map((piece, idx) => {
            const correctRow = Math.floor(piece.correctPosition / cols);
            const correctCol = piece.correctPosition % cols;
            const bgPosX = (correctCol / (cols - 1)) * 100;
            const bgPosY = (correctRow / (rows - 1)) * 100;
            return (
              <motion.div
                key={`${piece.id}-${idx}`}
                data-piece-index={idx}
                className={`
                  aspect-square bg-white rounded-xl shadow-lg cursor-pointer
                  overflow-hidden border-3 border-white/60
                  hover:shadow-2xl transition-all duration-150
                  ${draggedIndex === idx ? 'opacity-50 scale-95' : ''}
                  ${isCompleted && piece.correctPosition === piece.currentPosition ? 'ring-4 ring-green-400' : ''}
                  min-h-[100px] min-w-[100px]
                  touch-none
                `}
                draggable={!showPreview && !isCompleted}
                onDragStart={(e) => onDragStart(e, idx)}
                onDragEnd={onDragEnd}
                onDragOver={onDragOver}
                onDrop={(e) => onDrop(e, idx)}
                onTouchStart={(e) => onTouchStart(e, idx)}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
                onClick={() => handleSwap(idx, (idx + 1) % pieces.length)}
                whileHover={{ scale: showPreview || isCompleted ? 1 : 1.03 }}
                whileTap={{ scale: showPreview || isCompleted ? 1 : 0.97 }}
                initial={{ scale: 0, rotate: 90 }}
                animate={{ 
                  scale: draggedIndex === idx ? 1.1 : 1, 
                  rotate: draggedIndex === idx ? 5 : 0,
                  opacity: draggedIndex === idx ? 0.7 : 1 
                }}
                transition={{ delay: idx * 0.03 + 0.2, type: "spring", bounce: 0.3, duration: 0.25 }}
              >
                <div
                  className="w-full h-full bg-cover bg-no-repeat"
                  style={{
                    backgroundImage: `url(${puzzle.image})`,
                    backgroundSize: `${cols * 100}% ${rows * 100}%`,
                    backgroundPosition: `${bgPosX}% ${bgPosY}%`
                  }}
                />
              </motion.div>
            );
          })}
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
                {puzzle.totalPieces} potongan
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
