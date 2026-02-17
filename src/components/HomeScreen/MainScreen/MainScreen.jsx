import { useState } from "react";

export default function MainScreen() {

  const [score, setScore] = useState(0);
  const [num, setNum] = useState(null);
  const [dice, setDice] = useState(1);

  function roll() {
    if (!num) {
      alert("Pick a number first");
      return;
    }

    const d = Math.floor(Math.random() * 6) + 1;
    setDice(d);

    if (d === num) {
      setScore(score + d);
    } else {
      setScore(score - 1);
    }
  }

  return (
    <div className="text-center mt-10 font-sans">

      <h1 className="text-3xl font-bold mb-4">
        Score: {score}
      </h1>

      <p className="mb-2">Pick a number</p>

      <div className="space-x-2">
        <button className="border px-3 py-1" onClick={()=>setNum(1)}>1</button>
        <button className="border px-3 py-1" onClick={()=>setNum(2)}>2</button>
        <button className="border px-3 py-1" onClick={()=>setNum(3)}>3</button>
        <button className="border px-3 py-1" onClick={()=>setNum(4)}>4</button>
        <button className="border px-3 py-1" onClick={()=>setNum(5)}>5</button>
        <button className="border px-3 py-1" onClick={()=>setNum(6)}>6</button>
      </div>

      <h2 className="text-xl mt-4 animate-bounce">
        Dice: {dice}
      </h2>

      <button
        onClick={roll}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
      >
        Roll Dice
      </button>

      <br />

      <button
        onClick={()=>setScore(0)}
        className="mt-3 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
      >
        Reset
      </button>

    </div>
  );
}
