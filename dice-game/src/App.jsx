import { useState } from "react";

const dice = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];


export default function App() {
  function rollDice() {
  const random = Math.floor(Math.random() * 6) + 1;
  console.log(random)
}

  return (
    <div className="dice-app">
      <h1 className="title">Dice Roller</h1>

      <div className="dice">
        <h2>⚀</h2>
        <p>{rollDice.random}</p>
      </div>

      <button onClick={rollDice} className="roll-button">Roll Dice</button>
    </div>
  );
}

