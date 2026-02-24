import { useState } from "react";
import { skillList } from "./data";
import "./App.css";

function App() {

  const [index, setIndex] = useState(0);

  function nextSkill() {
    if (index === skillList.length - 1) {
      setIndex(0);
    } else {
      setIndex(index + 1);
    }
  }

  function prevSkill() {
    if (index === 0) {
      setIndex(skillList.length - 1);
    } else {
      setIndex(index - 1);
    }
  }

  return (
    <div className="container">
      <h1>10 Things that Require Zero Talent</h1>
      <h3>by Joshua Parungao</h3>

      <img
        src={skillList[index].url}
        alt={skillList[index].alt}
        className="image"
      />

      <h2>{skillList[index].thing}</h2>
      <p>{skillList[index].detail}</p>

      <div className="buttons">
        <button onClick={prevSkill}>BACK</button>
        <button onClick={nextSkill}>NEXT</button>
      </div>
    </div>
  );
}

export default App;