import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Trophy, RotateCcw, Play, Pause } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const SPEED = 150;

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [highScore, setHighScore] = useState(0);
  
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback((currentSnake: {x: number, y: number}[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, score, highScore, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (!gameOver && !isPaused) {
      gameLoopRef.current = setInterval(moveSnake, SPEED);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, gameOver, isPaused]);

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-black/80 backdrop-blur-md rounded-none border-4 border-magenta-500 shadow-[0_0_20px_#ff00ff,inset_0_0_20px_#ff00ff] glitch-container screen-tear">
      <div className="flex justify-between w-full items-center px-4 font-pixel">
        <div className="flex items-center gap-2">
          <Trophy className="text-magenta-500 w-5 h-5" />
          <span className="text-cyan-400 text-xs glitch-text-jarring">DATA_SCORE: {score}</span>
        </div>
        <div className="text-magenta-500 text-[10px] uppercase tracking-tighter">
          MAX_RECORD: {highScore}
        </div>
      </div>

      <div 
        className="relative bg-[#050505] border-4 border-cyan-500 overflow-hidden"
        style={{ 
          width: GRID_SIZE * 20, 
          height: GRID_SIZE * 20,
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        {/* Static Noise Overlay */}
        <div className="absolute inset-0 static-noise opacity-20 pointer-events-none z-30" />

        {/* Snake Rendering */}
        {snake.map((segment, i) => (
          <motion.div
            key={`${i}-${segment.x}-${segment.y}`}
            initial={false}
            animate={{ 
              x: segment.x * 20, 
              y: segment.y * 20,
            }}
            transition={{ type: 'just' }}
            className={`absolute w-[20px] h-[20px] ${
              i === 0 
                ? 'bg-cyan-400 shadow-[0_0_10px_#00ffff] z-10' 
                : 'bg-magenta-500/80 shadow-[0_0_5px_#ff00ff]'
            }`}
          />
        ))}

        {/* Food Rendering */}
        <motion.div
          animate={{ 
            opacity: [1, 0, 1],
            scale: [1, 1.5, 1]
          }}
          transition={{ repeat: Infinity, duration: 0.1 }}
          className="absolute w-[16px] h-[16px] m-[2px] bg-white shadow-[0_0_15px_#ffffff]"
          style={{ 
            left: food.x * 20, 
            top: food.y * 20 
          }}
        />

        {/* Overlays */}
        <AnimatePresence>
          {(gameOver || isPaused) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-40 font-pixel"
            >
              {gameOver ? (
                <>
                  <h2 className="text-magenta-500 text-2xl mb-4 glitch-text-jarring">SYSTEM_FAILURE</h2>
                  <p className="text-cyan-400 text-[10px] mb-8">RECOVERY_SCORE: {score}</p>
                  <button 
                    onClick={resetGame}
                    className="px-6 py-3 bg-cyan-500 text-black font-bold border-b-4 border-r-4 border-cyan-700 hover:bg-magenta-500 hover:text-white transition-all active:translate-y-1 active:border-0"
                  >
                    REBOOT_CORE
                  </button>
                </>
              ) : (
                <>
                  <h2 className="text-cyan-400 text-2xl mb-8">PROCESS_HALTED</h2>
                  <button 
                    onClick={() => setIsPaused(false)}
                    className="px-8 py-4 bg-magenta-500 text-white font-bold border-b-4 border-r-4 border-magenta-700 hover:bg-cyan-500 hover:text-black transition-all active:translate-y-1 active:border-0"
                  >
                    RESUME_EXECUTION
                  </button>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="text-cyan-400/60 text-[10px] font-mono-raw uppercase tracking-widest">
        INPUT: ARROWS // INTERRUPT: SPACE
      </div>
    </div>
  );
}
