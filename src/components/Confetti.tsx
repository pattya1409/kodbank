import { useEffect, useState } from 'react';

interface ConfettiPiece {
  id: number;
  x: number;
  color: string;
  size: number;
  duration: number;
  delay: number;
  shape: 'square' | 'circle' | 'rect';
}

const COLORS = [
  'hsl(43, 96%, 56%)',
  'hsl(199, 89%, 48%)',
  'hsl(43, 70%, 70%)',
  'hsl(142, 71%, 45%)',
  'hsl(199, 60%, 70%)',
  'hsl(35, 95%, 60%)',
];

const Confetti = ({ active }: { active: boolean }) => {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    if (!active) {
      setPieces([]);
      return;
    }

    const newPieces: ConfettiPiece[] = Array.from({ length: 60 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: Math.random() * 8 + 6,
      duration: Math.random() * 2 + 2,
      delay: Math.random() * 1,
      shape: ['square', 'circle', 'rect'][Math.floor(Math.random() * 3)] as 'square' | 'circle' | 'rect',
    }));
    setPieces(newPieces);

    const timer = setTimeout(() => setPieces([]), 4000);
    return () => clearTimeout(timer);
  }, [active]);

  if (!pieces.length) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className="confetti-piece"
          style={{
            left: `${piece.x}%`,
            top: '-20px',
            width: piece.shape === 'rect' ? piece.size * 2 : piece.size,
            height: piece.size,
            backgroundColor: piece.color,
            borderRadius: piece.shape === 'circle' ? '50%' : piece.shape === 'rect' ? '2px' : '2px',
            animationDuration: `${piece.duration}s`,
            animationDelay: `${piece.delay}s`,
            opacity: 1,
          }}
        />
      ))}
    </div>
  );
};

export default Confetti;
