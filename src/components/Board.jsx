import React, { useState } from "react";
import Square from "./Square";
const Board = () => {
  const [state, setState] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);

  const checkWinner = () => {
    const winnerLogic = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (let logic of winnerLogic) {
      const [a, b, c] = logic;
      if (
        state[a] !== null &&
        (state[a] === state[b] && state[c]) == state[a]
      ) {
        // return true;
        return state[a];
      }
    }
    return false;
  };

  const isWinner = checkWinner();
  console.log(isWinner);
  const handleClick = (index) => {
    if (state[index] !== null) {
      return;
    }
    const copyState = [...state];
    copyState[index] = isXTurn
      ? // <i className="fa-solid fa-xmark"></i>
        "X"
      : // <i className="fa-regular fa-circle"></i>
        "O";
    setState(copyState);
    setIsXTurn(!isXTurn);
  };
  const reset = () => {
    setState(Array(9).fill(null));
  };
  return (
    <div className="board-container">
      {isWinner ? (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            gap: "24px",
            padding: "24px",
          }}
        >
          <h1>
            {isWinner} <span style={{ color: "green" }}>won</span> the game
          </h1>
          <h1>
            {isWinner === "X" ? "O" : "X"}{" "}
            <span style={{ color: "red" }}>lose</span> the game
          </h1>
          <button
            style={{
              height: "2rem",
              width: "6rem",
              borderRadius: "10px",
              border: "1px solid black",
              cursor: "pointer",
            }}
            onClick={() => reset()}
          >
            Play Again
          </button>
        </div>
      ) : (
        <>
          <div className="board-row">
            <Square
              className="square-0"
              onClick={() => handleClick(0)}
              value={state[0]}
            />
            <Square
              className="square-1"
              onClick={() => handleClick(1)}
              value={state[1]}
            />
            <Square
              className="square-2"
              onClick={() => handleClick(2)}
              value={state[2]}
            />
          </div>
          <div className="board-row">
            <Square
              className="square-3"
              onClick={() => handleClick(3)}
              value={state[3]}
            />
            <Square
              className="square-4"
              onClick={() => handleClick(4)}
              value={state[4]}
            />
            <Square
              className="square-5"
              onClick={() => handleClick(5)}
              value={state[5]}
            />
          </div>
          <div className="board-row">
            <Square
              className="square-6"
              onClick={() => handleClick(6)}
              value={state[6]}
            />
            <Square
              className="square-7"
              onClick={() => handleClick(7)}
              value={state[7]}
            />
            <Square
              className="square-8"
              onClick={() => handleClick(8)}
              value={state[8]}
            />
          </div>
        </>
      )}
    </div>
  );
};
export default Board;
