import './index.css';
import Header from './components/header';
import React from 'react';
import pirate from './assets/pirate1-bg.png'
import Confetti from './components/sideConfetti';

export default function App() {

  const [gamestart, setGamestart] = React.useState(false);
  const [secondsLeft, setSecondsLeft] = React.useState(90);
  const areaRef = React.useRef(null);
  const [position, setPosition] = React.useState({ top: 0, left: 0 });
  const [caught, setCaught] = React.useState(false);


  React.useEffect(() => {
    if (!gamestart || secondsLeft <= 0) return

    const timer = setInterval(() => {
      setSecondsLeft(prev => prev - 1);
    }, 1000)

    return () => clearInterval(timer);
  }, [secondsLeft, gamestart]);

  React.useEffect(() => {
    const movebutton = () => {
      const gameArea = areaRef.current;
      if (!gameArea) return;

      const areaWidth = gameArea.offsetWidth;
      const areaHeight = gameArea.offsetHeight;

      const buttonSize = 100;
      const maxLeft = areaWidth - buttonSize;
      const maxTop = areaHeight - buttonSize;

      const newLeft = Math.floor(Math.random() * maxLeft);
      const newTop = Math.floor(Math.random() * maxTop);
      
      setPosition({ top: newTop, left: newLeft });
    }

    const culpritInterval = setInterval(movebutton, 600)
    return () => clearInterval(culpritInterval);
  }, [])



  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const secsRemaining = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(secsRemaining).padStart(2, '0')}`;
  };


  function startGame() {
    if (secondsLeft >= 0) {
      setCaught(false)
      setGamestart(true)
      setSecondsLeft(90)
    };
  }

  function handleClick() {
    setCaught(true);
    setGamestart(false)
  }

  const gameWon = caught && secondsLeft > 0;
  const gameLost = !caught && secondsLeft === 0;

  const leftTime = 90 - secondsLeft


  return (
    <main className="game-screen flex flex-col items-center mb-6">
      <Header />


      <div className="game-timer absolute top-10 right-10 flex flex-col justify-center items-center 
      p-3 rounded-lg min-w-[200px] max-sm:flex-row max-sm:gap-2 max-sm:top-48">
        <p className="timer-heading text-3xl font-light text-(--sub-color) max-sm:text-xl">Time Remaining:</p>
        <span className="timer-label text-2xl font-(family-name:--sub-font) font-normal
        text-(--sub-color) text-center tracking-wider max-sm:text-lg max-sm:mt-1">
            {secondsLeft > 0 ? formatTime(secondsLeft) : "00:00"}
        </span>
      </div>

      <section 
      ref={areaRef}
      className="game-area relative flex justify-center items-center h-[60vh] w-[90vw] rounded-2xl
      bg-(--area-color) max-sm:h-[64vh]">
        {!gamestart && <button 
        onClick={startGame}
        className="start bg-(--button-bg-color) text-5xl font-bold font-(family-name:--button-font)
        p-5 rounded-xl shadow-[0_8px_0_#00000025] max-sm:text-2xl">Start Game</button>}

        {gamestart && secondsLeft > 0 &&
         <button
          onClick={handleClick}
          className='culprit'
          style={{
            top: position.top,
            left: position.left,
          }}
        >
        <img src={pirate} alt="" />
        </button>}

        {gameWon && <Confetti />}

        {gameWon && 
          <>
            <div className="overlay absolute z-10 top-0 right-0 h-full w-full rounded-2xl 
            bg-gray-400/30"></div>
            <div className="game-status absolute w-1/3 h-1/2 px-4 py-3 z-20 bg-orange-600 text-2xl 
            font-bold rounded-xl max-sm:w-4/5">
              <p className="won-head text-center text-7xl mt-5 font-(family-name:--status-heading)
              max-sm:text-5xl">You Won!</p>
              <p className="won-sub text-center text-2xl mt-5 font-(family-name:--status-subheading)
              text-yellow-400 max-sm:text-lg">Your time was {`${formatTime(leftTime)}`}</p>
              <p className="won-msg text-center text-lg mt-3 font-(family-name:--status-subheading) 
              font-normal max-sm:text-lg">The Pirate is Challenging you Again!</p>
            </div>
          </> 
        }

        {gameLost && 
          <>
            <div className="overlay absolute z-10 top-0 right-0 h-full w-full rounded-2xl 
            bg-gray-400/30"></div>
            <div className="game-status absolute w-1/3 h-1/2 px-4 py-3 z-20 bg-orange-600 text-2xl 
            font-bold rounded-xl max-sm:w-4/5">
              <p className="lose-head text-center text-7xl mt-5 font-(family-name:--status-heading) max-sm:text-5xl">Booooo!</p>
              <p className="lose-sub text-center text-2xl mt-5 font-(family-name:--status-subheading)
              text-yellow-400 max-sm:text-lg">The Pirate Escaped! but...</p>
              <p className="lose-msg text-center text-lg mt-3 font-(family-name:--status-subheading) 
              font-normal max-sm:text-lg">He is Challenging you Again!</p>
            </div>
          </> 
        }
      </section>

      {gameWon || gameLost ? 
      <button 
        onClick={startGame}
        className="game-again bg-(--button-bg-color) text-3xl font-bold font-(family-name:--button-font)
        px-10 py-4 rounded-full shadow-[0_4px_0_#00000025] mt-8">Play Again</button>
        :
        null
      }
    </main>
  )
}