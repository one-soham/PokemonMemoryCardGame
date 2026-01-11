import "../styles/ScoreDisplay.css";

export default function ScoreDisplay({ score, max }) {
  return (
    <div id="score-card">
      <h3>
        SCORE: <span>{score}</span>
      </h3>
      <h3>
        HIGH SCORE: <span>{max}</span>
      </h3>
    </div>
  );
}
