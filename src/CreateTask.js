import React, { useState } from 'react';
import axios from 'axios';
import './CreateTask.css';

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

  const handleSave = async () => {
    console.log('Save button clicked'); // Log to check if the function is triggered
    const taskData = {
        name: taskName,
        story_point: storyPoint,
        assignee,
        priority,
        tags: tags.length > 0 ? tags : null, // Send null if no tags are selected
        projectStage,
        taskStatus,
        type,
        description,
    };

    try {
        const response = await axios.post('http://localhost:5000/task/add', taskData, {
            headers: {
                'Content-Type': 'application/json',
            },
        });

        console.log('Task saved successfully:', response.data); // Check response from backend
        alert('Task saved successfully!'); // Provide visual feedback to the user
    } catch (error) {
        console.error('Error saving task:', error); // Log errors for debugging
        alert('Failed to save the task. Please check the console for errors.'); // Error feedback
    }
};


  const handleTagsChange = (e) => {
    const selectedTags = Array.from(e.target.selectedOptions, (option) => option.value);
    setTags(selectedTags);
  };

  const handleCancel = () => {
    console.log('Cancel action');
  };

  const handleDelete = () => {
    console.log('Delete Task');
  };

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
            <select multiple value={tags} onChange={handleTagsChange}>
              <option value="frontend">Frontend</option>
              <option value="backend">Backend</option>
              <option value="api">API</option>
              <option value="database">Database</option>
              <option value="ui">UI</option>
            </select>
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
            <button className="delete-button" onClick={handleDelete}>Delete</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateTask;
