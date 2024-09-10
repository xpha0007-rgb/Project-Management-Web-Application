import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Select from 'react-select'; // Import react-select for the multi-select dropdown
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
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [dateTime, setDateTime] = useState({
    date: '',
    day: '',
    time: '',
  });
  const navigate = useNavigate();

  // Fetch tasks from the server
  useEffect(() => {
    axios.get('http://localhost:5000/task/')
      .then(response => {
        setTasks(response.data);
        setFilteredTasks(response.data); // Initially display all tasks
      })
      .catch((error) => {
        console.log(error);
      });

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

  // Prevent page scroll when the dropdown is open
  useEffect(() => {
    const handleScroll = (e) => {
      // Prevents scrolling when dropdown is focused
      if (document.activeElement.classList.contains('select__control')) {
        e.preventDefault();
      }
    };

    // Add event listener for scroll
    window.addEventListener('scroll', handleScroll);

    // Cleanup function to remove the scroll event listener
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Delete task from the server
  const deleteTask = (id) => {
    axios.delete('http://localhost:5000/task/' + id)
      .then(res => console.log(res.data))
      .catch(err => console.log(err));

    setTasks(tasks.filter(task => task._id !== id));
    setFilteredTasks(filteredTasks.filter(task => task._id !== id));
  };

  // Filter tasks based on selected filters
  useEffect(() => {
    let updatedTasks = tasks;

    const priorityFilters = selectedFilters.filter(filter => filter.type === 'priority').map(filter => filter.value);
    const tagFilters = selectedFilters.filter(filter => filter.type === 'tag').map(filter => filter.value);

    if (priorityFilters.length > 0) {
      updatedTasks = updatedTasks.filter(task => priorityFilters.includes(task.priority));
    }

    if (tagFilters.length > 0) {
      updatedTasks = updatedTasks.filter(task =>
        task.tag && task.tag.split(',').some(tag => tagFilters.includes(tag.trim()))
      );
    }

    setFilteredTasks(updatedTasks);
  }, [selectedFilters, tasks]);

  // Combined filter options for both priorities and tags
  const filterOptions = [
    { value: 'Low', label: 'Low Priority', type: 'priority' },
    { value: 'Medium', label: 'Medium Priority', type: 'priority' },
    { value: 'High', label: 'High Priority', type: 'priority' },
    { value: 'Urgent', label: 'Urgent Priority', type: 'priority' },
    { value: 'frontend', label: 'Frontend Tag', type: 'tag' },
    { value: 'backend', label: 'Backend Tag', type: 'tag' },
    { value: 'api', label: 'API Tag', type: 'tag' },
    { value: 'database', label: 'Database Tag', type: 'tag' },
    { value: 'ui', label: 'UI Tag', type: 'tag' },
  ];

  // Custom styles for react-select to adjust font size and color
  const customStyles = {
    control: (provided) => ({
      ...provided,
      minWidth: '200px',
      zIndex: 100, // Ensures dropdown is above other content
    }),
    menu: (provided) => ({
      ...provided,
      zIndex: 200, // Ensures dropdown menu is above other content
    }),
    option: (provided) => ({
      ...provided,
      fontSize: '12px',
      color: 'black',
    }),
    multiValueLabel: (provided) => ({
      ...provided,
      fontSize: '12px',
      color: 'black',
    }),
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

            {/* React-Select Combined Multi-Select Filter */}
            <div className="filters" style={{ zIndex: 100 }}>
              <Select
                options={filterOptions}
                onChange={setSelectedFilters}
                value={selectedFilters}
                isMulti
                placeholder="Filter by Priority or Tags"
                classNamePrefix="select"
                isClearable
                styles={customStyles}
                menuPlacement="auto"
                menuPosition="fixed"
                closeMenuOnSelect={false}
                onMenuOpen={(e) => {
                  if (e) {
                    e.stopPropagation();
                    e.preventDefault();
                  }
                }}
                onFocus={(e) => e.stopPropagation()}
              />
            </div>
          </div>

          {/* Subheader and Task Grid */}
          <div className="subheader">(Right click to edit tasks)</div>
          <div className="task-grid">
            {filteredTasks.map((task, index) => (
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
      <TaskGrid tasks={filteredTasks} />
    </div>
  );
};

export default ProductBacklogAdmin;