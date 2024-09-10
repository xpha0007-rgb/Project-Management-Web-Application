import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './ProductBacklogAdmin.css';

const Task = (props) => (
  <tr>
    <td>{props.task.taskName}</td>
    <td>{props.task.storyPoint}</td>
    <td>{props.task.priority}</td>
    <td>{props.task.tag}</td>
    <td>
      <Link to={"/edit/" + props.task._id}>edit</Link>
      <button onClick={() => props.deleteTask(props.task._id)}>delete</button>
    </td>
  </tr>
);

const ProductBacklogAdmin = () => {
  const [tasks, setTasks] = useState([]);
  const [dateTime, setDateTime] = useState({
    date: '',
    day: '',
    time: '',
  });
  const navigate = useNavigate(); // Get the navigate function from react-router

  useEffect(() => {
    // Fetch tasks from the server
    axios.get('http://localhost:5000/task/')
      .then(response => {
        console.log(response.data)
        setTasks(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

    // Update date and time every second
    const updateDateTime = () => {
      const now = new Date();
      const options = { weekday: 'long' };
      const date = now.toLocaleDateString('en-GB');
      const day = new Intl.DateTimeFormat('en-US', options).format(now);
      const time = now.toLocaleTimeString();

      setDateTime({
        date,
        day,
        time,
      });
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  // Delete task from the server
  const deleteTask = (id) => {
    axios.delete('http://localhost:5000/task/' + id)
      .then(res => console.log(res.data))
      .catch(err => console.log(err));

    setTasks(tasks.filter(task => task._id !== id));
  };

  const taskList = () => {
    return tasks.map((currentTask) => {
      return <Task task={currentTask} deleteTask={deleteTask} key={currentTask._id} />;
    });
  };

  const TaskGrid = ({ tasks }) => {
    return (
      <div className="container">
        {/* Sidebar */}
        <div className="sidebar"></div>

        {/* Date and Time */}
        <div className="datetime">
          <div id="current-date">Date: {dateTime.date}</div>
          <div id="current-day">Day: {dateTime.day}</div>
          <div id="current-time">Time: {dateTime.time}</div>
        </div>

        {/* Menu */}
        <div className="menu">
          <div className="menu-title">Menu:</div>
          <button className="menu-item" id="Product-Backlog">Product Backlog</button>
          <button className="menu-item" id="Sprint-Board">Sprint Board</button>
          <button className="menu-item" id="Team-Board">Team Board</button>
          <button className="menu-item" id="History-Log">History Log</button>
        </div>

        {/* Main Content */}
        <div className="main-content">
          <div className="header">
            <h2>Product Backlog:</h2>
            <button className="create-task" id="Create-task" onClick={() => navigate('/create-task')}>
              Create Task
            </button>
            <div className="sort-priority" id="Priority">Sort: Priority</div>
          </div>

          {/* Subheader and Task Grid */}
          <div className="subheader">(Right click to edit tasks)</div>
          <div className="task-grid">
            {tasks.map((task, index) => (
              <button key={index} className="task-box" style={{ border: '1px solid black' }} onClick={() => navigate(`/edit-task/${task._id}`)}>
              <div className="task-name">Task Name: {task.name}</div>
              <div className="story-point">Story Point: {task.story_point}</div>
                <div className={`priority-box priority-${task.priority.toLowerCase()}`}>
                  <span>{task.priority}</span>
                </div>
                <div className="tags-box">
                {task.tag ? task.tag.split(',').map((tag, tagIndex) => (
                  <span key={tagIndex} className="tag">{tag.trim()}</span>
                )) : <span>No Tags</span>}
              </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      <TaskGrid tasks={tasks} />
    </div>
  );
}

export default ProductBacklogAdmin;

