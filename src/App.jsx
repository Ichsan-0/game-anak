import { useState, useEffect } from "react";
import HomeScreen from "./components/Homescreen";
import GameMenu from "./components/GameMenu";
import AnimalSoundGame from "./components/AnimalSoundGame";
import AnimalPuzzleGame from "./components/AnimalPuzzleGame";
import AnimalColoringGame from "./components/AnimalColoringGame";
import AnimalMatchingGame from "./components/AnimalMatchingGame";
import AnimalGameSubmenu from "./components/AnimalGameSubmenu";
import AudioManager from "./utils/AudioManager";

function App() {
  const [currentScreen, setCurrentScreen] = useState("home");

  useEffect(() => {
    // Initialize auto-play music when app starts
    AudioManager.initAutoPlay();
    
    // Cleanup on unmount
    return () => {
      AudioManager.stopBackgroundMusic();
    };
  }, []);

  const handleStartGame = () => {
    AudioManager.playClickSound();
    setCurrentScreen("menu");
  };

  const handleSelectGame = (gameCategory) => {
    AudioManager.playClickSound();
    
    // Navigate to different games based on category
    if (gameCategory.id === 1) {
      // Dunia Hewan - show submenu
      setCurrentScreen("animalSubmenu");
    }
  };

  const handleSelectAnimalGame = (animalGameType) => {
    AudioManager.playClickSound();
    
    if (animalGameType === 'sounds') {
      setCurrentScreen('animalSound');
    } else if (animalGameType === 'puzzle') {
      setCurrentScreen('animalPuzzle');
    } else if (animalGameType === 'coloring') {
      setCurrentScreen('animalColoring');
    } else if (animalGameType === 'matching') {
      setCurrentScreen('animalMatching');
    }
  };

  const handleBackToHome = () => {
    AudioManager.playClickSound();
    setCurrentScreen('home');
  };

  const handleBackToMenu = () => {
    AudioManager.playClickSound();
    
    if (currentScreen === 'animalSubmenu') {
      setCurrentScreen('menu');
    } else if (currentScreen === 'animalSound' || currentScreen === 'animalPuzzle' || currentScreen === 'animalColoring' || currentScreen === 'animalMatching') {
      setCurrentScreen('animalSubmenu');
    } else {
      setCurrentScreen('menu');
    }
  };

  return (
    <div className="App relative">
      {currentScreen === "home" && (
        <HomeScreen onStartGame={handleStartGame} />
      )}
      {currentScreen === "menu" && (
        <GameMenu 
          onBack={handleBackToHome}
          onSelectGame={handleSelectGame}
        />
      )}
      {currentScreen === "animalSubmenu" && (
        <AnimalGameSubmenu 
          onBack={handleBackToMenu}
          onSelectGame={handleSelectAnimalGame}
        />
      )}
      {currentScreen === "animalSound" && (
        <AnimalSoundGame onBack={handleBackToMenu} />
      )}
      {currentScreen === "animalPuzzle" && (
        <AnimalPuzzleGame onBack={handleBackToMenu} />
      )}
      {currentScreen === "animalColoring" && (
        <AnimalColoringGame onBack={handleBackToMenu} />
      )}
      {currentScreen === "animalMatching" && (
        <AnimalMatchingGame onBack={handleBackToMenu} />
      )}
    </div>
  );
}

export default App;