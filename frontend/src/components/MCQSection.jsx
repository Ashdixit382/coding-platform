export default function MCQSection({ mcqs, mcqAnswers, setMcqAnswers }) {

  const handleAnswer = (index, selected) => {
    const newAnswers = [...mcqAnswers];
    newAnswers[index] = selected;
    setMcqAnswers(newAnswers);
  };

  return (
    <div>
      <h2>MCQs</h2>
      {mcqs.map((q, i) => (
        <div key={i} style={{ marginBottom: "10px" }}>
          <p>{i + 1}. {q.question}</p>
          {q.options.map((opt, j) => (
            <label key={j}>
              <input
                type="radio"
                name={`q${i}`}
                checked={mcqAnswers[i] === j}
                onChange={() => handleAnswer(i, j)}
              />
              {opt}
            </label>
          ))}
        </div>
      ))}
    </div>
  );
}