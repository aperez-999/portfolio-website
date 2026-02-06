import { useEffect, useRef } from "react";
import "./final.css";
import usPic1 from "../photos/us-pic-1.jpeg";
import usPic4 from "../photos/us-pic-4.jpeg";
import usPic3 from "../photos/us-pic-3.jpeg";
import backgroundMusic from "../audio/music.mp3";

export default function FinalScreen({ onPlay }) {
  const usPhotos = [usPic1, usPic4, usPic3];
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

  return (
    <div className="final-container">

      {/* 🎵 BACKGROUND MUSIC */}
      <audio ref={audioRef} src={backgroundMusic} loop preload="auto" />

      <div className="final-bg-heart heart-1">💚</div>
      <div className="final-bg-heart heart-2">💚</div>
      <div className="final-bg-heart heart-3">💚</div>

      <div className="final-card">
        <h1 className="final-title fade-delay-1">
          That’s what I thought 😌💚
        </h1>

        <p className="final-subtitle fade-delay-2">
          Happy Valentine’s Day, my love.
        </p>

        <div className="photo-grid fade-delay-3">
          {usPhotos.map((src, i) => (
            <div key={i} className="photo-placeholder photo-large">
              <img src={src} alt="Us" />
            </div>
          ))}
        </div>

        <p className="final-message">
          Thank you for being my best friend, the person I laugh with,
          the person I lean on, and the place I feel safest.
        </p>

        <p className="final-message">
          With you, I’ve learned what it means to be understood,
          to be supported, and to be loved in the quiet moments —
          not just the big ones.
        </p>

        <p className="final-message">
          You make ordinary days feel lighter, hard days feel manageable,
          and every version of life feel better just by being in it.
        </p>

        <p className="final-message">
          I’m endlessly grateful for you — for your heart, your patience,
          your love, and the way you choose me every day.
        </p>

        <p className="final-message final-message-emphasis">
          Today, tomorrow, and always — it’s you. 💚
        </p>

        <button onClick={onPlay} className="play-btn fade-delay-5">
          One more thing 💭
        </button>
      </div>
    </div>
  );
}