import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Hook untuk menambahkan visual feedback saat drag di mobile
 * Menampilkan clone element yang mengikuti posisi jari
 */
export function useDragClone() {
  const [dragClone, setDragClone] = useState(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleTouchMove = (e) => {
      if (dragClone) {
        const touch = e.touches[0];
        setPosition({
          x: touch.clientX,
          y: touch.clientY
        });
      }
    };

    document.addEventListener('touchmove', handleTouchMove, { passive: false });
    return () => document.removeEventListener('touchmove', handleTouchMove);
  }, [dragClone]);

  const startDrag = (content, initialX, initialY) => {
    setDragClone(content);
    setPosition({ x: initialX, y: initialY });
  };

  const endDrag = () => {
    setDragClone(null);
  };

  return { dragClone, position, startDrag, endDrag };
}

/**
 * Komponen DragClone untuk menampilkan visual feedback
 */
export function DragClone({ content, position, scale = 1.2, opacity = 0.8 }) {
  return (
    <AnimatePresence>
      {content && (
        <motion.div
          className="fixed pointer-events-none z-[99999]"
          style={{
            left: position.x,
            top: position.y,
            transform: 'translate(-50%, -50%)',
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale, opacity }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="transform scale-110 drop-shadow-2xl">
            {content}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default { useDragClone, DragClone };
