export default function Card({ imgSrc, onClick, name }) {
  return (
    <button type="button" className="card" onClick={onClick}>
      <img src={imgSrc} alt={name} />
      <p>{name}</p>
    </button>
  );
}
