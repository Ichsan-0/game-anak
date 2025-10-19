# 🔊 Audio System Documentation

## Fitur Audio yang Telah Ditambahkan

### 🎵 Audio Manager (`src/utils/AudioManager.js`)

Sistem audio menggunakan **Web Audio API** untuk menghasilkan suara secara real-time tanpa perlu file audio eksternal.

#### Fitur Utama:
1. **Suara Hewan Sintetis**
   - Kucing: Frekuensi tinggi dengan gelombang sine
   - Anjing: Frekuensi rendah dengan gelombang sawtooth
   - Sapi: Frekuensi sangat rendah dengan gelombang square
   - Ayam: Frekuensi tinggi bervariasi
   - Burung: Frekuensi tinggi dengan variasi melody

2. **Sound Effects UI**
   - Click sound: Untuk semua tombol
   - Success sound: Chord C-E-G ketika jawaban benar
   - Error sound: Frequency sweep turun untuk jawaban salah

3. **Background Music**
   - Melodi sederhana C-D-E-F-G-F-E-D
   - Loop otomatis dengan interval 1 detik per note
   - Volume rendah (0.1) agar tidak mengganggu

4. **Audio Controls**
   - Toggle musik on/off
   - Toggle sound effects on/off
   - Auto-resume audio context (required by modern browsers)

### 🎮 Implementasi di Komponen

#### HomeScreen:
- Background music auto-start
- Sound feedback untuk toggle buttons
- Audio context resume saat mulai game

#### AnimalSoundGame:
- Real-time animal sound generation
- Audio feedback untuk jawaban benar/salah
- Click sounds untuk semua interaksi

#### GameMenu:
- Click sounds untuk navigasi
- Consistent audio experience

### 🔧 Cara Kerja Web Audio API

```javascript
// Contoh membuat suara kucing
const oscillator = this.audioContext.createOscillator();
const gainNode = this.audioContext.createGain();

oscillator.type = 'sine';
oscillator.frequency.setValueAtTime(400, this.audioContext.currentTime);
oscillator.frequency.linearRampToValueAtTime(600, this.audioContext.currentTime + 0.25);
oscillator.frequency.linearRampToValueAtTime(400, this.audioContext.currentTime + 0.5);

gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
gainNode.gain.linearRampToValueAtTime(0.3, this.audioContext.currentTime + 0.1);
gainNode.gain.linearRampToValueAtTime(0, this.audioContext.currentTime + 0.5);
```

### 🎯 Keunggulan Sistem Audio Ini

1. **No External Files**: Tidak perlu file MP3/WAV
2. **Real-time Generation**: Suara dibuat langsung di browser
3. **Lightweight**: Ukuran bundle tetap kecil
4. **Cross-browser**: Didukung semua browser modern
5. **Educational**: Anak-anak bisa belajar perbedaan frekuensi suara

### 🔧 Troubleshooting Audio

#### Jika Audio Tidak Terdengar:
1. **Check Browser Support**:
   ```javascript
   if (!window.AudioContext && !window.webkitAudioContext) {
     console.log('Web Audio API not supported');
   }
   ```

2. **Audio Context Suspended**:
   ```javascript
   if (audioContext.state === 'suspended') {
     audioContext.resume();
   }
   ```

3. **User Interaction Required**:
   - Modern browsers require user interaction before audio
   - AudioManager.resumeAudioContext() dipanggil pada click

4. **Volume Settings**:
   - Check system volume
   - Check browser tab audio settings
   - Audio controls di aplikasi (sound/music toggle)

### 🎨 Customization Audio

#### Menambah Suara Hewan Baru:
```javascript
// Di AudioManager.js
elephant: {
  frequency: [100, 80, 100],
  type: 'sawtooth',
  volume: 0.4
}
```

#### Mengubah Background Music:
```javascript
// Ganti melody array dengan nada baru
const melody = [261.63, 293.66, 329.63, 349.23]; // C-D-E-F
```

#### Menambah Sound Effect Baru:
```javascript
playHoverSound() {
  // Implementation untuk hover effect
}
```

### 📱 Mobile Compatibility

- **iOS Safari**: Memerlukan user interaction
- **Android Chrome**: Fully supported
- **Mobile Firefox**: Fully supported

### 🎵 Audio Quality Settings

```javascript
// High quality (more CPU intensive)
oscillator.frequency.exponentialRampToValueAtTime()

// Standard quality (balanced)
oscillator.frequency.linearRampToValueAtTime()

// Low quality (less CPU)
oscillator.frequency.setValueAtTime()
```

### 🔊 Volume Control Best Practices

- Background music: 0.1 (10%)
- Sound effects: 0.2-0.4 (20-40%)
- Animal sounds: 0.3 (30%)
- UI feedback: 0.2 (20%)

Sistem audio ini memberikan pengalaman interaktif yang kaya tanpa memerlukan file audio eksternal, sehingga loading time tetap cepat dan pengalaman bermain lebih menyenangkan untuk anak-anak! 🎉