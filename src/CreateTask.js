import React, { useState } from 'react';
import './CreateTask.css';

function CreateTask() {
  const [taskName, setTaskName] = useState('');
  const [storyPoint, setStoryPoint] = useState('');
  const [assignee, setAssignee] = useState('');
  const [priority, setPriority] = useState('');
  const [tags, setTags] = useState('');
  const [projectStage, setProjectStage] = useState('');
  const [taskStatus, setTaskStatus] = useState('');
  const [type, setType] = useState('');
  const [description, setDescription] = useState('');

  const handleSave = () => {
    console.log('Save Task:', {
      taskName,
      storyPoint,
      assignee,
      priority,
      tags,
      projectStage,
      taskStatus,
      type,
      description,
    });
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
            <input type="text" value={priority} onChange={(e) => setPriority(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Tags:</label>
            <input type="text" value={tags} onChange={(e) => setTags(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Project Stage:</label>
            <input type="text" value={projectStage} onChange={(e) => setProjectStage(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Task Status:</label>
            <input type="text" value={taskStatus} onChange={(e) => setTaskStatus(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Type:</label>
            <input type="text" value={type} onChange={(e) => setType(e.target.value)} />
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