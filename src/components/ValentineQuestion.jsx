import { useState, useEffect, useRef } from "react";
import "./valentine.css";
import helloKittyImg from "../photos/hello-kitty.png";
import usPic2Img from "../photos/us-pic-2.jpeg";
import backgroundMusic from "../audio/music.mp3";

const noTexts = [
  "No",
  "Are you sure? 🥺",
  "Babe think about it…",
  "Bruh eres tremenda!",
  "I'm getting nervous :<",
  "Please???",
  "Don't do this to me 😭",
  "Okay this is awkward lol",
  "WTF You're still saying no??",
];

const CARD_PAGES = [
  {
    content: (
      <p className="valentine-message-p">
        Hey baby, every year when this moment comes around,  
        I find myself thinking about all the little ways you've changed my life.
      </p>
    ),
  },
  {
    content: (
      <p className="valentine-message-p">
        From strangers, to conversations that lingered a little longer than expected,  
        to moments of silence, to finding our way back to each other again.
      </p>
    ),
  },
  {
    content: (
      <p className="valentine-message-p">
        Somewhere along the way, distance stopped mattering,  
        time stopped rushing, and love stopped being a question.
      </p>
    ),
  },
  {
    content: (
      <>
        <p className="valentine-message-p">
          Even miles apart, even through every version of us,  
          it has always been you — the one I choose, the one I come back to.
        </p>
        <p className="valentine-message-p valentine-message-question">
          So now, with my whole heart, I want to ask you…  
          Emily, will you be my Valentine? 💌
        </p>
      </>
    ),
    isLast: true,
  },
];

export default function ValentineQuestion({ onYes }) {
  const [currentPage, setCurrentPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const audioRef = useRef(null);

  /* 🎵 AUTO-PLAY MUSIC ON LOAD */
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.45;
      audioRef.current.play().catch(() => {});
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const heart = document.createElement("div");
      heart.className = "heart";
      heart.innerText = "💚";
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.animationDuration = 4 + Math.random() * 3 + "s";
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 7000);
    }, 600);

    return () => clearInterval(interval);
  }, []);

  const handleNext = () => {
    if (currentPage < CARD_PAGES.length - 1) {
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage(currentPage + 1);
        setIsFlipping(false);
      }, 300);
    }
  };

  const handlePrev = () => {
    if (currentPage > 0) {
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage(currentPage - 1);
        setIsFlipping(false);
      }, 300);
    }
  };

  const handleYes = () => onYes();
  const handleNo = () => setNoCount(noCount + 1);
  const isLastPage = currentPage === CARD_PAGES.length - 1;

  return (
    <div className="valentine-container">

      {/* 🎵 BACKGROUND MUSIC */}
      <audio ref={audioRef} src={backgroundMusic} loop preload="auto" />

      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>

      <div className="valentine-deco valentine-deco-left valentine-deco-large">
        <img src={helloKittyImg} alt="" className="valentine-deco-img" />
      </div>

      <div className="valentine-deco valentine-deco-right valentine-deco-large">
        <img src={usPic2Img} alt="Us" className="valentine-deco-img" />
      </div>

      <div className="valentine-card-wrapper">
        <div className={`valentine-card-flip ${isFlipping ? "flipping" : ""}`}>
          <div className="card fade-in">
            <div className="valentine-message">
              {CARD_PAGES[currentPage].content}
            </div>

            <div className="valentine-card-nav">
              {currentPage > 0 && (
                <button onClick={handlePrev} className="valentine-nav-btn">←</button>
              )}
              {!isLastPage && (
                <button onClick={handleNext} className="valentine-nav-btn">→</button>
              )}
            </div>

            {isLastPage && (
              <>
                <p className="subtitle">You better say YES!!! Or no, up to you :)</p>
                <div className="buttons">
                  <button
                    onClick={handleYes}
                    className="yes-btn"
                    style={{ transform: `scale(${1 + noCount * 0.08})` }}
                  >
                    YES 💚
                  </button>
                  <button onClick={handleNo} className="no-btn">
                    {noTexts[Math.min(noCount, noTexts.length - 1)]}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}