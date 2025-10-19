# 🛠️ Setup Guide untuk Game Anak

## Jika terjadi masalah dengan NPM di Windows

Jika Anda mendapat error tentang script execution policy, jalankan perintah berikut di PowerShell sebagai Administrator:

```powershell
Set-ExecutionPolicy RemoteSigned
```

Kemudian restart terminal dan coba lagi:

```bash
npm start
```

## Dependencies yang Dibutuhkan

Pastikan semua dependencies sudah terinstall:

```bash
npm install framer-motion lucide-react
```

## Struktur File yang Telah Dibuat/Dimodifikasi

### 1. src/components/Homescreen.jsx ✅
- Ditambahkan animasi awan bergerak
- Background gradien yang lebih menarik
- Hewan bergerak (kelinci, kupu-kupu, lebah)
- Tombol interaktif dengan hover effects
- Judul dengan gradien text dan animasi
- Matahari berputar dan bintang berkedip
- Bunga dan pohon sebagai elemen landscape

### 2. src/components/GameMenu.jsx ✅ (BARU)
- 4 kategori game dengan animasi kartu
- Background elemen bergerak (bintang)
- Sistem scoring (star, trophy, heart)
- Hover effects dan transisi smooth
- Responsive grid layout

### 3. src/components/AnimalSoundGame.jsx ✅ (BARU)
- Game interaktif tebak suara hewan
- 5 hewan dengan pilihan ganda
- Sistem lives dan scoring
- Progress bar
- Feedback modal dengan animasi
- Victory/game over screen

### 4. src/App.jsx ✅
- Routing antar komponen
- State management untuk navigasi
- Handler untuk tombol back dan navigation

### 5. src/index.css ✅
- Font Fredoka One dan Baloo 2
- Animasi kustom (float, wiggle, pulse-glow)
- Gradien bergerak untuk text
- Custom cursor (bintang)
- Custom scrollbar

### 6. README.md ✅
- Dokumentasi lengkap
- Panduan penggunaan
- Fitur-fitur yang tersedia
- Tips pengembangan

## Cara Menjalankan

1. Buka terminal di folder project
2. Install dependencies: `npm install`
3. Jalankan aplikasi: `npm start`
4. Buka browser di `http://localhost:3000`

## Fitur yang Berfungsi

✅ **Home Screen dengan Animasi**
- Awan bergerak dengan timing berbeda
- Hewan bergerak (bounce, wiggle, scale)
- Matahari berputar
- Bintang berkedip
- Tombol hover effects

✅ **Game Menu**
- 4 kategori game yang dapat diklik
- Animasi kartu masuk
- Hover effects
- Background dinamis

✅ **Game Tebak Suara Hewan**
- Pilihan ganda interaktif
- Sistem scoring dan lives
- Progress tracking
- Feedback visual
- End game screen

## Pengembangan Selanjutnya

### Game Tambahan yang Bisa Ditambahkan:
1. **Puzzle Hewan** - Drag & drop pieces
2. **Tanam Bunga** - Simulation game
3. **Jelajahi Planet** - Space adventure
4. **Mix Warna** - Color learning

### Improvements:
1. **Audio Integration** - Real sound effects
2. **Local Storage** - Save high scores
3. **More Animations** - Particle effects
4. **PWA Support** - Offline capability
5. **Multiplayer** - Competition mode

## Troubleshooting

### NPM Script Policy Error
```powershell
# Sebagai Administrator
Set-ExecutionPolicy RemoteSigned
```

### Dependencies Missing
```bash
npm install
```

### Port Already in Use
```bash
# Gunakan port lain
npm start -- --port 3001
```

### Tailwind CSS Tidak Berfungsi
Pastikan `tailwind.config.js` ada dan berisi:
```javascript
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

## Performance Tips

1. **Optimasi Gambar**: Gunakan WebP format
2. **Code Splitting**: Lazy loading untuk komponen
3. **Memoization**: React.memo untuk komponen statis
4. **Bundle Analysis**: Gunakan `npm run build` dan analisis size

## Browser Support

✅ Chrome 70+
✅ Firefox 65+
✅ Safari 12+
✅ Edge 79+

Aplikasi ini menggunakan modern CSS dan JavaScript features, jadi pastikan browser mendukung:
- CSS Grid
- Flexbox
- ES6+ Features
- Framer Motion animations