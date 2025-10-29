## Repositories Github : https://github.com/Ichsan-0/game-anak.git
## Aplikasi siap uji coba di hosting pribadi : https://gameanak.ichsanhub.site/

# 🌟 Taman Ciptaan Tuhan - Game Edukasi Anak 

Sebuah aplikasi game edukasi interaktif untuk anak-anak yang mengajarkan tentang hewan, tumbuhan, dan alam semesta dengan cara yang menyenangkan!

## ✨ Fitur Utama

### 🏠 Home Screen yang Menarik
- **Animasi bergerak**: Awan, matahari, hewan, dan elemen alam yang beranimasi
- **Gradien warna cerah**: Background langit yang indah dengan gunung hijau
- **Elemen interaktif**: Tombol pengaturan, info, dan volume control dengan hover effects
- **Font ramah anak**: Menggunakan Fredoka One dan Baloo 2
- **Cursor kustom**: Bintang sebagai cursor
- **Modal informatif**: Panduan permainan, reset skor, dan kredit tim

### 🎮 Game Menu
- **3 kategori permainan**:
  - 🐾 Dunia Hewan (3 game)
  - 🌱 Dunia Tumbuhan (2 game)
  - 🌌 Alam Semesta (2 game)
- **Animasi kartu**: Setiap kategori dengan animasi masuk yang menarik
- **System scoring**: Skor tersimpan di localStorage untuk setiap game
- **Background dinamis**: Bintang dan elemen bergerak
- **Audio Manager**: Background music dan sound effects terintegrasi

### 🐾 Dunia Hewan
#### 1. 🎵 Tebak Suara Hewan
- **12 hewan berbeda**: Kucing, Anjing, Sapi, Ayam, Burung, Bebek, Kambing, Kuda, Domba, Singa, Gajah, Monyet
- **Audio nyata**: Rekaman suara asli hewan
- **System lives**: 5 nyawa untuk setiap permainan
- **Feedback visual & audio**: Animasi dan voice-over saat jawaban benar/salah
## 🛠 Teknologi yang Digunakan

- **React 19.2.0**: Framework utama
- **Framer Motion 12.23.24**: Untuk animasi yang smooth dan interaktif
- **Tailwind CSS 3.4.0**: Styling yang responsive dan modern (mobile-first)
- **Lucide React**: Icon set yang lengkap dan modern
- **Web Audio API**: Audio manager untuk musik dan sound effects
- **localStorage API**: Persistent scoring system
- **Touch Events**: Support mobile drag & drop
- **CSS Custom**: Animasi dan gradien kustom suara sukses
- **Reset & replay**: Tombol untuk mengulang permainan

#### 3. 🎯 Cocokkan Hewan
- **10 hewan**: Kucing, Anjing, Sapi, Ayam, Burung, Bebek, Kambing, Kuda, Domba, Singa
- **Sistem bayangan**: Cocokkan hewan dengan siluet yang tepat
- **Animasi interaktif**: Drag clone untuk mobile experience
- **Feedback sukses**: Pop-up animasi saat pencocokan benar

### 🌱 Dunia Tumbuhan
#### 1. 🌿 Cocokkan Bayangan Tanaman
- **8 tanaman**: Mawar, Matahari, Tulip, Anggrek, Melati, Kaktus, Bunga Sepatu, Lavender
- **Drag & Drop interaktif**: Support desktop dan mobile
- **Visual feedback**: Animasi saat pencocokan benar
- **Scoring**: 100 poin per jawaban benar

#### 2. 🧩 Puzzle Tanaman
- **8 tanaman**: Sama seperti matching game
- **Grid 3x3**: 9 pieces per puzzle
- **Shuffle acak**: Setiap game berbeda
- **Auto-check**: Validasi otomatis saat semua pieces ditempatkan
- **Modal kemenangan**: Layar penyelesaian dengan animasi

### 🌌 Alam Semesta
#### 1. 🪐 Susun Tata Surya
- **8 planet**: Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus
- **Urutan dari matahari**: Susun planet sesuai jarak dari matahari
- **Animasi orbit**: Layar kemenangan menampilkan planet mengorbit
- **Video edukasi**: Lagu planet tata surya untuk anak-anak
- **Gambar AI**: Planet images dibuat menggunakan Gemini AI
- **Horizontal layout**: Tata surya horizontal dengan matahari di kiri

#### 2. 🧩 Puzzle Planet
- **8 planet**: Sama seperti matching game
- **Grid 3x3**: 9 pieces per puzzle
- **Tema luar angkasa**: Background dengan bintang beranimasi
- **Modal kemenangan**: Animasi planet dan konfetti

## 🛠 Teknologi yang Digunakan

- **React 19.2.0**: Framework utama
- **Framer Motion 12.23.24**: Untuk animasi yang smooth
- **Tailwind CSS**: Styling yang responsive dan modern
- **Lucide React**: Icon set yang lengkap
- **CSS Custom**: Animasi dan gradien kustom

## 🎨 Desain Highlights

### Animasi Kustom
```css
/* Animasi mengambang */
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

/* Animasi goyang */
@keyframes wiggle {
  0%, 100% { transform: rotate(0deg); }
  25% { transform: rotate(5deg); }
  75% { transform: rotate(-5deg); }
}

/* Gradien bergerak untuk judul */
@keyframes gradient-shift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
```

### Warna Tema
- **Langit**: Blue-300 to Purple-200 to Pink-200
- **Alam**: Green-700 to Green-300 (multiple layers)
- **Tombol**: Orange-400 to Red-400 to Pink-400
- **Game Cards**: Gradien sesuai tema (orange-red, green-blue, purple-pink, yellow-orange)

## 🚀 Cara Menjalankan

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Jalankan development server**:
   ```bash
   npm start
   ```

3. **Build untuk production**:
   ```bash
## 📁 Struktur Komponen

```
src/
├── components/
│   ├── Homescreen.jsx              # Landing page dengan animasi
│   ├── GameMenu.jsx                # Menu pilihan kategori game
│   ├── SharedModals.jsx            # Modal reusable (Guide, Reset, Credits)
│   ├── VolumeControl.jsx           # Kontrol volume audio
│   │
│   ├── AnimalGameSubmenu.jsx       # Submenu dunia hewan
│   ├── AnimalSoundGame.jsx         # Game tebak suara hewan
│   ├── AnimalPuzzleGame.jsx        # Game puzzle hewan
│   ├── AnimalMatchingGame.jsx      # Game cocokkan hewan
│   │
## 🎯 Fitur Interaktif

### Home Screen
- ☁️ Awan bergerak dengan kecepatan berbeda
- 🌞 Matahari berputar dengan efek scale
- 🐰🦋🐝 Hewan bergerak dengan animasi bounce dan wiggle
- ⭐✨💫 Bintang berkedip dengan opacity animation
- 🌳🌲🌿 Pohon dan tumbuhan statis sebagai elemen landscape
- ⚙️ Modal panduan, reset skor, dan kredit tim
- 🔊 Volume control yang berfungsi

### Game Menu
- 🎨 Hover effects pada setiap kartu kategori
- 📊 Display total skor dari semua game
- 🎈 Footer dengan emoji beranimasi
- ⭐ Background dengan bintang bergerak random
- 🔄 Reset skor dengan konfirmasi modal

### Semua Game
- 🎵 Audio real-time (suara hewan, sound effects)
- 📈 Progress tracking dan scoring
- 💯 localStorage untuk menyimpan skor
## � Customization

### Menambah Hewan Baru di Sound Game
```javascript
const animals = [
  {
    id: 13,
    name: "Bebek",
    emoji: "🦆",
    sound: "/assets/animals/bebek.mp3", // Audio file path
    options: ["Bebek", "Angsa", "Ayam", "Burung"]
  }
];
```

### Menambah Planet Baru
```javascript
const planets = [
  { 
    id: 9, 
    name: 'Pluto', 
    image: '/assets/planet/pluto.png', 
    color: '#8B7355', 
    size: 45, 
    orbit: 450 
  }
];
```

### Menambah Tanaman Baru
```javascript
const plants = [
  { 
    id: 9, 
    name: 'Anggrek', 
    image: '/assets/plants/anggrek.png' 
  }
];
```

### Menambah Voice-Over Baru
Di `AudioManager.js`:
```javascript
const correctVoices = [
  '/assets/sounds/benar1.mp3',
  '/assets/sounds/benar2.mp3',
  '/assets/sounds/benar3.mp3'
];
``` Game Menu
- 🎨 Hover effects pada setiap kartu kategori
- 📊 Display score, trophy, dan lives
- 🎈 Footer dengan emoji beranimasi
- ⭐ Background dengan bintang bergerak random

### Animal Sound Game
- 🎵 Visual representation suara hewan
## 🌟 Tips Pengembangan

1. **Optimasi Performance**: Gunakan `React.memo()` untuk komponen yang tidak sering berubah
2. **Accessibility**: Tambahkan `aria-labels` untuk screen readers
3. **Offline Support**: Implementasi Service Worker untuk PWA (rencana)
4. **Responsive Design**: Sudah mobile-first dengan Tailwind CSS
5. **Audio Preloading**: Preload audio files untuk performa lebih baik
6. **DRY Principle**: Gunakan SharedModals untuk komponen yang berulang
7. **Touch Support**: Implementasi drag clone untuk mobile experience

## 📱 Responsive Design

- **Mobile First**: 
  - Touch-optimized drag & drop dengan visual clone
  - Tombol besar dan spacing yang cukup
  - Modal responsive dengan `sm:` breakpoint
  - Layout `flex-col sm:flex-row` untuk adaptif
  
- **Tablet**: 
  - Layout grid yang menyesuaikan
  - Spacing dan padding optimal
  
- **Desktop**: 
  - Full experience dengan hover effects
  - Drag & drop native browser
  - Larger fonts dan images

## 🎵 Audio Integration

✅ **Sudah Diimplementasikan**:
- Background music otomatis dengan autoplay
- Sound effects untuk click, success, error
- Real audio recording untuk 12 suara hewan
- Voice-over acak untuk feedback benar/salah
- Volume control terpisah untuk music dan sound

## Pengembang

### 💻 Programmer
**Muhammad Ichsan, S.Kom**
- UIN Ar-Raniry Banda Aceh
- Pranata Komputer Ahli Pertama


## 🙏 Kredit & Sumber

### Aset Visual
- **Logo & Partnership**: 
  - Logo Tut Wuri Handayani
  - Logo Bermutu
  - Logo Ramah Anak
  - Logo Paudpedia
  
- **Gambar Planet**: Dibuat menggunakan Gemini AI

### Audio & Video
- **Video Edukasi**: [Lagu Planet Tata Surya - Kids Educational Rhymes](https://www.youtube.com/watch?v=nHjqkCCbky4)
- **Suara Hewan**: Rekaman audio asli dari berbagai sumber
- **Voice-Over**: Rekaman kustom untuk feedback game

---

*"Membuat belajar menjadi menyenangkan untuk anak-anak di seluruh dunia!"* 🌍✨

Created with ❤️ by Tim Pengembang UIN Ar-Raniry
    title: "🎵 Dunia Musik",
    description: "Belajar not dan instrumen!",
    color: "from-indigo-400 to-purple-400",
    icon: "🎼",
    games: ["Tebak Instrumen", "Not Musik", "Karaoke Anak"]
  }
];
```

## 🌟 Tips Pengembangan

1. **Optimasi Performance**: Gunakan `React.memo()` untuk komponen yang tidak sering berubah
2. **Accessibility**: Tambahkan `aria-labels` untuk screen readers
3. **Sound Effects**: Integrasikan Web Audio API untuk efek suara
4. **Offline Support**: Implementasi Service Worker untuk PWA
5. **Responsive Design**: Test di berbagai ukuran layar

## 📱 Responsive Design

- **Mobile**: Optimized untuk touchscreen dengan tombol besar
- **Tablet**: Layout grid yang menyesuaikan
- **Desktop**: Full experience dengan hover effects

## 🎵 Audio Integration (Coming Soon)

Rencana untuk menambahkan:
- Background music yang lembut
- Sound effects untuk setiap interaksi
- Real audio recording untuk suara hewan
- Volume control yang berfungsi

## 👨‍💻 Developer

Created with ❤️ by **Muhammad Ichsan, S.Kom**

---

*"Membuat belajar menjadi menyenangkan untuk anak-anak di seluruh dunia!"* 🌍✨

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
