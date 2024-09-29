import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './KanbanBoard.css';

const KanbanBoard = () => {
  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate();

  // Fetch tasks from backend
  useEffect(() => {
    axios
      .get('http://localhost:5000/sprint/')
      .then((response) => {
        setTasks(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  // Function to render tasks based on status
  const renderTasks = (status) => {
    return tasks
      .filter((task) => task.status === status)
      .map((task, index) => (
        <div key={index} className="task-card" onClick={() => navigate(`/edit-task/${task._id}`)}>
          <h4>{task.name}</h4>
          <p>Story Point: {task.story_point}</p>
          <p>Priority: {task.priority}</p>
          <p>Tags: {task.tags ? task.tags.join(', ') : 'No tags'}</p>
          <p>Date: {new Date(task.date).toLocaleDateString()}</p>
        </div>
      ));
  };

  return (
    <div className="kanban-container">
      <h1>Kanban Board</h1>
      <div className="sprint-name">Sprint Name: xxxxxxx</div>
      <div className="kanban-board">
        {/* Not Started Column */}
        <div className="kanban-column not-started">
          <h3>Status: Not Started</h3>
          {renderTasks('Not Started')}
        </div>

        {/* In Progress Column */}
        <div className="kanban-column in-progress">
          <h3>Status: In Progress</h3>
          {renderTasks('In Progress')}
        </div>

        {/* Completed Column */}
        <div className="kanban-column completed">
          <h3>Status: Completed</h3>
          {renderTasks('Completed')}
        </div>
      </div>
    </div>
  );
};

export default KanbanBoard;
