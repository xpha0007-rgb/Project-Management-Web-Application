import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import './KanbanBoard.css';

const KanbanBoard = () => {
  const { sprintId } = useParams();
  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch tasks related to a specific sprint
    axios.get(`http://localhost:5000/tasks/sprint/${sprintId}`)  // Adjusted endpoint
      .then(response => {
        setTasks(response.data);  // Ensure response data is correctly structured
      })
      .catch(error => {
        console.error('Failed to fetch tasks:', error);
      });
  }, [sprintId]);

  // Helper function to render tasks based on their status
  const renderTasks = (status) => {
    return tasks.filter(task => task.taskStatus === status).map((task, index) => (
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
      <h1>Kanban Board for Sprint {sprintId}</h1>
      <div className="kanban-board">
        <div className="kanban-column not-started">
          <h3>Status: Not Started</h3>
          {renderTasks('Not Started')}
        </div>
        <div className="kanban-column in-progress">
          <h3>Status: In Progress</h3>
          {renderTasks('In Progress')}
        </div>
        <div className="kanban-column completed">
          <h3>Status: Completed</h3>
          {renderTasks('Completed')}
        </div>
      </div>
    </div>
  );
};

export default KanbanBoard;
