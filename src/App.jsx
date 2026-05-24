import React, { useState } from 'react';

// --- Helper Function to Determine Winner ---
const calculateWinner = (squares) => {
  const lines = [
    [0, 1, 2], 
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6], 
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: lines[i] };
    }
  }
  return null;
};

const Square = ({ value, onClick, isWinningSquare }) => {
  const textColor = value === 'X' ? 'text-blue-400' : 'text-green-400';
  const bgColors = isWinningSquare 
    ? 'bg-gray-700 border-2 border-yellow-500 shadow-lg scale-95' 
    : 'bg-gray-700 hover:bg-gray-600 active:scale-95';

  return (
    <button
      onClick={onClick}
      className={`h-24 w-24 text-4xl font-bold rounded-xl transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-gray-500 ${bgColors} ${textColor}`}
    >
      {value}
    </button>
  );
};

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const winInfo = calculateWinner(board);
  const winner = winInfo ? winInfo.winner : null;
  const winningLine = winInfo ? winInfo.line : [];
  
  const isDraw = !winner && board.every((square) => square !== null);

  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = xIsNext ? 'X' : 'O';
    setBoard(newBoard);
    setXIsNext(!xIsNext);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
  };

  let status;
  if (winner) {
    status = `Winner: ${winner}`;
  } else if (isDraw) {
    status = "Game Draw";
  } else {
    status = `Next Player: ${xIsNext ? 'X' : 'O'}`;
  }

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-4">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-xl flex flex-col items-center max-w-md w-full">
        <h1 className="text-3xl font-extrabold text-white mb-6 tracking-wide">
          Tic Tac Toe
        </h1>

        <div className={`text-xl font-semibold mb-6 px-4 py-2 rounded-lg transition-colors ${
          winner ? 'bg-yellow-500/20 text-yellow-400' :
          isDraw ? 'bg-gray-700 text-gray-300' :
          xIsNext ? 'bg-blue-500/10 text-blue-400' : 'bg-green-500/10 text-green-400'
        }`}>
          {status}
        </div>

        <div className="grid grid-cols-3 gap-3 mb-8">
          {board.map((square, index) => (
            <Square
              key={index}
              value={square}
              onClick={() => handleClick(index)}
              isWinningSquare={winningLine.includes(index)}
            />
          ))}
        </div>

        <button
          onClick={resetGame}
          className="w-full py-3 bg-red-500 hover:bg-red-600 active:scale-98 text-white font-bold rounded-xl shadow-md transition-all duration-150 tracking-wider"
        >
          Reset Game
        </button>
      </div>
    </div>
  );
}