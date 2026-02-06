import { useState } from "react";
import Portfolio from "./components/Portfolio";
import ValentineQuestion from "./components/ValentineQuestion";
import FinalScreen from "./components/FinalScreen";
import MemoryGame from "./components/MemoryGame";

function App() {
  const [stage, setStage] = useState("portfolio");

  return (
    <>
      {stage === "portfolio" && (
        <Portfolio onReveal={() => setStage("question")} />
      )}

      {stage === "question" && (
        <ValentineQuestion onYes={() => setStage("final")} />
      )}

      {stage === "final" && (
        <FinalScreen onPlay={() => setStage("game")} />
      )}

      {stage === "game" && (
        <MemoryGame onBack={() => setStage("portfolio")} />
      )}
    </>
  );
}

export default App;