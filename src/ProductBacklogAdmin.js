import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ProductBacklogAdmin.css';

function ProductBacklogAdmin() {
  const navigate = useNavigate();

  // Hardcoded tasks for testing
  const [tasks, setTasks] = useState([
    {
      id: 1,
      name: 'Test 1',
      story_point: 5,
      priority: 'Urgent',
      tags: ['Frontend', 'Backend'],
    },
    {
      id: 2,
      name: 'Test 2',
      story_point: 3,
      priority: 'Important',
      tags: ['Database'],
    },
    {
      id: 3,
      name: 'Test 3',
      story_point: 8,
      priority: 'Medium',
      tags: ['Frontend'],
    },
    {
      id: 4,
      name: 'Test 4',
      story_point: 2,
      priority: 'Low',
      tags: ['Backend'],
    },
  ]);

  const [selectedTaskId, setSelectedTaskId] = useState(null);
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

  
  const handleDelete = (taskId) => {
    const updatedTasks = tasks.filter((task) => task.id !== taskId);
    setTasks(updatedTasks);
    setSelectedTaskId(null);
    alert('Task deleted successfully!');
  };

  
  const handleTaskClick = (taskId) => {
    setSelectedTaskId(taskId === selectedTaskId ? null : taskId);
  };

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
        <div className="task-grid">

          {tasks.map((task) => (
            <div
              className="task-box"
              key={task.id}
              onClick={() => handleTaskClick(task.id)}
            >
              <div className="task-name">Task Name: {task.name}</div>
              <div className="story-point">Story Point: {task.story_point}</div>
              <div className="priority-box">
                <span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span>
              </div>
              <div className="tags-box">
                {task.tags.map((tag, index) => (
                  <span className="tag" key={index}>{tag}</span>
                ))}
              </div>

              {selectedTaskId === task.id && (
                <div className="task-menu">
                  <button className="delete-task" onClick={() => handleDelete(task.id)}>Delete</button>
                </div>
              )}

            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductBacklogAdmin;

