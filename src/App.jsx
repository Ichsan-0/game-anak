import { useState, useEffect } from "react";
import HomeScreen from "./components/Homescreen";
import GameMenu from "./components/GameMenu";
import AnimalSoundGame from "./components/AnimalSoundGame";
import AnimalPuzzleGame from "./components/AnimalPuzzleGame";
import AnimalColoringGame from "./components/AnimalColoringGame";
import AnimalMatchingGame from "./components/AnimalMatchingGame";
import AnimalGameSubmenu from "./components/AnimalGameSubmenu";
import PlantGameSubmenu from "./components/PlantGameSubmenu";
import SpaceGameSubmenu from "./components/SpaceGameSubmenu";
import PlantShadowMatchingGame from "./components/PlantShadowMatchingGame";
import PlantPuzzleGame from "./components/PlantPuzzleGame";
import PlantColoringGame from "./components/PlantColoringGame";
import PlanetMatchingGame from "./components/PlanetMatchingGame";
import PlanetColoringGame from "./components/PlanetColoringGame";
import PlanetPuzzleGame from "./components/PlanetPuzzleGame";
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
    } else if (gameCategory.id === 2) {
      // Dunia Tumbuhan - show submenu
      setCurrentScreen("plantSubmenu");
    } else if (gameCategory.id === 3) {
      // Alam Semesta - show submenu
      setCurrentScreen("spaceSubmenu");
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

  const handleSelectPlantGame = (plantGameType) => {
    AudioManager.playClickSound();
    
    if (plantGameType === 'shadowMatching') {
      setCurrentScreen('plantShadowMatching');
    } else if (plantGameType === 'coloring') {
      setCurrentScreen('plantColoring');
    } else if (plantGameType === 'puzzle') {
      setCurrentScreen('plantPuzzle');
    } else if (plantGameType === 'planting') {
      setCurrentScreen('plantPlanting');
    }
  };

  const handleSelectSpaceGame = (spaceGameType) => {
    AudioManager.playClickSound();
    
    if (spaceGameType === 'planetMatching') {
      setCurrentScreen('planetMatching');
    } else if (spaceGameType === 'planetColoring') {
      setCurrentScreen('planetColoring');
    } else if (spaceGameType === 'planetPuzzle') {
      setCurrentScreen('planetPuzzle');
    }
  };

  const handleBackToHome = () => {
    AudioManager.playClickSound();
    setCurrentScreen('home');
  };

  const handleBackToMenu = () => {
    AudioManager.playClickSound();
    
    if (currentScreen === 'animalSubmenu' || currentScreen === 'plantSubmenu' || currentScreen === 'spaceSubmenu') {
      setCurrentScreen('menu');
    } else if (currentScreen === 'animalSound' || currentScreen === 'animalPuzzle' || currentScreen === 'animalColoring' || currentScreen === 'animalMatching') {
      setCurrentScreen('animalSubmenu');
    } else if (currentScreen === 'plantShadowMatching' || currentScreen === 'plantColoring' || currentScreen === 'plantPlanting' || currentScreen === 'plantPuzzle') {
      setCurrentScreen('plantSubmenu');
    } else if (currentScreen === 'planetMatching' || currentScreen === 'planetColoring' || currentScreen === 'planetPuzzle') {
      setCurrentScreen('spaceSubmenu');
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
      {currentScreen === "plantSubmenu" && (
        <PlantGameSubmenu 
          onBack={handleBackToMenu}
          onSelectGame={handleSelectPlantGame}
        />
      )}
      {currentScreen === "plantShadowMatching" && (
        <PlantShadowMatchingGame onBack={handleBackToMenu} />
      )}
      {currentScreen === "plantPuzzle" && (
        <PlantPuzzleGame onBack={handleBackToMenu} />
      )}
      {currentScreen === "plantColoring" && (
        <PlantColoringGame onBack={handleBackToMenu} />
      )}
      {currentScreen === "spaceSubmenu" && (
        <SpaceGameSubmenu 
          onBack={handleBackToMenu}
          onSelectGame={handleSelectSpaceGame}
        />
      )}
      {currentScreen === "planetMatching" && (
        <PlanetMatchingGame onBack={handleBackToMenu} />
      )}
      {currentScreen === "planetColoring" && (
        <PlanetColoringGame onBack={handleBackToMenu} />
      )}
      {currentScreen === "planetPuzzle" && (
        <PlanetPuzzleGame onBack={handleBackToMenu} />
      )}
    </div>
  );
}

export default App;