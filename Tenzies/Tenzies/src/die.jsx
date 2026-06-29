import { memo } from "react";

const Die = memo(function Die({ die, hold }) {
  const styles = {
    background: die.isHeld ? "#51B5F2" : "white",
    color: die.isHeld ? "white" : "black",
  };

  return (
    <button
      className="die-button"
      style={styles}
      onClick={() => hold(die.id)}
    >
      {die.value}
    </button>
  );
});

export default Die;