import { useState, useMemo, useCallback } from "react";
import { nanoid } from "nanoid";
import Die from "./die.jsx";

function generateDices() {
  return new Array(10).fill(0).map(() => ({
    value: Math.ceil(Math.random() * 6),
    isHeld: false,
    id: nanoid(),
  }));
}

export default function Section() {
  const [dices, setDices] = useState(generateDices());

  const rollDice = useCallback(() => {
    setDices((prev) =>
      prev.map((die) =>
        die.isHeld ? die : { ...die, value: Math.ceil(Math.random() * 6) },
      ),
    );
  }, []);

  const hold = useCallback((id) => {
    setDices((prev) =>
      prev.map((die) =>
        die.id === id ? { ...die, isHeld: !die.isHeld } : die,
      ),
    );
  }, []);

  const resetGame = useCallback(() => {
    setDices(generateDices());
  }, []);

  const isWon = useMemo(() => {
    const allHeld = dices.every((die) => die.isHeld);
    const firstValue = dices[0]?.value;
    const allSameValue = dices.every((die) => die.value === firstValue);
    return allHeld && allSameValue;
  }, [dices]);

  function handleClick() {
    if (isWon) resetGame();
    else rollDice();
  }
  const diceElements = dices.map((die) => (
    <Die key={die.id} die={die} hold={hold} />
  ));

  return (
    <main>
      <div className="die-container">{diceElements}</div>
      <button className="roll-button" onClick={handleClick}>
        {isWon ? "New Game" : "Roll"}
      </button>
      {isWon && <h1>You Won 🎉</h1>}
    </main>
  );
}
