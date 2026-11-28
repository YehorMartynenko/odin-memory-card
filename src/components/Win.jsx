export default function Win({ handleReset }) {
  return (
    <div className="win-window">
      <div>
        <h1>You won!</h1>
        <p>You've selected all cards</p>
      </div>
      <button type="button" onClick={handleReset}>
        Play again!
      </button>
    </div>
  );
}
