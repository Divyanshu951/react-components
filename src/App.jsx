import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [activeLevel, setActiveLevel] = useState(0);

  useEffect(
    function () {
      const id = setInterval(() => {
        if (activeLevel < 100) setActiveLevel((prev) => prev + 1);
      }, 100);

      return () => clearInterval(id);
    },
    [activeLevel],
  );

  return (
    <>
      <ProgressBar levels={activeLevel} />
    </>
  );
}

function ProgressBar({ levels }) {
  return (
    <>
      <div className="main-container">
        <div className="progress-fill" style={{ width: `${levels}%` }} />
      </div>
      <h1 className="stat-container">{levels}%</h1>
    </>
  );
}

export default App;
