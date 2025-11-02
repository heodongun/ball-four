import React from 'react';
import GameArena from './components/GameArena';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="header">
        <h1 className="title">BOUNCING BALL DUEL</h1>
        <p className="subtitle">A Physics-Based 2D Fighting Game</p>
      </header>
      <GameArena />
    </div>
  );
}

export default App;
