import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function LogTime() {
  const { sprintId } = useParams();
  const navigate = useNavigate();
  const [time, setTime] = useState('');
  const [error, setError] = useState('');
  const [logs, setLogs] = useState([]);

  console.log("Sprint ID in LogTime:", sprintId);

  useEffect(() => {
    if (!sprintId) {
      console.error("No sprint ID provided");
      setError('No sprint selected for logging time.');
    }
  }, [sprintId]);

  const handleSubmit = async () => {
    if (!time) {
      setError('Please enter a valid time.');
      return;
    }
    try {
      console.log('Sending time log request:', { sprintId, time });
      const response = await axios.post(`http://localhost:5000/time/log/${sprintId}`, { time });
      console.log('Time log response:', response.data);
      setTime(''); // Clear the input after successful submission
      fetchLogs(); // Refresh the logs
    } catch (error) {
      console.error('Error logging time:', error.response ? error.response.data : error.message);
      setError('Failed to log time. Please try again.');
    }
  };

  const fetchLogs = async () => {
    try {
      console.log('Fetching logs for sprint ID:', sprintId);
      const response = await axios.get(`http://localhost:5000/time/logs/${sprintId}`);
      console.log('Fetched logs:', response.data);
      setLogs(response.data);
    } catch (error) {
      console.error('Error fetching logs:', error.response ? error.response.data : error.message);
      setError('Failed to fetch time logs.');
    }
  };

  useEffect(() => {
    if (sprintId) {
      fetchLogs();
    }
  }, [sprintId]);

  return (
    <div>
      <h1>Log Time for Sprint</h1>
      <input
        type="text"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        placeholder="Enter time as HH:MM:SS"
      />
      <button onClick={handleSubmit}>Submit</button>
      {error && <p>{error}</p>}
      {logs.map((log, index) => (
        <div key={index}>{log.time}</div>
      ))}
    </div>
  );
}

export default LogTime;
