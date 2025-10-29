import { motion, AnimatePresence } from "framer-motion";
import AudioManager from "../utils/AudioManager";

export function GuideModal({ showGuide, setShowGuide, handleResetScore }) {
  return (
    <AnimatePresence>
      {showGuide && (
        <motion.div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            AudioManager.playClickSound();
            setShowGuide(false);
          }}
        >
          <motion.div
            className="bg-white rounded-3xl p-4 sm:p-8 shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.8, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 50 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center mb-4 sm:mb-6">
              <h2 className="text-2xl sm:text-4xl font-bold text-transparent bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text mb-2">
                📚 Panduan Bermain
              </h2>
              <p className="text-sm sm:text-base text-gray-600">Cara bermain Taman Ciptaan Tuhan</p>
            </div>

            <div className="space-y-4 sm:space-y-6">
              {/* Dunia Hewan */}
              <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-2xl p-4 sm:p-6 border-2 border-orange-200">
                <h3 className="text-lg sm:text-2xl font-bold text-orange-600 mb-2 sm:mb-3 flex items-center gap-2">
                  🐾 Dunia Hewan
                </h3>
                <ul className="space-y-2 text-gray-700 text-sm sm:text-base">
                  <li className="flex items-start gap-2">
                    <span className="text-lg sm:text-xl flex-shrink-0">🔊</span>
                    <div>
                      <strong>Tebak Suara:</strong> Dengarkan suara hewan dan pilih gambar yang tepat!
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lg sm:text-xl flex-shrink-0">🧩</span>
                    <div>
                      <strong>Puzzle Hewan:</strong> Susun potongan gambar jadi satu. Drag & drop atau klik untuk menukar!
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lg sm:text-xl flex-shrink-0">🎨</span>
                    <div>
                      <strong>Mewarnai Hewan:</strong> Pilih warna lalu klik area gambar untuk mewarnai!
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lg sm:text-xl flex-shrink-0">🍖</span>
                    <div>
                      <strong>Cocokkan Makanan:</strong> Cocokkan hewan dengan makanan kesukaannya!
                    </div>
                  </li>
                </ul>
              </div>

              {/* Dunia Tumbuhan */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-4 sm:p-6 border-2 border-green-200">
                <h3 className="text-lg sm:text-2xl font-bold text-green-600 mb-2 sm:mb-3 flex items-center gap-2">
                  🌱 Dunia Tumbuhan
                </h3>
                <ul className="space-y-2 text-gray-700 text-sm sm:text-base">
                  <li className="flex items-start gap-2">
                    <span className="text-lg sm:text-xl flex-shrink-0">👥</span>
                    <div>
                      <strong>Cocokkan Bayangan:</strong> Temukan tanaman yang cocok dengan bayangannya!
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lg sm:text-xl flex-shrink-0">🧩</span>
                    <div>
                      <strong>Puzzle Tumbuhan:</strong> Susun gambar tanaman dengan drag & drop!
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lg sm:text-xl flex-shrink-0">🎨</span>
                    <div>
                      <strong>Mewarnai Tumbuhan:</strong> Warnai berbagai jenis tanaman sesuai imajinasimu!
                    </div>
                  </li>
                </ul>
              </div>

              {/* Alam Semesta */}
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-4 sm:p-6 border-2 border-indigo-200">
                <h3 className="text-lg sm:text-2xl font-bold text-indigo-600 mb-2 sm:mb-3 flex items-center gap-2">
                  🌌 Alam Semesta
                </h3>
                <ul className="space-y-2 text-gray-700 text-sm sm:text-base">
                  <li className="flex items-start gap-2">
                    <span className="text-lg sm:text-xl flex-shrink-0">🪐</span>
                    <div>
                      <strong>Susun Tata Surya:</strong> Cocokkan planet dengan bayangannya di orbit yang benar!
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lg sm:text-xl flex-shrink-0">🎨</span>
                    <div>
                      <strong>Mewarnai Planet:</strong> Warnai planet dan luar angkasa dengan warna favoritmu!
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lg sm:text-xl flex-shrink-0">🧩</span>
                    <div>
                      <strong>Puzzle Planet:</strong> Susun gambar tata surya dengan drag & drop!
                    </div>
                  </li>
                </ul>
              </div>

              {/* Tips Umum */}
              <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-2xl p-4 sm:p-6 border-2 border-pink-200">
                <h3 className="text-lg sm:text-2xl font-bold text-pink-600 mb-2 sm:mb-3 flex items-center gap-2">
                  💡 Tips Bermain
                </h3>
                <ul className="space-y-2 text-gray-700 text-sm sm:text-base">
                  <li className="flex items-start gap-2">
                    <span className="text-base sm:text-lg flex-shrink-0">⭐</span>
                    <div>Kumpulkan bintang sebanyak-banyaknya dengan menyelesaikan permainan!</div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-base sm:text-lg flex-shrink-0">❤️</span>
                    <div>Perhatikan nyawa (heart) - jangan sampai habis!</div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-base sm:text-lg flex-shrink-0">🔊</span>
                    <div>Nyalakan volume untuk pengalaman bermain yang lebih seru!</div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-base sm:text-lg flex-shrink-0">📱</span>
                    <div>Bisa dimainkan di HP, tablet, atau komputer!</div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-6 sm:mt-8">
              <motion.button
                className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-lg sm:text-xl font-bold py-3 sm:py-4 rounded-full shadow-lg"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  AudioManager.playClickSound();
                  setShowGuide(false);
                }}
              >
                Siap Bermain! 🎮
              </motion.button>

              <motion.button
                className="flex-1 bg-gradient-to-r from-red-500 to-orange-500 text-white text-lg sm:text-xl font-bold py-3 sm:py-4 rounded-full shadow-lg"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleResetScore}
              >
                Reset Score 🔄
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ResetConfirmModal({ showResetConfirm, setShowResetConfirm, confirmResetScore }) {
  return (
    <AnimatePresence>
      {showResetConfirm && (
        <motion.div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowResetConfirm(false)}
        >
          <motion.div
            className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl max-w-md w-full"
            initial={{ scale: 0.8, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 50 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center mb-6">
              <div className="text-5xl sm:text-6xl mb-4">⚠️</div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
                Reset Semua Score?
              </h3>
              <p className="text-sm sm:text-base text-gray-600">
                Semua pencapaianmu akan hilang dan dimulai dari awal!
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <motion.button
                className="flex-1 bg-gray-200 text-gray-700 text-base sm:text-lg font-bold py-3 rounded-full"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  AudioManager.playClickSound();
                  setShowResetConfirm(false);
                }}
              >
                Batal
              </motion.button>

              <motion.button
                className="flex-1 bg-gradient-to-r from-red-500 to-orange-500 text-white text-base sm:text-lg font-bold py-3 rounded-full"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={confirmResetScore}
              >
                Ya, Reset!
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function CreditsModal({ showCredits, setShowCredits }) {
  return (
    <AnimatePresence>
      {showCredits && (
        <motion.div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            AudioManager.playClickSound();
            setShowCredits(false);
          }}
        >
          <motion.div
            className="bg-gradient-to-b from-green-50 to-yellow-50 rounded-3xl p-4 sm:p-8 shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.8, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 50 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="text-center mb-6 sm:mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-transparent bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text mb-2">
                📋 Tim Pengembang
              </h2>
            </div>

            {/* Tim Pengembang - 2 Anggota */}
            <div className="space-y-4 sm:space-y-6 mb-6 sm:mb-8">
              {/* Programmer - Muhammad Ichsan */}
              <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 bg-white rounded-2xl p-4 sm:p-6 shadow-lg">
                <motion.div
                  className="flex-shrink-0"
                  initial={{ scale: 0, x: -50 }}
                  animate={{ scale: 1, x: 0 }}
                  transition={{ delay: 0.2, type: "spring", bounce: 0.5 }}
                >
                  <div className="w-32 h-32 sm:w-40 sm:h-60 rounded-2xl overflow-hidden shadow-xl border-4 border-blue-200">
                    <img 
                      src="/assets/syarat_ketentuan/Muhammad Ichsan.png" 
                      alt="Muhammad Ichsan"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>

                <motion.div
                  className="flex-1 text-center sm:text-left"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="inline-block bg-blue-500 text-white text-xs sm:text-sm font-bold px-3 py-1 rounded-full mb-2">
                    💻 Programmer / Developer
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-1">
                    Muhammad Ichsan, S.Kom
                  </h3>
                  
                  <p className="text-lg sm:text-xl font-semibold text-gray-700 mb-1">
                    UIN Ar-Raniry Banda Aceh
                  </p>
                  
                  <div className="pt-2 sm:pt-3 border-t border-gray-200 mt-2">
                    <p className="text-sm sm:text-base font-semibold text-gray-700">Pranata Komputer Ahli Pertama</p>
                  </div>
                </motion.div>
              </div>

              
            </div>

            {/* Divider */}
            <div className="border-t-2 border-gray-300 my-6 sm:my-8"></div>

            {/* Hak Cipta & Logo Section */}
            <motion.div
              className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
                {/* Logo Tut Wuri Handayani */}
              <div className="flex justify-center mb-4 sm:mb-2">
                <motion.img 
                  src="/assets/syarat_ketentuan/Logo Tut Wuri Orisinall_001.png"
                  alt="Logo Tut Wuri Handayani"
                  className="h-24 sm:h-40 object-contain"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.8, type: "spring" }}
                />
              </div>
              <div className="text-center mb-4 sm:mb-6">
                <h4 className="text-base sm:text-base font-bold text-gray-800 mb-2">
                  Hak Cipta Milik Direktorat Pendidikan Anak Usia Dini, <br />
                  Direktorat Jenderal Pendidikan Anak Usia Dini, Pendidikan Dasar, dan Pendidikan Menengah
                  Kementerian Pendidikan Dasar dan Menengah
                  <br />
                  Tahun 2025
                </h4>
              </div>

              {/* Logo Partnership */}
              <div className="flex justify-center items-center gap-4 sm:gap-6 flex-wrap">
                <motion.img 
                  src="/assets/syarat_ketentuan/logo-bermutu.png"
                  alt="Pendidikan Untuk Semua"
                  className="h-12 sm:h-12 object-contain"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2 }}
                />
                <motion.img 
                  src="/assets/syarat_ketentuan/logo-ramah.png"
                  alt="Anggun Paud Ramah"
                  className="h-12 sm:h-12 object-contain"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.3 }}
                />
                <motion.img 
                  src="/assets/syarat_ketentuan/logo-paudpedia.png"
                  alt="Paudpedia"
                  className="h-12 sm:h-12 object-contain"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.5 }}
                />
              </div>
            </motion.div>

            {/* Close Button */}
            <motion.button
              className="mt-6 sm:mt-8 w-full bg-gradient-to-r from-green-500 to-blue-600 text-white text-lg sm:text-xl font-bold py-3 sm:py-4 rounded-full shadow-lg"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                AudioManager.playClickSound();
                setShowCredits(false);
              }}
            >
              Tutup
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
