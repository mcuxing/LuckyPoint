import React, { useEffect, useRef } from 'react';

interface WheelComponentProps {
  participants: string[];
  gameState: 'idle' | 'spinning' | 'stopping' | 'finished';
  onFinished: (winnerIndex: number) => void;
  onReset?: () => void;
}

const COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#F1948A'];

export const WheelComponent: React.FC<WheelComponentProps> = ({
  participants,
  gameState,
  onFinished,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const angleRef = useRef(0); // This is now the POINTER angle
  const speedRef = useRef(0);
  const reqIdRef = useRef<number>();
  const participantsRef = useRef(participants);
  const gameStateRef = useRef(gameState);

  // Keep refs in sync
  useEffect(() => {
    participantsRef.current = participants;
  }, [participants]);

  useEffect(() => {
    gameStateRef.current = gameState;
    if (gameState === 'idle') {
       speedRef.current = 0;
       angleRef.current = 0; // Reset pointer to top/start
    }
  }, [gameState]);

  const drawWheel = (pointerAngle: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle high DPI displays
    const dpr = window.devicePixelRatio || 1;
    const { width, height } = canvas.getBoundingClientRect();
    
    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
    }

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);

    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 2 - 20;

    ctx.clearRect(0, 0, width, height);

    const len = participantsRef.current.length;
    const sliceAngle = (2 * Math.PI) / (len || 1);

    // 1. Draw Static Wheel
    ctx.save();
    ctx.translate(centerX, centerY);
    // No rotation for the wheel itself
    
    if (len === 0) {
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, 2 * Math.PI);
      ctx.fillStyle = '#f3f4f6';
      ctx.fill();
      ctx.strokeStyle = '#d1d5db';
      ctx.lineWidth = 2;
      ctx.stroke();
      
      ctx.fillStyle = '#9ca3af';
      ctx.font = '16px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Add participants', 0, 0);
    } else {
      for (let i = 0; i < len; i++) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, radius, i * sliceAngle, (i + 1) * sliceAngle);
        ctx.closePath();
        ctx.fillStyle = COLORS[i % COLORS.length];
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Text
        ctx.save();
        ctx.rotate(i * sliceAngle + sliceAngle / 2);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 14px Arial';
        const text = participantsRef.current[i];
        const maxTextWidth = radius - 40;
        let displayText = text;
        if (ctx.measureText(text).width > maxTextWidth) {
           displayText = text.substring(0, 8) + '...';
        }
        ctx.fillText(displayText, radius - 10, 5);
        ctx.restore();
      }
    }
    ctx.restore();

    // 2. Draw Center Circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, 15, 0, 2 * Math.PI);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 2;
    ctx.stroke();

    // 3. Draw Spinning Pointer
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(pointerAngle); // Rotate the pointer

    // Draw needle
    // Use a more distinct pointer shape (red arrow)
    ctx.beginPath();
    ctx.moveTo(0, -12); // Base
    ctx.lineTo(radius - 10, 0); // Tip
    ctx.lineTo(0, 12); // Base
    ctx.closePath();
    ctx.fillStyle = '#FF4444'; // Red pointer
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Draw a center cap
    ctx.beginPath();
    ctx.arc(0, 0, 12, 0, 2 * Math.PI);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth = 3;
    ctx.stroke();
    
    ctx.beginPath();
    ctx.arc(0, 0, 6, 0, 2 * Math.PI);
    ctx.fillStyle = '#FF4444';
    ctx.fill();

    ctx.restore();
  };

  // Initial draw
  useEffect(() => {
     drawWheel(angleRef.current);
  }, [participants]);

  useEffect(() => {
    let stoppedFrameCount = 0;

    const animate = () => {
      const state = gameStateRef.current;

      if (state === 'spinning') {
        if (speedRef.current < 0.3) {
            speedRef.current += 0.01;
        }
      } else if (state === 'stopping') {
        if (speedRef.current > 0) {
            speedRef.current *= 0.98;
            if (speedRef.current < 0.002) {
                speedRef.current = 0;
            }
        }
      }

      if (speedRef.current > 0 || state === 'spinning') {
        angleRef.current += speedRef.current;
        drawWheel(angleRef.current);
        reqIdRef.current = requestAnimationFrame(animate);
      } else if (state === 'stopping' && speedRef.current === 0) {
        if (stoppedFrameCount === 0) {
            const currentAngle = angleRef.current;
            const twoPi = 2 * Math.PI;
            
            // Pointer is rotating CLOCKWISE.
            // Segments are arranged 0 to 2PI clockwise.
            // The pointer points to `currentAngle % 2PI`.
            
            const normalizedAngle = currentAngle % twoPi;
            
            const len = participantsRef.current.length;
            if (len > 0) {
                const sliceAngle = twoPi / len;
                // Which slice is the pointer in?
                // Slice i covers [i * sliceAngle, (i+1) * sliceAngle]
                const winnerIndex = Math.floor(normalizedAngle / sliceAngle);
                // Need to handle edge case where normalizedAngle is exactly 0 or 2PI
                const safeIndex = winnerIndex >= len ? 0 : winnerIndex;
                onFinished(safeIndex);
            }
            stoppedFrameCount++;
        }
        drawWheel(angleRef.current);
      } else {
        drawWheel(angleRef.current);
        reqIdRef.current = requestAnimationFrame(animate);
      }
    };

    reqIdRef.current = requestAnimationFrame(animate);

    return () => {
      if (reqIdRef.current) cancelAnimationFrame(reqIdRef.current);
    };
  }, [onFinished]);

  return (
    <div className="relative w-full h-full flex items-center justify-center p-2">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ maxWidth: '100%', maxHeight: '100%' }}
      />
    </div>
  );
};
