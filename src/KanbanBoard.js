import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import './KanbanBoard.css';

const KanbanBoard = () => {
  const { id } = useParams();
  const [tasks, setTasks] = useState([]);
  const [updatedTasks, setUpdatedTasks] = useState([]); // Temporary state for tracking task updates
  const navigate = useNavigate();

  useEffect(() => {
    console.log("Sprint ID:", id);  // To verify the sprint ID is being passed
    axios.get(`http://localhost:5000/sprint/${id}`)
      .then((response) => {
        console.log('Sprint data received:', response.data);  // Add this to see what is being returned
        if (response.data && response.data.tasks) {
          setTasks(response.data.tasks);
          setUpdatedTasks(response.data.tasks); // Initialize updatedTasks with the fetched tasks
        }
      })
      .catch((error) => {
        console.error('Error fetching tasks:', error);
      });
  }, [id]);

  // Filter tasks based on their status
  const notStartedTasks = updatedTasks.filter((task) => task.taskStatus === 'Pending');
  const inProgressTasks = updatedTasks.filter((task) => task.taskStatus === 'In-progress');
  const completedTasks = updatedTasks.filter((task) => task.taskStatus === 'Completed');

  // Function to handle drag start
  const handleDragStart = (event, task) => {
    event.dataTransfer.setData('taskId', task._id);
  };

  // Function to handle drag over
  const handleDragOver = (event) => {
    event.preventDefault();
  };

  // Function to handle drop
  const handleDrop = (event, status) => {
    const taskId = event.dataTransfer.getData('taskId');
    const updatedTasksCopy = updatedTasks.map((task) => {
      if (task._id === taskId) {
        return { ...task, taskStatus: status }; // Update task status in temporary state
      }
      return task;
    });
    setUpdatedTasks(updatedTasksCopy);
  };

  const handleSaveChanges = async () => {
    const username = localStorage.getItem('username');

    const updateTasks = updatedTasks.map((task) => {
      const taskData = {
        ...task,
        username,
      };

      return axios.put(`http://localhost:5000/task/update/${task._id}`, taskData, {
        headers: {
          'Content-Type': 'application/json',
          'username': username,
        },
      });
    });

    try {
      await Promise.all(updateTasks);
      console.log("All tasks updated successfully!");
      alert('All tasks updated successfully!');
    } catch (error) {
      console.error("Error updating tasks:", error);
      alert('Failed to update tasks. Please check the console for errors.');
    }
  };

  return (
    <div className="kanban-container">
      <h1>Kanban Board for Sprint</h1>
      <div className="kanban-board">
        {/* Not Started Column */}
        <div
          className="kanban-column not-started"
          onDragOver={handleDragOver}
          onDrop={(event) => handleDrop(event, 'Pending')}
        >
          <h3>Status: Not Started</h3>
          {notStartedTasks.map((task) => (
            <div
              key={task._id}
              className="kanban-box"
              draggable
              onDragStart={(event) => handleDragStart(event, task)}
            >
              <div className="kanban-task-name">Task Name: {task.name}</div>
              <div className="kanban-story-point">Story Point: {task.story_point}</div>
            </div>
          ))}
        </div>

        {/* In Progress Column */}
        <div
          className="kanban-column in-progress"
          onDragOver={handleDragOver}
          onDrop={(event) => handleDrop(event, 'In-progress')}
        >
          <h3>Status: In Progress</h3>
          {inProgressTasks.map((task) => (
            <div
              key={task._id}
              className="kanban-box"
              draggable
              onDragStart={(event) => handleDragStart(event, task)}
            >
              <div className="kanban-task-name">Task Name: {task.name}</div>
              <div className="kanban-story-point">Story Point: {task.story_point}</div>
            </div>
          ))}
        </div>

        {/* Completed Column */}
        <div
          className="kanban-column completed"
          onDragOver={handleDragOver}
          onDrop={(event) => handleDrop(event, 'Completed')}
        >
          <h3>Status: Completed</h3>
          {completedTasks.map((task) => (
            <div
              key={task._id}
              className="kanban-box"
              draggable
              onDragStart={(event) => handleDragStart(event, task)}
            >
              <div className="kanban-task-name">Task Name: {task.name}</div>
              <div className="kanban-story-point">Story Point: {task.story_point}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Save Changes Button */}
      <button onClick={handleSaveChanges} className="save-changes-kanban">
        Save Changes
      </button>
    </div>
  );
};

export default KanbanBoard;