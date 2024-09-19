import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Select from 'react-select';
import axios from 'axios';
import TimeDisplay from './timeDisplay';
import './ProductBacklogAdmin.css';
import './SprintBacklog.css';

const SprintBacklog = () => {
    const navigate = useNavigate();
  
    return (
        <div className="containersprintbacklog">
        <div className="sidebar"></div>
  
        <TimeDisplay />
  
        <div className="menu">
          <div className="menu-title">Menu:</div>
          <button 
            className="menu-item"
            id="Product-Backlog"
            onClick={() => navigate('/')}
          >
            Product Backlog
          </button>
          <button 
            className="menu-item" 
            id="Sprint-Board"
            onClick={() => navigate('/sprint-backlog')}
          >
            Sprint Board
          </button>
          <button className="menu-item" id="Team-Board">
            Team Board
          </button>
          <button className="menu-item" id="History-Log">
            History Log
          </button>
        </div>
        <div className="main-content">
          <div className="header">
            <h2>Sprint Backlog:</h2>
            <button
              className="create-sprint"
              id="Create-Sprint"
              onClick={() => navigate('/create-sprint')}
            >
              Create Sprint
            </button>
        </div>
        </div>
    </div>
    );
  };
  
  export default SprintBacklog;