export default function ScoreBoard({ currentScore, bestScore }) {
  return (
    <div className="scoreBoard">
      <p>Current score: {currentScore}</p>
      <p>Best score: {bestScore}</p>
    </div>
  );
}
