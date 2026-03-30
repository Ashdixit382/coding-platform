import Editor from "@monaco-editor/react";

export default function CodingProblem({ problem, code, setCode, language, setLanguage, input, setInput, output, runCode, submitCode, loading, results }) {

  return (
    <div>
      <h2>{problem.title}</h2>
      <p>{problem.description}</p>

      <pre>
Input: {problem.exampleInput}
<br/>
Output: {problem.exampleOutput}
      </pre>

      <h3>Select Language</h3>
      <select value={language} onChange={e => setLanguage(e.target.value)}>
        <option value="cpp">C++</option>
        <option value="python">Python</option>
        <option value="java">Java</option>
        <option value="javascript">JavaScript</option>
      </select>

      <Editor
        height="300px"
        language={language}
        value={code}
        onChange={value => setCode(value || "")}
      />

      <h3>Custom Input</h3>
      <textarea rows="3" style={{ width: "100%" }} value={input} onChange={e => setInput(e.target.value)} />

      <button onClick={runCode} disabled={loading}>Run Code</button>
      <button onClick={submitCode} disabled={loading} style={{ marginLeft: "10px" }}>Submit</button>

      <h3>Output</h3>
      <pre>{output}</pre>

      <h3>Submission Results</h3>
      {results.length === 0 ? <p>No submissions yet</p> :
        results.map((r, i) => (
          <div key={i} style={{ border: "1px solid #ccc", padding: "10px", marginTop: "10px" }}>
            <p><b>Input:</b> {r.input}</p>
            <p><b>Expected:</b> {r.expected}</p>
            <p><b>Your Output:</b> {r.output}</p>
            <p>{r.passed ? "✅ Passed" : "❌ Failed"}</p>
          </div>
        ))
      }
    </div>
  );
}