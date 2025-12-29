import React from "react";

function GameHeader({ score, moves }) {


  
  return (
    <div className="game-header">
      <h2>🎮 Memory Card Game </h2>
      <div className="stats">
        <div className="stat-item">
          <span>Score :</span> <span>{score}</span>
        </div>
        <div>
          <span>Moves :</span> <span>{moves}</span>
        </div>
      </div>
      <button>🔃 New Game</button>
    </div>
  );
}

export default GameHeader;
