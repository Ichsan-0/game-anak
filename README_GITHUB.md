# 🌟 Taman Ciptaan Tuhan - Game Edukasi Anak

[![React](https://img.shields.io/badge/React-19.2.0-blue.svg)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4.0-blue.svg)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Sebuah aplikasi game edukasi interaktif untuk anak-anak yang mengajarkan tentang hewan, tumbuhan, dan alam semesta dengan cara yang menyenangkan!

![Game Screenshot](https://via.placeholder.com/800x400/87CEEB/000000?text=Game+Anak+Screenshot)

## ✨ Fitur Utama

### 🏠 Home Screen yang Menarik
- **Animasi bergerak**: Awan, matahari, hewan, dan elemen alam yang beranimasi
- **Gradien warna cerah**: Background langit yang indah dengan gunung hijau
- **Elemen interaktif**: Volume control dengan hover effects
- **Font ramah anak**: Menggunakan Fredoka One dan Baloo 2

### 🎮 Game Menu
- **4 kategori permainan**:
  - 🐾 Dunia Hewan
  - 🌱 Dunia Tumbuhan  
  - 🌌 Alam Semesta
  - 🌈 Warna & Bentuk
- **Animasi kartu**: Setiap kategori dengan animasi masuk yang menarik
- **System scoring**: Star, trophy, dan heart counter

### 🎵 Game "Tebak Suara Hewan"
- **5 hewan berbeda**: Kucing, Anjing, Sapi, Ayam, Burung
- **Audio files asli**: Suara hewan real dalam format WAV
- **System lives**: 3 nyawa untuk setiap permainan
- **Audio feedback**: Success/error sounds dengan volume control

## 🎵 Sistem Audio Canggih

### Background Music
- **Auto-play**: Musik mulai otomatis dengan random selection
- **2 Track**: Enjoy.mp3 dan Walen - Gameboy.mp3
- **Auto-next**: Otomatis putar track berikutnya
- **Continuous**: Berlanjut di semua halaman

### Volume Control System
- **Advanced Panel**: Volume control terpisah untuk musik dan sound
- **Real-time Adjustment**: Volume 0-100% dengan visual feedback
- **Toggle Controls**: On/off individual untuk musik dan suara
- **Test Function**: Button untuk test audio

## 🛠 Teknologi yang Digunakan

- **[React 19.2.0](https://reactjs.org/)**: Framework utama
- **[Framer Motion 12.23.24](https://www.framer.com/motion/)**: Animasi yang smooth
- **[Tailwind CSS 3.4.0](https://tailwindcss.com/)**: Styling responsive dan modern
- **[Lucide React](https://lucide.dev/)**: Icon set yang lengkap
- **Web Audio API**: Real-time audio processing

## 🚀 Quick Start

### Prerequisites
- Node.js 16.0 atau lebih tinggi
- npm atau yarn

### Installation

1. **Clone repository**
   ```bash
   git clone https://github.com/Ichsan-0/game-anak.git
   cd game-anak
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Open browser**
   ```
   http://localhost:3000
   ```

### Build for Production
```bash
npm run build
```

## 📁 Struktur Project

```
game-anak/
├── public/
│   ├── assets/                 # Audio files
│   │   ├── Enjoy.mp3          # Background music
│   │   ├── Walen - Gameboy.mp3 # Background music
│   │   ├── cat-voice.wav      # Animal sounds
│   │   ├── dog-voice.wav      # Animal sounds
│   │   ├── cow-voice.wav      # Animal sounds
│   │   ├── chicken-voice.wav  # Animal sounds
│   │   └── bird-sound.wav     # Animal sounds
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Homescreen.jsx     # Landing page
│   │   ├── GameMenu.jsx       # Game categories
│   │   ├── AnimalSoundGame.jsx # Animal guessing game
│   │   └── VolumeControl.jsx  # Audio controls
│   ├── utils/
│   │   └── AudioManager.js    # Audio system
│   ├── App.jsx                # Main app component
│   └── index.css             # Global styles
├── README.md
└── package.json
```

## 🎯 Cara Bermain

### 1. Home Screen
- Klik tombol volume (ungu) untuk mengatur audio
- Klik "Mulai Bermain!" untuk masuk ke menu game

### 2. Game Menu
- Pilih kategori "🐾 Dunia Hewan" untuk main game tebak suara
- Volume control tetap tersedia di header

### 3. Game Tebak Suara Hewan
- Klik "🔊 Dengarkan Suara!" untuk mendengar suara hewan
- Pilih jawaban yang benar dari 4 pilihan
- Dapatkan poin untuk jawaban benar
- 3 nyawa untuk setiap permainan

## 🎨 Customization

### Menambah Hewan Baru
```javascript
// Di AnimalSoundGame.jsx
const animals = [
  {
    id: 6,
    name: "Bebek",
    emoji: "🦆",
    sound: "Kwak kwak!",
    audioType: "duck",
    options: ["Bebek", "Angsa", "Ayam", "Burung"]
  }
];
```

### Menambah Audio File
1. Tambahkan file audio ke `public/assets/`
2. Update `AudioManager.js`:
   ```javascript
   this.loadAudio('duck', '/assets/duck-voice.wav');
   ```

## 🎵 Audio Files Credits

- **Background Music**: 
  - Enjoy.mp3 (Background music)
  - Walen - Gameboy.mp3 (Retro gaming music)
- **Animal Sounds**: Real animal voice recordings

## 🌟 Features Roadmap

- [ ] **More Games**: Puzzle, Memory, Color Mixing
- [ ] **Progress Tracking**: Local storage untuk high scores
- [ ] **Multiplayer Mode**: Competition dengan teman
- [ ] **More Animals**: Tambah variasi hewan
- [ ] **PWA Support**: Offline gameplay
- [ ] **Mobile App**: React Native version

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Developer

**Muhammad Ichsan, S.Kom**
- GitHub: [@Ichsan-0](https://github.com/Ichsan-0)
- Email: ichsan@example.com

## 🙏 Acknowledgments
 thankyou
- React team untuk framework yang amazing
- Framer Motion untuk animation library
- Tailwind CSS untuk utility-first CSS
- Lucide React untuk beautiful icons
- All contributors dan testers

---

<div align="center">
  <strong>Membuat belajar menjadi menyenangkan untuk anak-anak di seluruh dunia!</strong> 🌍✨
  
  ⭐ **Jika project ini membantu, berikan star ya!** ⭐
</div>