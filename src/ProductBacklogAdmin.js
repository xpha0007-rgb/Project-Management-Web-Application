import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ProductBacklogAdmin.css';

function ProductBacklogAdmin() {
  const navigate = useNavigate();

  const [dateTime, setDateTime] = useState({
    date: '',
    day: '',
    time: '',
  });

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const options = { weekday: 'long' };
      const date = now.toLocaleDateString('en-GB');
      const day = new Intl.DateTimeFormat('en-US', options).format(now);
      const time = now.toLocaleTimeString();

      setDateTime({
        date,
        day,
        time,
      });
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">
      <div className="sidebar"></div>
      <div className="datetime">
        <div id="current-date">Date: {dateTime.date}</div>
        <div id="current-day">Day: {dateTime.day}</div>
        <div id="current-time">Time: {dateTime.time}</div>
      </div>
      <div className="menu">
        <div className="menu-title">Menu:</div>
        <button className="menu-item" id="Product-Backlog">Product Backlog</button>
        <button className="menu-item" id="Sprint-Board">Sprint Board</button>
        <button className="menu-item" id="Team-Board">Team Board</button>
        <button className="menu-item" id="History-Log">History Log</button>
      </div>
      <div className="main-content">
        <div className="header">
          <h2>Product Backlog:</h2>
          <button className="create-task" id="Create-task" onClick={() => navigate('/create-task')}>Create Task</button>
          <div className="sort-priority" id="Priority">Sort: Priority</div>
        </div>
        <div className="subheader">(Right click to edit tasks)</div>
      </div>
      <div className="divider"></div>
    </div>
  ); 
}

export default ProductBacklogAdmin;
