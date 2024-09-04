import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <div className="sidebar">
          <p>Date: 02-03-2004</p>
          <p>Day: Tuesday</p>
          <p>Time: 16:39</p>
          <div className="menu">
            <button>Product Backlog</button>
            <button>Sprint Board</button>
            <button>Team Board</button>
            <button>History Log</button>
          </div>
        </div>
        <div className="main-content">
          <div className="product-backlog">
            <h2>Product Backlog:</h2>
            <button>Create Task</button>
            <button>Sort: Priority</button>
          </div>
        </div>
      </header>
    </div>
  );
}

export default App;
