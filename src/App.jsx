import { useState } from "react";
import "./App.css";

const ladders = {
  4: 14,
  9: 31,
  20: 38,
  28: 84,
  40: 59,
  63: 81,
  71: 91,
};

const snakes = {
  17: 7,
  54: 34,
  62: 19,
  64: 60,
  87: 24,
  93: 73,
  95: 75,
  99: 78,
};

export default function App() {
  const [p1, setP1] = useState(0);
  const [p2, setP2] = useState(0);
  const [turn, setTurn] = useState("P1");
  const [dice, setDice] = useState("-");
  const [winner, setWinner] = useState("");

  const movePlayer = (position, roll) => {
    let next = position + roll;

    if (next > 100) return position;

    if (ladders[next]) next = ladders[next];
    if (snakes[next]) next = snakes[next];

    return next;
  };

  const rollDice = () => {
    if (winner) return;

    const roll = Math.floor(Math.random() * 6) + 1;
    setDice(roll);

    if (turn === "P1") {
      const pos = movePlayer(p1, roll);
      setP1(pos);

      if (pos === 100) {
        setWinner("P1 Wins!");
        return;
      }

      setTurn("P2");
    } else {
      const pos = movePlayer(p2, roll);
      setP2(pos);

      if (pos === 100) {
        setWinner("P2 Wins!");
        return;
      }

      setTurn("P1");
    }
  };

  const reset = () => {
    setP1(0);
    setP2(0);
    setTurn("P1");
    setWinner("");
    setDice("-");
  };

  return (
    <div className="container">

      <h1>Snake & Ladders</h1>

      <p>
        Exact 100 is required to win. Land on a ladder to climb up, a snake to
        slide down.
      </p>

      <div className="status">
        <h2>Turn : {turn}</h2>
        <h3>Dice : {dice}</h3>
      </div>

      <div className="players">
        <div className="player">
          <h2>P1</h2>
          <p>Position : {p1}</p>
        </div>

        <div className="player">
          <h2>P2</h2>
          <p>Position : {p2}</p>
        </div>
      </div>

      {winner && <h2 className="winner">{winner}</h2>}

      <div className="buttons">
        <button onClick={rollDice}>
          Roll Dice
        </button>

        <button onClick={reset}>
          Reset
        </button>
      </div>

    </div>
  );
}