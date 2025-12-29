import React from "react";
import "./App.css";
import GameHeader from "./components/GameHeader.jsx";
import Card from "./components/Card.jsx";

const cardValues = [
  '🍎','🍎',
  '🍌','🍌',
  '🍇','🍇',
  '🍉','🍉',
  '🍓','🍓',
  '🍒','🍒',
  '🥝','🥝',
  '🍍','🍍'
];
;


function App() {
  return (
    <div className="container">
      <GameHeader score={3} moves={43} />
      <div className="game-board">
        {cardValues.map((value) => (
          <Card  card={value} />
        ))}
      </div>
    </div>
  );
}

export default App;
