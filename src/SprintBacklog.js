import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import TimeDisplay from './timeDisplay';
import './ProductBacklogAdmin.css';
import './SprintBacklog.css';

const SprintBacklog = () => {
  const navigate = useNavigate();
  const [sprints, setSprints] = useState([]);

  useEffect(() => {
    const fetchSprints = async () => {
      try {
        const response = await axios.get('http://localhost:5000/sprint');
        const fetchedSprints = response.data;
        const updatedSprints = checkAndUpdateSprintStatus(fetchedSprints);
        setSprints(updatedSprints);
      } catch (error) {
        console.error('Error fetching sprints:', error);
      }
    };

    fetchSprints();
  }, []);

  const checkAndUpdateSprintStatus = (sprints) => {
    const today = new Date();
    // Normalize today's date to 'YYYY-MM-DD' format
    const todayString = today.toISOString().split('T')[0];

    return sprints.map(sprint => {
      const startDate = new Date(sprint.startDate);
      const startDateString = startDate.toISOString().split('T')[0]; // Normalize start date to 'YYYY-MM-DD' format

      if (startDateString === todayString && sprint.sprintStatus === 'Not started') {
        // Update the sprint status to 'In progress'
        updateSprintStatus(sprint._id, 'In progress'); // Call function to update status in the backend
        return { ...sprint, sprintStatus: 'In progress' }; // Update status for frontend display
      }
      return sprint; // Return unchanged sprint if no update is necessary
    });
  };

  const updateSprintStatus = async (sprintId, newStatus) => {
    try {
      await axios.put(`http://localhost:5000/sprint/${sprintId}`, {
        sprintStatus: newStatus,
      });
    } catch (error) {
      console.error(`Error updating sprint ${sprintId}:`, error);
    }
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const handleSprintClick = (sprint) => {
    if (sprint.sprintStatus === "Not started") {
      navigate(`/DragAndDrop/${sprint._id}`);
    } else {
      navigate(`/KanbanBoard/${sprint._id}`);
    }
  };

  return (
    <div className="containersprintbacklog">
      <div className="sidebar"></div>
      <TimeDisplay />
      <div className="menu">
        <div className="menu-title">Menu:</div>
        <button className="menu-item" onClick={() => navigate('/')}>
          Product Backlog
        </button>
        <button className="menu-item" onClick={() => navigate('/sprint-backlog')}>
          Sprint Board
        </button>
        <button className="menu-item">Team Board</button>
        <button className="menu-item" onClick={() => navigate('/history')}>
          History Log
        </button>
      </div>
      <div className="main-content">
        <div className="header">
          <h2>Sprint Board:</h2>
          <button className="create-sprint" onClick={() => navigate('/create-sprint')}>
            Create Sprint
          </button>
        </div>
        <div className="sprint-box-container">
          {sprints.map((sprint, index) => (
            <button className="sprint-box" onClick={() => handleSprintClick(sprint)} key={index}>
              <div>Sprint: {sprint.sprintName}</div>
              <div>Start Date: {formatDate(sprint.startDate)}</div>
              <div>End Date: {formatDate(sprint.endDate)}</div>
              <div>Status: {sprint.sprintStatus}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SprintBacklog;
