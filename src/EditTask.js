import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Select from 'react-select';
import axios from 'axios';
import './EditTask.css';

function EditTask() {
  const [taskName, setTaskName] = useState('');
  const [storyPoint, setStoryPoint] = useState('');
  const [assignee, setAssignee] = useState('');
  const [priority, setPriority] = useState('Low');
  const [tags, setTags] = useState([]); 
  const [projectStage, setProjectStage] = useState('Planning');
  const [taskStatus, setTaskStatus] = useState('Pending');
  const [type, setType] = useState('Task');
  const [description, setDescription] = useState('');

  const navigate = useNavigate();
  const { id } = useParams(); // Get the task ID from the route parameters

  // Fetch task data when the component mounts
  useEffect(() => {
    const fetchTaskData = async () => {
      try {
        console.log(id);
        const response = await axios.get(`http://localhost:5000/task/${id}`);
        
        if (!response.data) {
          throw new Error('Task data is null or undefined');
        }
        
        const task = response.data;

        setTaskName(task.name || ''); // Provide fallback to avoid errors
        setStoryPoint(task.story_point || '');
        setAssignee(task.assignee || '');
        setPriority(task.priority || 'Low');
        setTags(task.tags ? task.tags.map(tag => ({ value: tag, label: tag })) : []);
        setProjectStage(task.projectStage || 'Planning');
        setTaskStatus(task.taskStatus || 'Pending');
        setType(task.type || 'Task');
        setDescription(task.description || '');
      } catch (error) {
        console.error('Error fetching task data:', error);
        alert('Failed to fetch task data. Please check if the task exists.');
      }
    };

    fetchTaskData();
  }, [id]);

  const handleSave = async () => {
    console.log('Save button clicked'); // Log to check if the function is triggered
    const taskData = {
      name: taskName,
      story_point: storyPoint,
      assignee,
      priority,
      tags: tags.map(tag => tag.value), // Map selected options to their values
      projectStage,
      taskStatus,
      type,
      description,
  };

  try {
      const response = await axios.put(`http://localhost:5000/task/update/${id}`, taskData, {
          headers: {
              'Content-Type': 'application/json',
          },
      });

      console.log('Task updated successfully:', response.data);
      alert('Task updated successfully!');
      navigate('/');
    } catch (error) {
      console.error('Error updating task:', error); // Log errors for debugging
      alert('Failed to update the task. Please check the console for errors.'); // Error feedback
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
    { value: 'frontend', label: 'Frontend' },
    { value: 'backend', label: 'Backend' },
    { value: 'api', label: 'API' },
    { value: 'database', label: 'Database' },
    { value: 'ui', label: 'UI' },
  ];

  //to delete a task
  const handleDelete = () => {
    console.log('Deleted Button Clicked');

    try{
      const response = axios.delete(`http://localhost:5000/task/${id}`);
      console.log('Deleted Successfully');
      alert('Task deleted successfully');
      navigate('/')
    }
    catch(error){
      console.error('Error deleting task:', error);
      alert('Failed to delete the task. Please check the console for errors.')
    }

  }

  return (
    <div>
      <div className="header">
        <h1>Edit Task</h1>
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
            <button className="delete-button" onClick={handleDelete}>Delete</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditTask;