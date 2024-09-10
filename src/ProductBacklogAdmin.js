import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Select from 'react-select';
import axios from 'axios';
import TimeDisplay from './timeDisplay';
import './ProductBacklogAdmin.css';

const CustomDropdown = ({ options, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(options[0].value);

  const handleOptionClick = (value) => {
    setSelectedOption(value);
    setIsOpen(false);
    onSelect(value);
  };

  return (
    <div className="custom-dropdown">
      <div className="dropdown-header" onClick={() => setIsOpen(!isOpen)}>
        Sorting
      </div>
      {isOpen && (
        <div className="dropdown-menu">
          {options.map((option) => (
            <div
              key={option.value}
              className="dropdown-item"
              onClick={() => handleOptionClick(option.value)}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const ProductBacklogAdmin = () => {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [dateTime, setDateTime] = useState({
    date: '',
    day: '',
    time: '',
  });
  const [sortOption, setSortOption] = useState('priority,ascending');
  const [order, setOrder] = useState('ascending');
  const navigate = useNavigate();

  // Fetch tasks and update date/time
  useEffect(() => {
    axios.get('http://localhost:5000/task/')
      .then(response => {
        let sortedTasks = response.data;
        if (sortOption.startsWith('priority')) {
          sortedTasks = sortTasksByPriority(sortedTasks, order === 'ascending');
        } else if (sortOption.startsWith('date')) {
          sortedTasks = sortTasksByDate(sortedTasks, order === 'oldest');
        }
        setTasks(sortedTasks);
        setFilteredTasks(sortedTasks);
      })
      .catch((error) => {
        console.log(error);
      });

    
  }, [order, sortOption]);

  // Sorting functions
  const sortTasksByPriority = (tasks, ascending) => {
    const priorityOrder = { "Urgent": 1, "High": 2, "Medium": 3, "Low": 4 };
    return tasks.sort((a, b) => {
      const priorityA = priorityOrder[a.priority] || 5;
      const priorityB = priorityOrder[b.priority] || 5;
      return ascending ? priorityA - priorityB : priorityB - priorityA;
    });
  };

  const sortTasksByDate = (tasks, oldest) => {
    return tasks.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return oldest ? dateA - dateB : dateB - dateA;
    });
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

  const handleSortChange = (value) => {
    const [option, order] = value.split(',');
    setSortOption(option);
    setOrder(order);
  };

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

  const sortOptions = [
    { label: 'Sort by Priority (Ascending)', value: 'priority,ascending' },
    { label: 'Sort by Priority (Descending)', value: 'priority,descending' },
    { label: 'Sort by Date (Oldest)', value: 'date,oldest' },
    { label: 'Sort by Date (Latest)', value: 'date,latest' }
  ];

  // Custom styles for react-select to adjust font size and color
  const customStyles = {
    control: (provided) => ({
      ...provided,
      minWidth: '200px',
      zIndex: 100,
    }),
    menu: (provided) => ({
      ...provided,
      zIndex: 200,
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

  return (
    <div className="container">
      <div className="sidebar"></div>
      
      {/* Date and Time */}
      <TimeDisplay /> {/* Use the separated TimeDisplay component */}

      <div className="menu">
        <div className="menu-title">Menu:</div>
        <button className="menu-item" id="Product-Backlog">Product Backlog</button>
        <button className="menu-item" id="Sprint-Board">Sprint Board</button>
        <button className="menu-item" id="Team-Board">Team Board</button>
        <button className="menu-item" id="History-Log">History Log</button>
      </div>
      <div className="main-content">
        <div className="header">
          <h2>Product Backlog:</h2>
          <button className="create-task" id="Create-task" onClick={() => navigate('/create-task')}>
            Create Task
          </button>
          <CustomDropdown options={sortOptions} onSelect={handleSortChange} />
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
              blurInputOnSelect={false}
            />
          </div>
        </div>
        <div className="task-grid">
          {filteredTasks.map((task, index) => (
            <button key={index} className="task-box" onClick={() => navigate(`/edit-task/${task._id}`)}>
              <div className="task-name">Task Name: {task.name}</div>
              <div className="story-point">Story Point: {task.story_point}</div>
                <div className="priority-tag">
                  {console.log('Priority:', task.priority)}
                  <div className={`priority-tag-item ${task.priority.toLowerCase()}`}>
                    {task.priority}
                  </div>
                </div>
              <div className="tags-box">
                {/* Check for task.tags instead of task.tag */}
                {task.tags && task.tags.length > 0 ? (
                  task.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="tag">{tag}</span>
                  ))
                ) : (
                  <span>No Tags</span>
                )}
              </div>
              <div className="date">Date: {new Date(task.date).toLocaleDateString()}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductBacklogAdmin;
