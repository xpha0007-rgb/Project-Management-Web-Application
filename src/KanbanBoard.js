import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import './KanbanBoard.css';

const KanbanBoard = () => {
  const { id } = useParams();
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    console.log("Sprint ID:", id);  // To verify the sprint ID is being passed
    axios.get(`http://localhost:5000/sprint/${id}`)
      .then((response) => {
        console.log('Sprint data received:', response.data);  // Add this to see what is being returned
        if (response.data && response.data.tasks) {
          setTasks(response.data.tasks);
        }
      })
      .catch((error) => {
        console.error('Error fetching tasks:', error);
      });
  }, [id]);

  // Filter tasks based on their status
  const notStartedTasks = tasks.filter((task) => task.taskStatus === 'Pending');
  const inProgressTasks = tasks.filter((task) => task.taskStatus === 'In-progress');
  const completedTasks = tasks.filter((task) => task.taskStatus === 'Completed');

  return (
    <div className="kanban-container">
      <h1>Kanban Board for Sprint</h1>
      <div className="kanban-board">
        {/* Not Started Column */}
        <div className="kanban-column not-started">
          <h3>Status: Not Started</h3>
          {notStartedTasks.map((task) => (
            <div key={task._id} className="kanban-box">
              <div className="kanban-task-name">Task Name: {task.name}</div>
              <div className="kanban-story-point">Story Point: {task.story_point}</div>
            </div>
          ))}
        </div>

        {/* In Progress Column */}
        <div className="kanban-column in-progress">
          <h3>Status: In Progress</h3>
          {inProgressTasks.map((task) => (
            <div key={task._id} className="kanban-box">
              <div className="kanban-task-name">Task Name: {task.name}</div>
              <div className="kanban-story-point">Story Point: {task.story_point}</div>
            </div>
          ))}
        </div>

        {/* Completed Column */}
        <div className="kanban-column completed">
          <h3>Status: Completed</h3>
          {completedTasks.map((task) => (
            <div key={task._id} className="kanban-box">
              <div className="kanban-task-name">Task Name: {task.name}</div>
              <div className="kanban-story-point">Story Point: {task.story_point}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default KanbanBoard;