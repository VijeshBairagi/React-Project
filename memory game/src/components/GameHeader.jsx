import React from "react";

function formatTime(sec) {
  const m = Math.floor(sec / 60)
    .toString()
    .padStart(2, "0");
  const s = (sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function GameHeader({ moves = 0, time = 0, best = null, onNewGame }) {
  return (
    <div className="game-header">
      <h2>🎮 Memory Card Game</h2>
      <div className="stats">
        <div className="stat-item">
          <strong>Moves</strong>
          <div>{moves}</div>
        </div>
        <div className="stat-item">
          <strong>Time</strong>
          <div>{formatTime(time)}</div>
        </div>
        <div className="stat-item">
          <strong>Best</strong>
          <div>{best ? `${best.moves} / ${formatTime(best.time)}` : "—"}</div>
        </div>
      </div>
      <button onClick={onNewGame}>🔃 New Game</button>
    </div>
  );
}

export default GameHeader;
