import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Select from 'react-select';
import axios from 'axios';
import TimeDisplay from './timeDisplay';
import './ProductBacklogAdmin.css';
import './SprintBacklog.css';

const SprintBacklog = () => {
  const navigate = useNavigate();
  const [sprints, setSprints] = useState([]);

  useEffect(() => {
      axios.get('http://localhost:5000/sprint')
          .then(response => {
              setSprints(response.data);
          })
          .catch(error => {
              console.error('Error fetching sprints:', error);
          });
  }, []);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  return (
      <div className="containersprintbacklog">
          <div className="sidebar"></div>
          <TimeDisplay />
          <div className="menu">
              <div className="menu-title">Menu:</div>
              <button
                className="menu-item"
                id="Product-Backlog"
                onClick={() => navigate('/')}>
                  Product Backlog
              </button>
              <button 
                className="menu-item" 
                id="Sprint-Board" 
                onClick={() => navigate('/sprint-backlog')}>
                  Sprint Board
              </button>
              <button className="menu-item" id="Team-Board">Team Board</button>
              <button className="menu-item" id="History-Log">History Log</button>
          </div>
          <div className="main-content">
              <div className="header">
                  <h2>Sprint Board:</h2>
                  <button 
                    className="create-sprint" 
                    id="Create-Sprint" 
                    onClick={() => navigate('/create-sprint')}>
                      Create Sprint
                  </button>
              </div>
              <div className="sprint-box-container">
                  {sprints.map((sprint, index) => (
                      <button 
                      className="sprint-box" 
                      onClick={() => navigate(`/kanbanboard/${sprint._id}`)}
                      key={index}>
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