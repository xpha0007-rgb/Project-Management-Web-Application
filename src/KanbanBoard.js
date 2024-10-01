import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import './KanbanBoard.css';

const KanbanBoard = () => {
  const { id } = useParams();
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    // Fetch tasks for the sprint
    axios.get(`http://localhost:5000/sprint/${id}?populate=true`)
      .then((response) => {
        if (response.data && response.data.tasks) {
          setTasks(response.data.tasks);
        }
      })
      .catch((error) => {
        console.error('Error fetching tasks:', error);
      });
  }, [id]);

  return (
    <div className="kanban-container">
      <h1>Kanban Board for Sprint</h1>
      <div className="kanban-board">
        <div className="kanban-column not-started">
          <h3>Status: Not Started</h3>
          {tasks.map((task) => (
            <div key={task._id} className="kanban-box">
              <div className="kanban-task-name">Task Name: {task.name}</div>
              <div className="kanban-story-point">Story Point: {task.story_point}</div>
            </div>
          ))}
        </div>
        <div className="kanban-column in-progress">
          <h3>Status: In Progress</h3>
          
        </div>
        <div className="kanban-column completed">
          <h3>Status: Completed</h3>
          
        </div>
      </div>
    </div>
  );
};

export default KanbanBoard;
