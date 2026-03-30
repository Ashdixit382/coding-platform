import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      navigate("/dashboard");
    }
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Coding Test Platform</h1>

      <p>Please sign in or create an account</p>

      <button onClick={() => navigate("/login")}>Sign In</button>

      <button
        onClick={() => navigate("/signup")}
        style={{ marginLeft: "10px" }}
      >
        Sign Up
      </button>
    </div>
  );
}

export default Home;
