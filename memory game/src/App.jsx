import React, { useEffect, useState, useRef } from "react";
import "./App.css";
import GameHeader from "./components/GameHeader.jsx";
import Card from "./components/Card.jsx";

const baseValues = ["🍎", "🍌", "🍇", "🍉", "🍓", "🍒", "🥝", "🍍"];

function shuffle(array) {
  const a = array.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function App() {
  const [cards, setCards] = useState([]);
  const [firstChoice, setFirstChoice] = useState(null);
  const [secondChoice, setSecondChoice] = useState(null);
  const [disabled, setDisabled] = useState(false);
  const [moves, setMoves] = useState(0);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const timerRef = useRef(null);

  const totalPairs = baseValues.length;

  const initializeGame = () => {
    const pairValues = shuffle([...baseValues, ...baseValues]);
    const prepared = pairValues.map((value, index) => ({
      id: index + "-" + value,
      value,
      isFlipped: false,
      isMatched: false,
    }));
    setCards(prepared);
    setFirstChoice(null);
    setSecondChoice(null);
    setDisabled(false);
    setMoves(0);
    setMatchedPairs(0);
    setTime(0);
    setRunning(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    initializeGame();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (running && !timerRef.current) {
      timerRef.current = setInterval(() => setTime((t) => t + 1), 1000);
    }
    if (!running && timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [running]);

  useEffect(() => {
    if (firstChoice && secondChoice) {
      setDisabled(true);
      if (firstChoice.value === secondChoice.value) {
        setCards((prev) =>
          prev.map((c) => {
            if (c.value === firstChoice.value && (c.id === firstChoice.id || c.id === secondChoice.id)) {
              return { ...c, isMatched: true };
            }
            return c;
          })
        );
        setMatchedPairs((m) => m + 1);
        resetTurn();
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) => {
              if (c.id === firstChoice.id || c.id === secondChoice.id) {
                return { ...c, isFlipped: false };
              }
              return c;
            })
          );
          resetTurn();
        }, 800);
      }
      setMoves((mv) => mv + 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondChoice]);

  useEffect(() => {
    if (matchedPairs === totalPairs && totalPairs > 0) {
      setRunning(false);
      const best = JSON.parse(localStorage.getItem("mg_best")) || null;
      const result = { moves, time };
      if (!best || result.moves < best.moves || (result.moves === best.moves && result.time < best.time)) {
        localStorage.setItem("mg_best", JSON.stringify(result));
      }
    }
  }, [matchedPairs, moves, time]);

  const resetTurn = () => {
    setFirstChoice(null);
    setSecondChoice(null);
    setDisabled(false);
  };

  const handleCardClick = (card) => {
    if (disabled) return;
    if (card.isFlipped || card.isMatched) return;
    if (!running) setRunning(true);

    setCards((prev) => prev.map((c) => (c.id === card.id ? { ...c, isFlipped: true } : c)));

    if (!firstChoice) {
      setFirstChoice(card);
    } else if (firstChoice && firstChoice.id !== card.id) {
      setSecondChoice(card);
    }
  };

  const handleNewGame = () => {
    initializeGame();
  };

  const best = JSON.parse(localStorage.getItem("mg_best"));

  return (
    <div className="container">
      <GameHeader moves={moves} time={time} best={best} onNewGame={handleNewGame} />
      <div className="game-board">
        {cards.map((card) => (
          <Card key={card.id} card={card} onClick={() => handleCardClick(card)} />
        ))}
      </div>
    </div>
  );
}

export default App;
