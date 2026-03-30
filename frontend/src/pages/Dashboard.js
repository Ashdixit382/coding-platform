import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [testId, setTestId] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:3001/api/test/active")
      .then((res) => {
        setTestId(res.data._id);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <h2>Student Dashboard</h2>

      <p>Welcome to Coding Test Platform</p>

      <button
        disabled={!testId}
        onClick={() => (window.location = `/test/${testId}`)}
      >
        Start Test
      </button>
    </div>
  );
}

export default Dashboard;
