import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Select from 'react-select';
import axios from 'axios';
import './CreateTask.css';
import animeChar from './background/anime_char.jpg';

function CreateTask() {
  const [taskName, setTaskName] = useState('');
  const [storyPoint, setStoryPoint] = useState('');
  const [assignee, setAssignee] = useState('');
  const [priority, setPriority] = useState('Low');
  const [tags, setTags] = useState([]); // Updated to handle multiple selections
  const [projectStage, setProjectStage] = useState('Planning');
  const [taskStatus, setTaskStatus] = useState('Pending');
  const [type, setType] = useState('Task');
  const [description, setDescription] = useState('');
  const username = localStorage.getItem('username');

  const navigate = useNavigate();

  const handleSave = async () => {
    const taskData = {
        name: taskName,
        story_point: storyPoint,
        assignee,
        priority,
        tags: tags.map(tag => tag.value),
        projectStage,
        taskStatus,
        type,
        description,
        username: username,
      };

    try {
        const username = localStorage.getItem('username');
        const response = await axios.post('http://localhost:5000/task/add', taskData, {
            headers: {
                'Content-Type': 'application/json',
                'username': username,
            },
        });

        console.log('Task saved successfully:', response.data);
        alert('Task saved successfully!');
        navigate('/');
    } catch (error) {
        console.error('Error saving task:', error);
        alert('Failed to save the task. Please check the console for errors.');
    }
  };

  const handleTagsChange = (selectedOptions) => {
    setTags(selectedOptions);
  };


  const handleCancel = () => {
    navigate('/');
  };

  // Options for the tags select input
  const tagOptions = [
    { value: 'Frontend', label: 'Frontend' },
    { value: 'Backend', label: 'Backend' },
    { value: 'API', label: 'API' },
    { value: 'Database', label: 'Database' },
    { value: 'UI', label: 'UI' },
  ];

  return (
    <div>
      <div className="header">
        <h1>Create Task</h1>
      </div>
      <div className="container">
        <div className="form-container">
          <div className="form-group">
            <label>Task Name:</label>
            <input type="text" value={taskName} onChange={(e) => setTaskName(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Story Point:</label>
            <input type="text" value={storyPoint} onChange={(e) => setStoryPoint(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Assignee:</label>
            <input type="text" value={assignee} onChange={(e) => setAssignee(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Priority:</label>
            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Urgent">Urgent</option>
            </select>
          </div>
          <div className="form-group">
            <label>Tags:</label>
            <Select
              isMulti
              options={tagOptions}
              value={tags}
              onChange={handleTagsChange}
              classNamePrefix="select"
            />
          </div>
          <div className="form-group">
            <label>Project Stage:</label>
            <select value={projectStage} onChange={(e) => setProjectStage(e.target.value)}>
              <option value="Planning">Planning</option>
              <option value="Development">Development</option>
              <option value="Testing">Testing</option>
              <option value="Integration">Integration</option>
            </select>
          </div>
          <div className="form-group">
            <label>Task Status:</label>
            <select value={taskStatus} onChange={(e) => setTaskStatus(e.target.value)}>
              <option value="Pending">Pending</option>
              <option value="In-progress">In-progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
          <div className="form-group">
            <label>Type:</label>
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="Bug">Bug</option>
              <option value="Task">Task</option>
            </select>
          </div>
          <div className="form-group full-width">
            <label>Description:</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)}></textarea>
          </div>
          <div className="button-container">
            <button className="cancel-button" onClick={handleCancel}>Cancel</button>
            <button className="save-button" onClick={handleSave}>Save Changes</button>
          </div>
        </div>
      </div>
      <img src={animeChar} alt="Anime character" className="anime-character" />
    </div>
  );
}

export default CreateTask;