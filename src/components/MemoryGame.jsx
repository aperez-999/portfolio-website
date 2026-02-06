import { useState, useEffect, useRef } from "react";
import "./game.css";
import greenHeartImg from "../photos/green-love-heart.jpg";
import helloKittyImg from "../photos/hello-kitty.png";
import skylineCarImg from "../photos/skyline-car.jpg";
import usPic2Img from "../photos/us-pic-2.jpeg";
import chinchillaGIF from "../photos/chinchillaGIF.gif";
import gameMusic from "../audio/game-music.mp3";

// Card types
const CARD_TYPES = [
  { id: "heart", image: greenHeartImg, label: "Hearts" },
  { id: "kitty", image: helloKittyImg, label: "Hello Kitty" },
  { id: "skyline", image: skylineCarImg, label: "Adventure" },
  { id: "us", image: usPic2Img, label: "Us" },
];

const cards = [...CARD_TYPES, ...CARD_TYPES];

export default function MemoryGame({ onBack }) {
  const [shuffled] = useState(() =>
    [...cards].sort(() => Math.random() - 0.5)
  );
  const [selected, setSelected] = useState([]);
  const [matched, setMatched] = useState([]);
  const [showWin, setShowWin] = useState(false);

  /* 🎵 AUDIO SETUP */
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.45;
      audioRef.current.play().catch(() => {
        // autoplay may fail until user interaction — acceptable
      });
    }

    // Stop music when leaving the game
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };
  }, []);

  const handleClick = (index) => {
    if (
      selected.length === 2 ||
      selected.includes(index) ||
      matched.includes(index)
    )
      return;

    const newSelected = [...selected, index];
    setSelected(newSelected);

    if (newSelected.length === 2) {
      const [first, second] = newSelected;
      if (shuffled[first].id === shuffled[second].id) {
        const newMatched = [...matched, first, second];
        setMatched(newMatched);
        if (newMatched.length === shuffled.length) {
          setTimeout(() => setShowWin(true), 600);
        }
      }
      setTimeout(() => setSelected([]), 900);
    }
  };

  const isFlipped = (index) =>
    selected.includes(index) || matched.includes(index);

  return (
    <div className="game-container">
      {/* 🎵 BACKGROUND MUSIC */}
      <audio
        ref={audioRef}
        src={gameMusic}
        loop
        preload="auto"
      />

      <h1 className="game-title">Just one more little game 💚</h1>

      <div className="game-grid">
        {shuffled.map((card, i) => (
          <div
            key={i}
            className={`game-card ${isFlipped(i) ? "flipped" : ""} ${matched.includes(i) ? "matched" : ""}`}
            onClick={() => handleClick(i)}
          >
            <div className="game-card-inner">
              <div className="game-card-back">
                <span className="game-card-question">?</span>
              </div>
              <div className="game-card-front">
                <div className="game-card-image">
                  <img src={card.image} alt={card.label} />
                </div>
                <span className="game-card-label">{card.label}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showWin && (
        <div className="game-win-overlay">
          <div className="game-win-card">
            <button
              type="button"
              onClick={() => setShowWin(false)}
              className="game-win-close"
              aria-label="Close"
            >
              ×
            </button>

            <p className="game-message">You win 🥰</p>

            <p className="game-message">
              Looks like we're a perfect match —
              and somehow, you still found your way back to me.
            </p>

            <p className="game-message">
              Thank you for choosing me, for loving me,
              and for being the best match I could ever find.
            </p>

            <p className="game-message game-message-emphasis">
              I love you — today, tomorrow, and always 💚
            </p>

            <div className="game-win-gif">
              <img src={chinchillaGIF} alt="Celebration GIF" />
            </div>

            <a
              href="https://www.roblox.com/games/127723473756576/2-Player-Bakery-Tycoon"
              target="_blank"
              rel="noopener noreferrer"
              className="game-win-link"
            >
              Click here to play our Roblox game 🎮💚
            </a>

            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="game-win-back"
              >
                Back to start
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}