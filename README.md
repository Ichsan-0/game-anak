# 🌟 Taman Ciptaan Tuhan - Game Edukasi Anak 

Sebuah aplikasi game edukasi interaktif untuk anak-anak yang mengajarkan tentang hewan, tumbuhan, dan alam semesta dengan cara yang menyenangkan!

## ✨ Fitur Utama

### 🏠 Home Screen yang Menarik
- **Animasi bergerak**: Awan, matahari, hewan, dan elemen alam yang beranimasi
- **Gradien warna cerah**: Background langit yang indah dengan gunung hijau
- **Elemen interaktif**: Tombol sound, musik, dan pengaturan dengan hover effects
- **Font ramah anak**: Menggunakan Fredoka One dan Baloo 2
- **Cursor kustom**: Bintang sebagai cursor

### 🎮 Game Menu
- **4 kategori permainan**:
  - 🐾 Dunia Hewan
  - 🌱 Dunia Tumbuhan  
  - 🌌 Alam Semesta
  - 🌈 Warna & Bentuk
- **Animasi kartu**: Setiap kategori dengan animasi masuk yang menarik
- **System scoring**: Star, trophy, dan heart counter
- **Background dinamis**: Bintang dan elemen bergerak

### 🎵 Game "Tebak Suara Hewan"
- **5 hewan berbeda**: Kucing, Anjing, Sapi, Ayam, Burung
- **System lives**: 3 nyawa untuk setiap permainan
- **Progress bar**: Menunjukkan kemajuan permainan
- **Feedback visual**: Animasi saat jawaban benar/salah
- **Scoring system**: 100 poin per jawaban benar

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
   npm run build
   ```

## 📁 Struktur Komponen

```
src/
├── components/
│   ├── Homescreen.jsx          # Landing page dengan animasi
│   ├── GameMenu.jsx            # Menu pilihan kategori game
│   └── AnimalSoundGame.jsx     # Game tebak suara hewan
├── App.jsx                     # Router utama
└── index.css                   # Styling global dan animasi
```

## 🎯 Fitur Interaktif

### Home Screen
- ☁️ Awan bergerak dengan kecepatan berbeda
- 🌞 Matahari berputar dengan efek scale
- 🐰🦋🐝 Hewan bergerak dengan animasi bounce dan wiggle
- ⭐✨💫 Bintang berkedip dengan opacity animation
- 🌳🌲🌿 Pohon dan tumbuhan statis sebagai elemen landscape

### Game Menu
- 🎨 Hover effects pada setiap kartu kategori
- 📊 Display score, trophy, dan lives
- 🎈 Footer dengan emoji beranimasi
- ⭐ Background dengan bintang bergerak random

### Animal Sound Game
- 🎵 Visual representation suara hewan
- 📈 Progress bar yang smooth
- 💯 Sistem scoring real-time
- 🎉 Feedback modal dengan animasi
- 🏆 Victory/game over screen

## 🎨 Customization

### Menambah Hewan Baru
```javascript
const animals = [
  {
    id: 6,
    name: "Bebek",
    emoji: "🦆",
    sound: "Kwak kwak!",
    options: ["Bebek", "Angsa", "Ayam", "Burung"]
  }
];
```

### Menambah Kategori Game Baru
```javascript
const gameCategories = [
  {
    id: 5,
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
