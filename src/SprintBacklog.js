import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import TimeDisplay from './timeDisplay';
import './ProductBacklogAdmin.css';
import './SprintBacklog.css';
import animeChar from './background/anime_char.jpg';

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
    const todayString = today.toLocaleDateString('en-CA'); // Normalize today's date to 'YYYY-MM-DD' format

    return sprints.map(sprint => {
      const startDate = new Date(sprint.startDate);
      const startDateString = startDate.toLocaleDateString('en-CA'); // Normalize start date
      const endDate = new Date(sprint.endDate);
      const endDateString = endDate.toLocaleDateString('en-CA'); // Normalize end date

      let updatedSprint = { ...sprint };

      if (startDateString === todayString && sprint.sprintStatus === 'Not started') {
        updatedSprint.sprintStatus = 'In progress';
        updateSprintStatus(sprint._id, 'In progress');
      } 
      
      if (endDateString === todayString && sprint.sprintStatus !== 'Completed') {
        updatedSprint.sprintStatus = 'Completed';
        updateSprintStatus(sprint._id, 'Completed');
      }

      return updatedSprint;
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

  const handleLogTimeClick = (sprint) => {
    if (sprint) {
      console.log("Navigating to log time with sprint ID:", sprint._id);
      navigate(`/log-time/${sprint._id}`);
    } else {
      console.error("No sprint selected for logging time");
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
        <button className="menu-item" onClick={() => navigate('/TeamBoardLogin')}>
          Team Board
        </button>
        <button className="menu-item" onClick={() => navigate('/history')}>
          History Log
        </button>
        {/* Only show Log Time button if there's an active sprint */}
        {sprints.some(sprint => sprint.sprintStatus === 'In progress') && (
          <button className="menu-item" onClick={() => handleLogTimeClick(sprints.find(s => s.sprintStatus === 'In progress'))}>
            Daily Log Time
          </button>
        )}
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
      <img src={animeChar} alt="Anime character" className="anime-character" />
    </div>
  );
};

export default SprintBacklog;
