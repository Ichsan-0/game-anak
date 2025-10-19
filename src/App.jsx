import { useState, useEffect } from "react";
import HomeScreen from "./components/Homescreen";
import GameMenu from "./components/GameMenu";
import AnimalSoundGame from "./components/AnimalSoundGame";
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
    setCurrentScreen("menu");
  };

  const handleBackToHome = () => {
    setCurrentScreen("home");
  };

  const handleBackToMenu = () => {
    setCurrentScreen("menu");
  };

  const handleSelectGame = (gameCategory) => {
    // Demo: langsung ke game tebak suara hewan
    if (gameCategory.id === 1) {
      setCurrentScreen("animalSound");
    }
  };

  return (
    <div className="App">
      {currentScreen === "home" && (
        <HomeScreen onStartGame={handleStartGame} />
      )}
      {currentScreen === "menu" && (
        <GameMenu 
          onBack={handleBackToHome}
          onSelectGame={handleSelectGame}
        />
      )}
      {currentScreen === "animalSound" && (
        <AnimalSoundGame onBack={handleBackToMenu} />
      )}
    </div>
  );
}

export default App;