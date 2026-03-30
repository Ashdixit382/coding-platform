export default function ProblemNavigation({ problems, currentIndex, setCurrentIndex }) {
  return (
    <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
      {problems.map((p, i) => (
        <button
          key={i}
          style={{ backgroundColor: i === currentIndex ? "lightblue" : "white" }}
          onClick={() => setCurrentIndex(i)}
        >
          Problem {i + 1}
        </button>
      ))}
    </div>
  );
}