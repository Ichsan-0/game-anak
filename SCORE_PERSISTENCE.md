# Score Persistence Feature

## Overview
Semua game sekarang menyimpan skor secara otomatis menggunakan `localStorage`. Skor akan tetap tersimpan meskipun:
- Page di-refresh
- Browser ditutup
- User keluar dari game dan masuk kembali

## Implementation

### Games dengan Score Persistence:
1. **AnimalSoundGame** - localStorage key: `animalSoundGameScore`
2. **AnimalMatchingGame** - localStorage key: `animalMatchingGameScore`
3. **AnimalPuzzleGame** - localStorage key: `animalPuzzleGameScore`
4. **PlantPuzzleGame** - localStorage key: `plantPuzzleGameScore`
5. **PlantShadowMatchingGame** - localStorage key: `plantShadowMatchingGameScore`
6. **PlanetMatchingGame** - localStorage key: `planetMatchingGameScore`

### How It Works:

#### 1. Load Score saat Inisialisasi
```javascript
const [score, setScore] = useState(() => {
  const savedScore = localStorage.getItem('gameNameScore');
  return savedScore ? parseInt(savedScore, 10) : 0;
});
```

#### 2. Save Score setiap kali berubah
```javascript
useEffect(() => {
  localStorage.setItem('gameNameScore', score.toString());
}, [score]);
```

## Clear Score (for testing)
Untuk menghapus skor tersimpan, buka browser console dan ketik:
```javascript
// Hapus skor satu game
localStorage.removeItem('animalSoundGameScore');

// Atau hapus semua data localStorage
localStorage.clear();
```

## Technical Details:
- Menggunakan `useState` dengan lazy initializer function
- Automatic save dengan `useEffect` dependency pada `score`
- Parsing aman dengan `parseInt(savedScore, 10)`
- Default value 0 jika tidak ada data tersimpan
