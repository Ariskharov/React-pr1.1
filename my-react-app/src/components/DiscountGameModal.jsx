import { useState, useEffect, useRef } from 'react';
import './DiscountGameModal.css';
import { useAuth } from '../context/AuthContext';

export default function DiscountGameModal({ onClose }) {
  const { user } = useAuth();
  const [gameStatus, setGameStatus] = useState('idle'); // idle, playing, finished
  const [grid, setGrid] = useState(Array(100).fill({ broken: false, reward: 0 }));
  const [timer, setTimer] = useState(10);
  const [totalDiscount, setTotalDiscount] = useState(0);
  const [blocksBroken, setBlocksBroken] = useState(0);

  useEffect(() => {
    let interval = null;
    if (gameStatus === 'playing') {
      interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            setGameStatus('finished');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [gameStatus]);

  const startGame = () => {
    setGameStatus('playing');
    setGrid(Array(100).fill({ broken: false, reward: 0 }));
    setTimer(10);
    setTotalDiscount(0);
    setBlocksBroken(0);
  };
  // Removed manual endGame and timerRef usage as it is handled by effect now

  // When game finishes, save the discount
  useEffect(() => {
    if (gameStatus === 'finished' && user) {
      if (totalDiscount > 0) {
        localStorage.setItem(`discount_${user.email}`, totalDiscount);
      }
    }
  }, [gameStatus, totalDiscount, user]);

  const handleBlockClick = (index) => {
    if (gameStatus !== 'playing') return;
    if (grid[index].broken) return;

    // Logic: Break block
    // Chance to drop discount: 10% chance for +1% discount

    const isLucky = Math.random() < 0.10;
    const reward = (isLucky && totalDiscount < 15) ? 1 : 0;

    const newGrid = [...grid];
    newGrid[index] = { broken: true, reward: reward };
    setGrid(newGrid);

    setBlocksBroken(prev => prev + 1);
    if (reward > 0) {
      setTotalDiscount(prev => prev + reward);
    }
  };

  // Calculate color based on timer (10s -> 0s)
  // Green (Hue 120) -> Red (Hue 0)
  const getBlockColor = () => {
    // timer goes 10 -> 0. 
    // percentage: timer / 10
    // hue: 120 * (timer / 10)
    const hue = 120 * (timer / 10);
    return `hsl(${hue}, 70%, 50%)`;
  };

  const blockColor = getBlockColor();

  return (
    <div className="game-modal-backdrop" onClick={onClose}>
      <div className="game-modal-content" onClick={e => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>&times;</button>

        {gameStatus === 'idle' && (
          <div className="game-intro">
            <h3>GRID BREAKER</h3>
            <p className="mb-4">Разбей как можно больше блоков за 10 секунд!<br />Блоки покраснеют, когда время выйдет!</p>
            <button className="btn btn-primary btn-lg px-5 py-3 fw-bold" onClick={startGame}>
              НАЧАТЬ
            </button>
          </div>
        )}

        {gameStatus === 'playing' && (
          <div className="game-area">
            <div className="d-flex justify-content-center align-items-center mb-3 px-2">
              <div className="game-stat">
                <span className="text-muted small">Скидка</span>
                <div className="h3 mb-0 fw-bold text-success">+{totalDiscount}%</div>
              </div>
            </div>

            <div className="grid-container">
              {grid.map((block, index) => (
                <div
                  key={index}
                  className={`mini-block ${block.broken ? 'broken' : ''}`}
                  onClick={() => handleBlockClick(index)}
                  style={{
                    background: block.broken
                      ? 'rgba(0,0,0,0.1)'
                      : `linear-gradient(135deg, ${blockColor}, #222)`
                  }}
                >
                  {block.broken && block.reward > 0 && (
                    <span className="mini-reward">+{block.reward}%</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {gameStatus === 'finished' && (
          <div className="game-result">
            <h3>Время вышло!</h3>
            <div className="py-4">
              <div className="text-muted mb-2">Ты разбил {blocksBroken} блоков</div>
              <div className="display-4 fw-bold text-success mb-3">
                {totalDiscount > 0 ? `Твоя скидка: ${totalDiscount}%` : 'Скидка не выпала :('}
              </div>
              {totalDiscount > 0 && (
                <p className="text-success fw-bold">Скидка сохранена в корзину!</p>
              )}
            </div>
            <div className="d-flex gap-2 justify-content-center">
              <button className="btn btn-outline-primary" onClick={startGame}>Попробовать еще</button>
              <button className="btn btn-success" onClick={onClose}>В магазин</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
