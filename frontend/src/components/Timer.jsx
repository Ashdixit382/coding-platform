import { useEffect, useRef } from "react";

export default function Timer({ timeLeft, setTimeLeft, submitTest }) {

  const timerRef = useRef(null);

  useEffect(() => {

    timerRef.current = setInterval(() => {

      setTimeLeft(prev => {

        if (prev <= 1) {

          clearInterval(timerRef.current);
          submitTest();
          return 0;

        }

        return prev - 1;

      });

    }, 1000);

    return () => clearInterval(timerRef.current);

  }, [setTimeLeft, submitTest]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <h2 style={{ color: "red" }}>
      Time Left: {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
    </h2>
  );
}