import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Star, Heart } from "lucide-react";
import AudioManager from "../utils/AudioManager";
import VolumeControl from "./VolumeControl";

// Data hewan dan makanannya
const animalFoodData = [
    {
        id: 1,
        animal: "🐯",
        name: "Harimau",
        food: "🥩",
        foodName: "Daging",
        fact: "Harimau adalah hewan karnivora yang suka makan daging!"
    },
    {
        id: 2,
        animal: "🐼",
        name: "Panda",
        food: "🎋",
        foodName: "Bambu",
        fact: "Panda sangat suka makan bambu setiap hari!"
    },
    {
        id: 3,
        animal: "🐵",
        name: "Monyet",
        food: "🍌",
        foodName: "Pisang",
        fact: "Monyet paling suka makan pisang yang manis!"
    },
    {
        id: 4,
        animal: "🐰",
        name: "Kelinci",
        food: "🥕",
        foodName: "Wortel",
        fact: "Kelinci suka makan wortel yang renyah dan sehat!"
    },
    {
        id: 5,
        animal: "🐻",
        name: "Beruang",
        food: "🍯",
        foodName: "Madu",
        fact: "Beruang sangat menyukai madu yang manis!"
    },
    {
        id: 6,
        animal: "🐶",
        name: "Anjing",
        food: "🦴",
        foodName: "Tulang",
        fact: "Anjing suka menggigit dan bermain dengan tulang!"
    },
    {
        id: 7,
        animal: "🐱",
        name: "Kucing",
        food: "🐟",
        foodName: "Ikan",
        fact: "Kucing sangat suka makan ikan segar!"
    },
    {
        id: 8,
        animal: "🐮",
        name: "Sapi",
        food: "🌾",
        foodName: "Rumput",
        fact: "Sapi adalah hewan herbivora yang makan rumput!"
    }
];

export default function AnimalMatchingGame({ onBack }) {
    const [shuffledAnimals, setShuffledAnimals] = useState([]);
    const [currentAnimalIndex, setCurrentAnimalIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [lives, setLives] = useState(3);
    const [gameOver, setGameOver] = useState(false);
    const [gameWon, setGameWon] = useState(false);
    const [draggedFood, setDraggedFood] = useState(null);
    const [foodOptions, setFoodOptions] = useState([]);
    const [showFeedback, setShowFeedback] = useState(false);
    const [isCorrect, setIsCorrect] = useState(false);
    const [showFact, setShowFact] = useState(false);
    const [showCloseNote, setShowCloseNote] = useState(false);

    // Shuffle animals on mount
    useEffect(() => {
        const shuffled = [...animalFoodData].sort(() => Math.random() - 0.5);
        setShuffledAnimals(shuffled);
    }, []);

    const animal = shuffledAnimals[currentAnimalIndex];

    // Generate food options when animal changes
    useEffect(() => {
        if (animal) {
            // Get current animal's correct food
            const correctFood = animal;
            
            // Get 2 random wrong foods
            const wrongFoods = animalFoodData
                .filter(item => item.id !== animal.id)
                .sort(() => Math.random() - 0.5)
                .slice(0, 2);
            
            // Combine and shuffle
            const options = [correctFood, ...wrongFoods].sort(() => Math.random() - 0.5);
            setFoodOptions(options);
        }
    }, [animal, currentAnimalIndex]);

    // Loading state
    if (!animal || shuffledAnimals.length === 0) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-yellow-300 via-orange-300 to-pink-300 flex items-center justify-center">
                <motion.div
                    className="text-center"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                >
                    <div className="text-6xl mb-4 animate-bounce">🍽️</div>
                    <p className="text-2xl font-bold text-white">Memuat permainan...</p>
                </motion.div>
            </div>
        );
    }

    const handleDragStart = (e, food) => {
        setDraggedFood(food);
        e.dataTransfer.effectAllowed = "move";
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
    };

    const handleDrop = (e) => {
        e.preventDefault();
        if (!draggedFood) return;

        // Check if correct match
        if (draggedFood.id === animal.id) {
            // Correct!
            setIsCorrect(true);
            setShowFeedback(true);
            setShowFact(true);
            AudioManager.playSuccessSound();
            setScore(prev => prev + 100);

            setTimeout(() => {
                setShowFeedback(false);
                // leave showFact open so user can read; it can close automatically or via outside click
                // Move to next animal after a delay if you want auto-advance; here we keep modal open then advance when closed
                // For this change we'll advance after hiding the modal when user closes or after 3.5s auto-close:
                setTimeout(() => {
                    setShowFact(false);
                    setShowCloseNote(false);
                    if (currentAnimalIndex === shuffledAnimals.length - 1) {
                        setGameWon(true);
                    } else {
                        setCurrentAnimalIndex(prev => prev + 1);
                    }
                }, 3500);
            }, 300);
        } else {
            // Wrong!
            setIsCorrect(false);
            setShowFeedback(true);
            AudioManager.playErrorSound();
            
            setLives(prev => {
                const newLives = prev - 1;
                if (newLives === 0) {
                    setTimeout(() => setGameOver(true), 1500);
                }
                return newLives;
            });

            setTimeout(() => {
                setShowFeedback(false);
            }, 1500);
        }

        setDraggedFood(null);
    };

    const handleBackClick = () => {
        AudioManager.playClickSound();
        onBack();
    };

    const resetGame = () => {
        const shuffled = [...animalFoodData].sort(() => Math.random() - 0.5);
        setShuffledAnimals(shuffled);
        setCurrentAnimalIndex(0);
        setScore(0);
        setLives(3);
        setGameOver(false);
        setGameWon(false);
        setShowFeedback(false);
        setShowFact(false);
        AudioManager.playClickSound();
    };

    if (gameOver || gameWon) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-yellow-300 via-orange-300 to-pink-300 flex items-center justify-center p-6">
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
                        Skor Akhir: <span className="font-bold text-yellow-600">{score}</span>
                    </p>
                    <p className="text-lg text-gray-500 mb-6">
                        {gameWon 
                            ? "Kamu berhasil mencocokkan semua hewan dengan makanannya!" 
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
        <div className="min-h-screen bg-gradient-to-b from-yellow-300 via-orange-300 to-pink-300 p-4 flex flex-col">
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

            {/* Title */}
            <motion.div
                className="text-center mb-6"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
            >
                <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">
                    🍽️ Mencocokkan Makanan
                </h1>
                <p className="text-xl text-white/90 font-semibold">
                    Tarik makanan yang tepat ke hewan!
                </p>
            </motion.div>

            {/* Progress */}
            <div className="mb-6">
                <div className="bg-white/30 rounded-full h-3 overflow-hidden max-w-md mx-auto">
                    <motion.div
                        className="bg-gradient-to-r from-green-400 to-blue-500 h-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${((currentAnimalIndex + 1) / shuffledAnimals.length) * 100}%` }}
                        transition={{ duration: 0.5 }}
                    />
                </div>
                <p className="text-center text-white font-semibold mt-2">
                    Hewan {currentAnimalIndex + 1} dari {shuffledAnimals.length}
                </p>
            </div>

            {/* Game Area */}
            <div className="flex-1 flex flex-col items-center justify-center gap-8 px-4">
                {/* Drop Zone - Animal */}
                <motion.div
                    className="relative"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    key={currentAnimalIndex}
                >
                    <motion.div
                        className="bg-white/90 rounded-3xl p-8 shadow-2xl border-4 border-dashed border-purple-400 min-w-[280px]"
                        onDragOver={handleDragOver}
                        onDrop={handleDrop}
                        whileHover={{ scale: 1.02, borderColor: "#a855f7" }}
                    >
                        <div className="text-center">
                            <motion.div
                                className="text-8xl mb-4"
                                animate={{ 
                                    scale: [1, 1.1, 1],
                                    rotate: [0, 5, -5, 0]
                                }}
                                transition={{ 
                                    duration: 2, 
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                            >
                                {animal.animal}
                            </motion.div>
                            <h3 className="text-3xl font-bold text-gray-800 mb-2">
                                {animal.name}
                            </h3>
                            <p className="text-lg text-gray-600">
                                Apa makanan favoritku?
                            </p>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Food Options */}
                <div className="flex gap-6 flex-wrap justify-center">
                    {foodOptions.map((foodItem, index) => (
                        <motion.div
                            key={`${foodItem.id}-${index}`}
                            className="bg-white/90 rounded-2xl p-6 shadow-xl cursor-grab active:cursor-grabbing border-4 border-white"
                            draggable
                            onDragStart={(e) => handleDragStart(e, foodItem)}
                            initial={{ scale: 0, rotate: 90 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            whileDrag={{ scale: 1.2, rotate: 10 }}
                        >
                            <div className="text-center">
                                <div className="text-6xl mb-2">{foodItem.food}</div>
                                <p className="text-sm font-bold text-gray-700">{foodItem.foodName}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Feedback */}
            <AnimatePresence>
                {showFeedback && (
                    <motion.div
                        className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            className={`text-8xl ${isCorrect ? 'animate-bounce' : 'animate-pulse'}`}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                        >
                            {isCorrect ? "🎉" : "❌"}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Fact Modal (centered) + overlay close handling */}
            <AnimatePresence>
                {showFact && isCorrect && (
                    <>
                        {/* Overlay: klik di luar modal akan menutup modal */}
                        <motion.div
                            key="overlay"
                            className="fixed inset-0 bg-black/50 z-40"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => {
                                setShowFact(false);
                                setShowCloseNote(true);
                                setTimeout(() => setShowCloseNote(false), 1400);
                            }}
                        />

                        {/* Modal content centered */}
                        <motion.div
                            key="factModal"
                            className="fixed inset-0 z-50 flex items-center justify-center p-4"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                        >
                            <motion.div
                                className="bg-white rounded-2xl shadow-xl p-6 max-w-md w-full text-center"
                                onClick={(e) => e.stopPropagation()} // mencegah overlay click ketika klik di modal
                                initial={{ y: 20 }}
                                animate={{ y: 0 }}
                                exit={{ y: 20 }}
                            >
                                <div className="flex flex-col items-center">
                                    <div className="text-6xl mb-2">🎉</div>
                                    <div className="text-2xl font-bold mb-2">Selamat!</div>
                                    <div className="text-sm text-gray-600 mb-3">Kamu memberi {animal.name} makanan yang tepat.</div>
                                </div>

                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <div className="text-gray-700 text-left">
                                        <strong>Fakta Menarik:</strong>
                                        <p className="mt-2">{animal.fact}</p>
                                    </div>
                                </div>

                                <div className="mt-4 flex justify-center">
                                    <button
                                        onClick={() => setShowFact(false)}
                                        className="bg-blue-500 text-white px-4 py-2 rounded-full"
                                    >
                                        Tutup
                                    </button>
                                </div>
                                <p className="text-xs text-gray-400 mt-3">Klik di luar untuk menutup</p>
                            </motion.div>
                        </motion.div>
                    </>
                )}

                {/* Keterangan singkat saat modal ditutup via overlay */}
                {showCloseNote && (
                    <motion.div
                        className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-60 bg-black/80 text-white px-4 py-2 rounded-full"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                    >
                        Ditutup
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
