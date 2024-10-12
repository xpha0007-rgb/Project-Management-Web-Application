import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function LogTime() {
  const { sprintId } = useParams();
  const navigate = useNavigate();
  const [time, setTime] = useState('');
  const [error, setError] = useState('');
  const [logs, setLogs] = useState([]);

  // Define fetchLogs outside of useEffect to make it accessible in handleSubmit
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
  }, [sprintId, fetchLogs]); // Include fetchLogs in the dependency array

  const handleTimeChange = (e) => {
    let inputValue = e.target.value;
    const numbers = inputValue.replace(/[^0-9]/g, ''); // Remove non-numeric characters

    if (numbers.length <= 2) {
      setTime(numbers);
    } else if (numbers.length <= 4) {
      setTime(`${numbers.slice(0, 2)}:${numbers.slice(2)}`);
    } else if (numbers.length <= 6) {
      setTime(`${numbers.slice(0, 2)}:${numbers.slice(2, 4)}:${numbers.slice(4)}`);
    }
  };

  const handleSubmit = async () => {
    if (!isValidTimeFormat(time)) {
      setError('Please enter a valid time in HH:MM:SS format.');
      return;
    }
    try {
      // Assume the post URL and data structure
      const response = await axios.post(`http://localhost:5000/time/log/${sprintId}`, { time });
      console.log('Time log response:', response.data);
      setTime(''); // Clear the input after successful submission
      fetchLogs(); // Refresh the logs
    } catch (error) {
      console.error('Error logging time:', error.response ? error.response.data : error.message);
      setError('Failed to log time. Please try again.');
    }
  };

  const isValidTimeFormat = (time) => {
    return /^([0-1]?[0-9]|2[0-3]):([0-5]?[0-9]):([0-5]?[0-9])$/.test(time);
  };

  return (
    <div>
      <h1>Log Time for Sprint</h1>
      <input
        type="text"
        value={time}
        onChange={handleTimeChange}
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
