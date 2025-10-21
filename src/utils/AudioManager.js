// Audio Manager untuk game anak-anak dengan auto-play background music
class AudioManager {
  constructor() {
    this.sounds = {};
    this.musicEnabled = true;
    this.soundEnabled = true;
    this.backgroundMusic = null;
    this.musicVolume = 0.4; // Reduced default volume
    this.soundVolume = 0.7; // 70% default
    this.currentMusicTrack = null;
    this.musicTracks = ['enjoy', 'walen'];
    this.currentTrackIndex = 0;
    this.isInitialized = false;
    this.initializeAudio();
  }

  initializeAudio() {
    // Preload background music
    this.loadAudio('enjoy', '/assets/Enjoy.mp3');
    this.loadAudio('walen', '/assets/Walen - Gameboy (freetouse.com).mp3');
    
    // Preload animal sounds
    this.loadAudio('cat', '/assets/cat-voice.wav');
    this.loadAudio('dog', '/assets/dog-voice.wav');
    this.loadAudio('cow', '/assets/cow-voice.wav');
    this.loadAudio('chicken', '/assets/chicken-voice.wav');
    this.loadAudio('bird', '/assets/bird-sound.wav');
    this.loadAudio('duck', '/assets/duck-voice.mp3');
    this.loadAudio('goat', '/assets/goat-sound.wav'); // Suara kambing

    
    // Start with random track
    this.currentTrackIndex = Math.floor(Math.random() * this.musicTracks.length);
    this.isInitialized = true;
  }

  loadAudio(key, src) {
    const audio = new Audio();
    audio.src = src;
    audio.preload = 'auto';
    audio.volume = key === 'enjoy' || key === 'walen' ? this.musicVolume : this.soundVolume;
    
    // Setup auto-next for music
    if (key === 'enjoy' || key === 'walen') {
      audio.addEventListener('ended', () => {
        if (this.musicEnabled) {
          this.playNextTrack();
        }
      });
    }
    
    // Error handling
    audio.onerror = () => {
      console.warn(`Failed to load audio: ${src}`);
    };
    
    this.sounds[key] = audio;
  }

  // Play next track automatically
  playNextTrack() {
    if (!this.musicEnabled) return;
    
    this.currentTrackIndex = (this.currentTrackIndex + 1) % this.musicTracks.length;
    const nextTrack = this.musicTracks[this.currentTrackIndex];
    this.startBackgroundMusic(nextTrack);
  }

  // Play animal sound
  playAnimalSound(animalType) {
    if (!this.soundEnabled) return;
    
    const sound = this.sounds[animalType];
    if (sound) {
      sound.currentTime = 0; // Reset to beginning
      sound.volume = this.soundVolume;
      sound.play().catch(e => console.warn('Audio play failed:', e));
    }
  }

  // Background music control with auto-start
  startBackgroundMusic(track = null) {
    if (!this.musicEnabled || !this.isInitialized) return;
    
    this.stopBackgroundMusic(); // Stop any current music
    
    // Use provided track or current track
    const trackToPlay = track || this.musicTracks[this.currentTrackIndex];
    const music = this.sounds[trackToPlay];
    
    if (music) {
      music.volume = this.musicVolume;
      music.currentTime = 0;
      music.play().catch(e => {
        console.warn('Music play failed:', e);
        // If auto-play fails, try user interaction
        this.scheduleAutoStart();
      });
      this.currentMusicTrack = music;
    }
  }

  // Schedule auto-start after user interaction
  scheduleAutoStart() {
    const startOnFirstInteraction = () => {
      this.startBackgroundMusic();
      document.removeEventListener('click', startOnFirstInteraction);
      document.removeEventListener('touchstart', startOnFirstInteraction);
    };
    
    document.addEventListener('click', startOnFirstInteraction);
    document.addEventListener('touchstart', startOnFirstInteraction);
  }

  stopBackgroundMusic() {
    if (this.currentMusicTrack) {
      this.currentMusicTrack.pause();
      this.currentMusicTrack.currentTime = 0;
      this.currentMusicTrack = null;
    }
  }

  // Auto-start music when enabled
  enableAutoMusic() {
    if (!this.isInitialized) {
      setTimeout(() => this.enableAutoMusic(), 100);
      return;
    }
    
    if (this.musicEnabled && !this.currentMusicTrack) {
      this.startBackgroundMusic();
    }
  }

  // Sound effects untuk UI (menggunakan Web Audio API untuk efek cepat)
  playClickSound() {
    if (!this.soundEnabled) return;
    
    // Simple click sound using Web Audio API for instant feedback
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);

      gainNode.gain.setValueAtTime(this.soundVolume * 0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.1);
    } catch (e) {
      console.warn('Click sound failed:', e);
    }
  }

  playSuccessSound() {
    if (!this.soundEnabled) return;
    
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const notes = [523.25, 659.25, 783.99]; // C, E, G
      
      notes.forEach((freq, index) => {
        setTimeout(() => {
          const oscillator = audioContext.createOscillator();
          const gainNode = audioContext.createGain();
          
          oscillator.connect(gainNode);
          gainNode.connect(audioContext.destination);

          oscillator.type = 'sine';
          oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);

          gainNode.gain.setValueAtTime(this.soundVolume * 0.3, audioContext.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);

          oscillator.start(audioContext.currentTime);
          oscillator.stop(audioContext.currentTime + 0.3);
        }, index * 150);
      });
    } catch (e) {
      console.warn('Success sound failed:', e);
    }
  }

  playErrorSound() {
    if (!this.soundEnabled) return;
    
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.type = 'sawtooth';
      oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
      oscillator.frequency.linearRampToValueAtTime(100, audioContext.currentTime + 0.5);

      gainNode.gain.setValueAtTime(this.soundVolume * 0.2, audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + 0.5);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.5);
    } catch (e) {
      console.warn('Error sound failed:', e);
    }
  }

  // Volume controls
  setMusicVolume(volume) {
    this.musicVolume = Math.max(0, Math.min(1, volume));
    if (this.currentMusicTrack) {
      this.currentMusicTrack.volume = this.musicVolume;
    }
    // Update all music tracks volume
    ['enjoy', 'walen'].forEach(key => {
      if (this.sounds[key]) {
        this.sounds[key].volume = this.musicVolume;
      }
    });
  }

  setSoundVolume(volume) {
    this.soundVolume = Math.max(0, Math.min(1, volume));
    // Update all sound effects volume
    ['cat', 'dog', 'cow', 'chicken', 'bird', 'duck', 'goat'].forEach(key => {
      if (this.sounds[key]) {
        this.sounds[key].volume = this.soundVolume;
      }
    });
  }

  getMusicVolume() {
    return this.musicVolume;
  }

  getSoundVolume() {
    return this.soundVolume;
  }

  // Toggle controls with auto-restart
  toggleMusic() {
    this.musicEnabled = !this.musicEnabled;
    if (this.musicEnabled) {
      this.startBackgroundMusic();
    } else {
      this.stopBackgroundMusic();
    }
    return this.musicEnabled;
  }

  toggleSound() {
    this.soundEnabled = !this.soundEnabled;
    return this.soundEnabled;
  }

  // Getters for UI
  isMusicEnabled() {
    return this.musicEnabled;
  }

  isSoundEnabled() {
    return this.soundEnabled;
  }

  // Resume audio context untuk browser modern
  resumeAudioContext() {
    // For Web Audio API effects
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      if (audioContext.state === 'suspended') {
        audioContext.resume();
      }
    } catch (e) {
      console.warn('Audio context resume failed:', e);
    }
    
    // Also try to start background music if not playing
    this.enableAutoMusic();
  }

  // Initialize auto-play (called from App component)
  initAutoPlay() {
    // Start background music after a short delay
    setTimeout(() => {
      this.enableAutoMusic();
    }, 1000);
  }
}

// Export singleton instance
export default new AudioManager();