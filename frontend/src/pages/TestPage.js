import { useState, useEffect } from "react";
import axios from "axios";
import Timer from "../components/Timer";
import CodingProblem from "../components/CodingProblem";
import MCQSection from "../components/MCQSection";
import ProblemNavigation from "../components/ProblemNavigation";
import { useNavigate, useParams } from "react-router-dom";

export default function TestPage() {

  const { testId } = useParams();
  const studentId = localStorage.getItem("studentId");

  const navigate = useNavigate();

  const [test, setTest] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [language, setLanguage] = useState("cpp");
  const [codes, setCodes] = useState([]);
  const [inputs, setInputs] = useState([]);
  const [outputs, setOutputs] = useState([]);
  const [results, setResults] = useState([]);

  const [mcqs, setMcqs] = useState([]);
  const [mcqAnswers, setMcqAnswers] = useState([]);

  const [timeLeft, setTimeLeft] = useState(0);
  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const codeStorageKey = `code_${testId}_${studentId}`;

  // LOAD TEST
  const loadTest = () => {

    axios.get(`http://localhost:3001/api/test/${testId}`)
      .then(res => {

        setTest(res.data);

        const durationSeconds = res.data.duration * 60;

        const timerKey = `test_${testId}_${studentId}_start`;

        let startTime = localStorage.getItem(timerKey);

        if (!startTime) {
          startTime = Date.now();
          localStorage.setItem(timerKey, startTime);
        }

        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        const remaining = durationSeconds - elapsed;

        setTimeLeft(remaining > 0 ? remaining : 0);

        // RESTORE CODE
        const savedCodes = localStorage.getItem(codeStorageKey);

        if (savedCodes) {
          setCodes(JSON.parse(savedCodes));
        } else {
          setCodes(res.data.codingQuestions.map(() => ""));
        }

        setInputs(res.data.codingQuestions.map(() => ""));
        setOutputs(res.data.codingQuestions.map(() => ""));
        setResults(res.data.codingQuestions.map(() => []));

        setMcqs(res.data.mcqQuestions);
        setMcqAnswers(res.data.mcqQuestions.map(() => null));

      })
      .catch(err => console.log(err));

  };

  // CHECK IF ALREADY ATTEMPTED
  useEffect(() => {

    axios
      .get(`http://localhost:3001/api/test/check-attempt/${testId}/${studentId}`)
      .then(res => {

        if (res.data.attempted) {

          alert("You have already attempted this test");
          navigate("/");

        } else {

          loadTest();

        }

      })
      .catch(err => console.log(err));

  }, []);

  // AUTO SAVE CODE
  useEffect(() => {

    if (codes.length > 0) {
      localStorage.setItem(codeStorageKey, JSON.stringify(codes));
    }

  }, [codes]);

  // TAB SWITCH DETECTION
  useEffect(() => {

    const handleVisibility = () => {

      if (document.hidden) {

        setTabSwitchCount(prev => prev + 1);

      }

    };

    document.addEventListener("visibilitychange", handleVisibility);

    return () =>
      document.removeEventListener("visibilitychange", handleVisibility);

  }, []);

  // AUTO SUBMIT WHEN TAB SWITCH >= 3
  useEffect(() => {

    if (tabSwitchCount > 0) {

      alert(`Tab switch detected (${tabSwitchCount}/3)`);

    }

    if (tabSwitchCount >= 3) {

      alert("Too many tab switches. Test will be submitted.");

      submitTest();

    }

  }, [tabSwitchCount]);

  // REFRESH WARNING
  useEffect(() => {

    const handleBeforeUnload = e => {
      e.preventDefault();
      e.returnValue = "";
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () =>
      window.removeEventListener("beforeunload", handleBeforeUnload);

  }, []);

  // RUN CODE
  const runCode = async (index) => {

    try {

      setLoading(true);

      const res = await axios.post("http://localhost:3001/api/code/run", {
        code: codes[index],
        input: inputs[index],
        language
      });

      const newOutputs = [...outputs];
      newOutputs[index] = res.data.output;

      setOutputs(newOutputs);

    } catch (err) {

      console.log(err);

    }

    setLoading(false);

  };

  // SUBMIT CODE
  const submitCode = async (index) => {

    try {

      setLoading(true);

      const res = await axios.post(
        `http://localhost:3001/api/code/submit/${test.codingQuestions[index]._id}`,
        { code: codes[index], language }
      );

      const newResults = [...results];
      newResults[index] = res.data;

      setResults(newResults);

    } catch (err) {

      console.log(err);

    }

    setLoading(false);

  };

  // SUBMIT TEST
  const submitTest = async () => {

    try {

      const codingResults = results.map((r, i) => ({
        problemId: test.codingQuestions[i]._id,
        passedTestCases: r.filter(x => x.passed).length,
        totalTestCases: r.length
      }));

      const mcqData = mcqs.map((q, i) => ({
        questionId: q._id,
        selected: mcqAnswers[i]
      }));

      await axios.post(
        "http://localhost:3001/api/test/submit",
        {
          studentId,
          testId: test._id,
          codingResults,
          mcqAnswers: mcqData
        }
      );

      // CLEAR STORAGE
      localStorage.removeItem(`test_${testId}_${studentId}_start`);
      localStorage.removeItem(codeStorageKey);

      alert("Test submitted successfully!");

      navigate("/");

    } catch (err) {

      console.log(err);

    }

  };

  if (!test) return <h2>Loading Test...</h2>;

  const currentProblem = test.codingQuestions[currentIndex];

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", padding: "20px" }}>

      <Timer timeLeft={timeLeft} setTimeLeft={setTimeLeft} submitTest={submitTest} />

      <h4>Tab Switches: {tabSwitchCount}/3</h4>

      <ProblemNavigation
        problems={test.codingQuestions}
        currentIndex={currentIndex}
        setCurrentIndex={setCurrentIndex}
      />

      <div style={{ display: "flex", flex: 1 }}>

        <div style={{ width: "60%", paddingRight: "20px", overflowY: "auto" }}>
          <CodingProblem
            problem={currentProblem}
            code={codes[currentIndex]}
            setCode={value => {
              const newCodes = [...codes];
              newCodes[currentIndex] = value;
              setCodes(newCodes);
            }}
            language={language}
            setLanguage={setLanguage}
            input={inputs[currentIndex]}
            setInput={value => {
              const newInputs = [...inputs];
              newInputs[currentIndex] = value;
              setInputs(newInputs);
            }}
            output={outputs[currentIndex]}
            runCode={() => runCode(currentIndex)}
            submitCode={() => submitCode(currentIndex)}
            loading={loading}
            results={results[currentIndex]}
          />
        </div>

        <div style={{ width: "40%", overflowY: "auto" }}>

          <MCQSection
            mcqs={mcqs}
            mcqAnswers={mcqAnswers}
            setMcqAnswers={setMcqAnswers}
          />

          <button onClick={submitTest} style={{ marginTop: "20px" }}>
            Submit Test
          </button>

        </div>

      </div>

    </div>
  );
}