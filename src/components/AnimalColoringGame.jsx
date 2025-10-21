import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Palette, Eraser, RotateCcw, Download, Sparkles, Undo2 } from "lucide-react";
import AudioManager from "../utils/AudioManager";
import VolumeControl from "./VolumeControl";
import { floodFill } from "../utils/floodFill";

// Koleksi gambar hewan untuk diwarnai dari folder assets
const animalTemplates = [
  {
    id: 1,
    name: "Ikan",
    emoji: "🐟",
    image: "/assets/coloring/Mewarnai Ikan.jpg",
    difficulty: "Mudah"
  },
  {
    id: 2,
    name: "Jerapah",
    emoji: "🦒",
    image: "/assets/coloring/Mewarnai Jerapah.jpg",
    difficulty: "Sedang"
  },
  {
    id: 3,
    name: "Katak",
    emoji: "🐸",
    image: "/assets/coloring/Mewarnai Katak.jpg",
    difficulty: "Mudah"
  },
  {
    id: 4,
    name: "Kelinci",
    emoji: "🐰",
    image: "/assets/coloring/Mewarnai Kelinci.jpg",
    difficulty: "Mudah"
  },
  {
    id: 5,
    name: "Singa",
    emoji: "🦁",
    image: "/assets/coloring/Mewarnai Singa.jpg",
    difficulty: "Sedang"
  }
];

// Palet warna yang diperluas untuk anak-anak
const colorPalette = [
  // Merah
  { name: "Merah Terang", color: "#FF3B3B", gradient: "from-red-500 to-red-700" },
  { name: "Merah", color: "#FF6B6B", gradient: "from-red-400 to-red-600" },
  { name: "Merah Muda", color: "#FF9999", gradient: "from-red-300 to-red-400" },
  
  // Pink
  { name: "Pink Fuchsia", color: "#FF1493", gradient: "from-pink-500 to-pink-700" },
  { name: "Pink", color: "#FFB3D9", gradient: "from-pink-400 to-pink-600" },
  { name: "Pink Muda", color: "#FFD6EC", gradient: "from-pink-200 to-pink-300" },
  
  // Orange
  { name: "Orange Tua", color: "#FF6B35", gradient: "from-orange-600 to-orange-800" },
  { name: "Orange", color: "#FFAA5A", gradient: "from-orange-400 to-orange-600" },
  { name: "Orange Muda", color: "#FFD19A", gradient: "from-orange-200 to-orange-300" },
  
  // Kuning
  { name: "Kuning Emas", color: "#FFD700", gradient: "from-yellow-500 to-yellow-600" },
  { name: "Kuning", color: "#FFE66D", gradient: "from-yellow-400 to-yellow-500" },
  { name: "Kuning Muda", color: "#FFF4B3", gradient: "from-yellow-200 to-yellow-300" },
  
  // Hijau
  { name: "Hijau Tua", color: "#2D7A3E", gradient: "from-green-700 to-green-900" },
  { name: "Hijau", color: "#4CAF50", gradient: "from-green-500 to-green-600" },
  { name: "Hijau Mint", color: "#95E1D3", gradient: "from-green-300 to-green-400" },
  { name: "Hijau Muda", color: "#C8F5D8", gradient: "from-green-200 to-green-300" },
  
  // Biru
  { name: "Biru Tua", color: "#1E3A8A", gradient: "from-blue-800 to-blue-900" },
  { name: "Biru", color: "#3B82F6", gradient: "from-blue-500 to-blue-600" },
  { name: "Biru Muda", color: "#7DD3FC", gradient: "from-blue-300 to-blue-400" },
  { name: "Biru Langit", color: "#BFDBFE", gradient: "from-blue-200 to-blue-300" },
  
  // Ungu
  { name: "Ungu Tua", color: "#7C3AED", gradient: "from-purple-600 to-purple-800" },
  { name: "Ungu", color: "#A78BFA", gradient: "from-purple-400 to-purple-600" },
  { name: "Ungu Muda", color: "#DDD6FE", gradient: "from-purple-200 to-purple-300" },
  
  // Coklat
  { name: "Coklat Tua", color: "#6B4423", gradient: "from-amber-800 to-amber-900" },
  { name: "Coklat", color: "#A0826D", gradient: "from-amber-600 to-amber-700" },
  { name: "Coklat Muda", color: "#D4A574", gradient: "from-yellow-700 to-orange-600" },
  { name: "Krem", color: "#F5DEB3", gradient: "from-yellow-100 to-orange-100" },
  
  // Netral
  { name: "Hitam", color: "#1F2937", gradient: "from-gray-800 to-gray-900" },
  { name: "Abu-abu Tua", color: "#4B5563", gradient: "from-gray-600 to-gray-700" },
  { name: "Abu-abu", color: "#9CA3AF", gradient: "from-gray-400 to-gray-500" },
  { name: "Abu-abu Muda", color: "#D1D5DB", gradient: "from-gray-300 to-gray-400" },
  { name: "Putih", color: "#FFFFFF", gradient: "from-white to-gray-100" },
];

export default function AnimalColoringGame({ onBack }) {
  const [currentTemplate, setCurrentTemplate] = useState(0);
  const [selectedColor, setSelectedColor] = useState(colorPalette[0].color);
  const [isEraser, setIsEraser] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [history, setHistory] = useState([]);
  
  const canvasRef = useRef(null);
  const contextRef = useRef(null);
  const imageRef = useRef(null);

  const template = animalTemplates[currentTemplate];

  useEffect(() => {
    AudioManager.enableAutoMusic();
  }, []);

  // Save canvas state to history
  const saveToHistory = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const imageData = canvas.toDataURL();
    setHistory(prev => [...prev, imageData]);
  };

  useEffect(() => {
    // Initialize canvas when template changes
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    contextRef.current = ctx;

    // Load background image
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      canvas.width = 600;
      canvas.height = 600;
      ctx.drawImage(img, 0, 0, 600, 600);
      imageRef.current = img;
      // Save initial state
      setHistory([canvas.toDataURL()]);
    };
    img.src = template.image;
  }, [currentTemplate, template.image]);

  // Handle canvas click for bucket fill or eraser
  const handleCanvasClick = (e) => {
    if (isProcessing) return;
    
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = Math.floor((e.clientX - rect.left) * scaleX);
    const y = Math.floor((e.clientY - rect.top) * scaleY);
    
    setIsProcessing(true);
    AudioManager.playClickSound();
    
    // Use setTimeout to allow UI to update
    setTimeout(() => {
      if (isEraser) {
        // Erase by filling with white color (background color)
        floodFill(canvas, x, y, "#FFFFFF");
      } else {
        // Fill with selected color
        floodFill(canvas, x, y, selectedColor);
      }
      saveToHistory();
      setIsProcessing(false);
    }, 10);
  };

  const handleColorSelect = (color) => {
    AudioManager.playClickSound();
    setSelectedColor(color);
    setIsEraser(false);
  };

  const handleEraserToggle = () => {
    AudioManager.playClickSound();
    setIsEraser(!isEraser);
  };

  const handleUndo = () => {
    if (history.length <= 1) return; // Keep at least the initial state
    
    AudioManager.playClickSound();
    const canvas = canvasRef.current;
    const ctx = contextRef.current;
    
    // Remove current state and get previous
    const newHistory = history.slice(0, -1);
    setHistory(newHistory);
    
    // Restore previous state
    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
    };
    img.src = newHistory[newHistory.length - 1];
  };

  const handleReset = () => {
    AudioManager.playClickSound();
    const canvas = canvasRef.current;
    const ctx = contextRef.current;
    if (canvas && ctx && imageRef.current) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(imageRef.current, 0, 0, 600, 600);
      setHistory([canvas.toDataURL()]);
    }
  };

  const handleNextTemplate = () => {
    AudioManager.playClickSound();
    setCurrentTemplate((prev) => (prev + 1) % animalTemplates.length);
    setIsEraser(false);
  };

  const handlePrevTemplate = () => {
    AudioManager.playClickSound();
    setCurrentTemplate((prev) => (prev - 1 + animalTemplates.length) % animalTemplates.length);
    setIsEraser(false);
  };

  const handleDownload = () => {
    AudioManager.playSuccessSound();
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.toBlob((blob) => {
        const link = document.createElement("a");
        link.download = `${template.name}-warna.png`;
        link.href = URL.createObjectURL(blob);
        link.click();
      });
      
      // Show celebration
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-300 via-pink-200 to-yellow-200 p-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -15 + Math.random() * -10, 0],
              rotate: [0, 360],
              scale: [0.8, 1.1, 0.8]
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2
            }}
          >
            {["🎨", "✏️", "🖍️", "🖌️", "🎭", "⭐"][Math.floor(Math.random() * 6)]}
          </motion.div>
        ))}
      </div>

      {/* Header */}
      <motion.div 
        className="flex items-center justify-between mb-4 relative"
        style={{ zIndex: 999900 }}
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.button
          onClick={() => {
            AudioManager.playClickSound();
            onBack();
          }}
          className="bg-white/90 p-3 rounded-full shadow-lg flex items-center gap-2 hover:bg-white"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft className="w-5 h-5 text-purple-600" />
          <span className="text-purple-600 font-semibold">Kembali</span>
        </motion.button>
        
        <VolumeControl />
      </motion.div>

      {/* Title */}
      <motion.div
        className="text-center mb-4 relative z-10"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg mb-2" style={{ fontFamily: 'Fredoka One, cursive' }}>
          🎨 Mewarnai Hewan 🖍️
        </h1>
        <p className="text-lg text-white/90 font-semibold">
          Warnai {template.name} sesukamu! {template.emoji}
        </p>
      </motion.div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">
        {/* Canvas Area */}
        <div className="lg:col-span-2">
          <motion.div
            className="bg-white rounded-3xl p-6 shadow-2xl border-4 border-purple-300"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Template Navigation */}
            <div className="flex items-center justify-between mb-4">
              <motion.button
                onClick={handlePrevTemplate}
                className="bg-purple-500 text-white px-4 py-2 rounded-full font-bold shadow-lg text-sm md:text-base"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                ← Sebelumnya
              </motion.button>

              <div className="text-center">
                <p className="text-xl md:text-2xl font-bold text-purple-600">{template.name} {template.emoji}</p>
                <p className="text-xs md:text-sm text-gray-500">{template.difficulty}</p>
              </div>

              <motion.button
                onClick={handleNextTemplate}
                className="bg-purple-500 text-white px-4 py-2 rounded-full font-bold shadow-lg text-sm md:text-base"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Berikutnya →
              </motion.button>
            </div>

            {/* Canvas */}
            <div className="flex justify-center items-center bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-4 relative">
              <canvas
                ref={canvasRef}
                onClick={handleCanvasClick}
                className="max-w-full border-4 border-gray-200 rounded-lg shadow-lg cursor-pointer"
                style={{ 
                  width: '100%',
                  maxWidth: '600px',
                  height: 'auto',
                  touchAction: 'none',
                  opacity: isProcessing ? 0.7 : 1,
                  pointerEvents: isProcessing ? 'none' : 'auto'
                }}
              />
              {isProcessing && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white bg-opacity-90 rounded-full px-6 py-3 shadow-lg">
                    <p className="text-purple-600 font-bold">
                      {isEraser ? "Menghapus warna..." : "Mengisi warna..."}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mt-4 flex-wrap justify-center">
              <motion.button
                onClick={handleUndo}
                disabled={history.length <= 1}
                className={`px-4 py-2 rounded-full font-bold shadow-lg flex items-center gap-2 ${
                  history.length <= 1 
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                    : 'bg-yellow-500 text-white'
                }`}
                whileHover={history.length > 1 ? { scale: 1.05 } : {}}
                whileTap={history.length > 1 ? { scale: 0.95 } : {}}
              >
                <Undo2 className="w-5 h-5" />
                Undo
              </motion.button>

              <motion.button
                onClick={handleReset}
                className="bg-red-500 text-white px-4 py-2 rounded-full font-bold shadow-lg flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <RotateCcw className="w-5 h-5" />
                Reset
              </motion.button>

              <motion.button
                onClick={handleDownload}
                className="bg-green-500 text-white px-4 py-2 rounded-full font-bold shadow-lg flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download className="w-5 h-5" />
                Simpan
              </motion.button>
            </div>

            {/* Attribution */}
            <div className="mt-4 text-center">
              <p className="text-xs text-gray-500">
                Sumber gambar: <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline font-semibold">Pinterest.com</a>
              </p>
            </div>
          </motion.div>
        </div>

        {/* Color Palette & Tools */}
        <div className="lg:col-span-1">
          <motion.div
            className="bg-white rounded-3xl p-6 shadow-2xl border-4 border-pink-300"
            initial={{ scale: 0.9, opacity: 0, x: 50 }}
            animate={{ scale: 1, opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Palette className="w-6 h-6 text-pink-600" />
              <h2 className="text-2xl font-bold text-pink-600">Warna & Mode</h2>
            </div>

            {/* Mode Info */}
            <div className="mb-4 p-4 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl">
              <p className="text-sm font-semibold text-gray-700 mb-2">Mode Aktif:</p>
              <div className="flex items-center gap-3">
                {isEraser ? (
                  <div className="flex items-center gap-2 text-gray-700 font-bold">
                    <Eraser className="w-6 h-6" />
                    <span>Penghapus ✓</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full border-4 border-white shadow-lg"
                      style={{ backgroundColor: selectedColor }}
                    />
                    <span className="font-bold text-gray-800">
                      {colorPalette.find(c => c.color === selectedColor)?.name || "Warna"}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Eraser Toggle */}
            <motion.button
              onClick={handleEraserToggle}
              className={`w-full mb-4 p-3 rounded-xl font-bold shadow-lg flex items-center justify-center gap-2 ${
                isEraser
                  ? "bg-gradient-to-r from-red-600 to-red-800 text-white"
                  : "bg-gradient-to-r from-gray-300 to-gray-400 text-gray-700"
              }`}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <Eraser className="w-5 h-5" />
              {isEraser ? "Penghapus Aktif ✓" : "Mode Penghapus"}
            </motion.button>

            {/* Color Grid */}
            <div className="max-h-[400px] overflow-y-auto pr-2">
              <div className="grid grid-cols-3 gap-2 mb-4">
                {colorPalette.map((colorItem, index) => (
                  <motion.button
                    key={index}
                    onClick={() => handleColorSelect(colorItem.color)}
                    className={`aspect-square rounded-lg shadow-lg bg-gradient-to-br ${colorItem.gradient} border-3 ${
                      selectedColor === colorItem.color && !isEraser
                        ? "border-yellow-400 ring-4 ring-yellow-300"
                        : "border-white"
                    } relative overflow-hidden group`}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.02 }}
                    title={colorItem.name}
                  >
                    {selectedColor === colorItem.color && !isEraser && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute inset-0 flex items-center justify-center text-white text-xl drop-shadow-lg font-bold"
                      >
                        ✓
                      </motion.div>
                    )}
                    <span className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 text-white text-[8px] text-center py-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      {colorItem.name}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Tips */}
            <motion.div
              className="p-4 bg-yellow-100 rounded-xl border-2 border-yellow-300 mt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <p className="text-sm font-semibold text-yellow-800 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                {isEraser 
                  ? "Klik area untuk menghapus warna!" 
                  : "Pilih warna lalu klik area untuk mewarnai!"}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Celebration Modal */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-[10000]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-3xl p-8 shadow-2xl text-center max-w-md mx-4"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              transition={{ type: "spring", duration: 0.6 }}
            >
              <motion.div
                className="text-6xl mb-4"
                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 0.5, repeat: 3 }}
              >
                🎉
              </motion.div>
              <h2 className="text-3xl font-bold text-purple-600 mb-2">Karya Hebat!</h2>
              <p className="text-xl text-gray-700 mb-4">
                {template.name}mu sudah tersimpan! {template.emoji}
              </p>
              <p className="text-gray-600">Kamu seniman hebat! ✨</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
