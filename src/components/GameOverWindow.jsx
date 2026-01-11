import "../styles/GameOverWindow.css";

export default function GameOverWindow({ score, replayGame }) {
  return (
    <div id="game-over">
      <p>{score >= 10 ? "You Won!" : "You Lost!"}</p>
      <p className="final-score">Your Score: {score}</p>
      <button onClick={replayGame} className="replay-btn">
        Replay!
      </button>
    </div>
  );
}
