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

  const [tasks, setTasks] = useState([]); // State to hold tasks

  // Fetch tasks from the backend
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await fetch('/api/tasks'); // Adjust this endpoint according to your API setup
        if (!response.ok) throw new Error('Failed to fetch tasks');
        const data = await response.json();
        setTasks(data); // Set fetched tasks to the state
      } catch (error) {
        console.error('Error fetching tasks:', error);
      }
    };

    fetchTasks(); // Call the function to fetch tasks
  }, []);

  // Update Date and Time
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
        <div className="task-container" id="taskContainer">
          {tasks.map((task, index) => (
            <div key={index} className="task-box">
              <div>
                <strong>Task Name:</strong> {task.name || 'N/A'}
              </div>
              <div>
                <strong>Story Point:</strong> {task.storyPoint || 'N/A'}
              </div>
              <div className={`priority ${task.priority?.toLowerCase()}`}>
                {task.priority || 'N/A'}
              </div>
              <div className="tags">
                {task.tags?.map((tag, idx) => (
                  <span key={idx} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="divider"></div>
    </div>
  );
}

export default ProductBacklogAdmin;
