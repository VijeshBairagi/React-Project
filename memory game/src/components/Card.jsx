import React from "react";

function Card({ card, onClick }) {
  const flipped = card.isFlipped || card.isMatched;

  return (
    <div className={`card ${flipped ? "flipped" : ""}`} onClick={onClick} role="button" tabIndex={0}>
      <div className="card-inner">
        <div className="card-front">?</div>
        <div className="card-back">{card.value}</div>
      </div>
    </div>
  );
}

export default Card;