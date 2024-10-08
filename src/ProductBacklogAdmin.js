import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Select from 'react-select';
import axios from 'axios';
import TimeDisplay from './timeDisplay';
import './ProductBacklogAdmin.css';
import animeChar from './background/anime_char.jpg';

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
  const [sortOption, setSortOption] = useState('priority,ascending');
  const [order, setOrder] = useState('ascending');
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get('http://localhost:5000/task/')
      .then((response) => {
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

  const sortTasksByPriority = (tasks, ascending) => {
    const priorityOrder = { Urgent: 1, High: 2, Medium: 3, Low: 4 };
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

  useEffect(() => {
    let updatedTasks = tasks;
    const priorityFilters = selectedFilters
      .filter((filter) => filter.type === 'priority')
      .map((filter) => filter.value);
    const tagFilters = selectedFilters
      .filter((filter) => filter.type === 'tag')
      .map((filter) => filter.value);

    if (priorityFilters.length > 0) {
      updatedTasks = updatedTasks.filter((task) =>
        priorityFilters.includes(task.priority)
      );
    }

    if (tagFilters.length > 0) {
      updatedTasks = updatedTasks.filter((task) =>
        task.tag && task.tag.split(',').some((tag) => tagFilters.includes(tag.trim()))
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
    { label: 'Sort by Priority (Urgent to Low)', value: 'priority,ascending' },
    { label: 'Sort by Priority (Low to Urgent)', value: 'priority,descending' },
    { label: 'Sort by Date (Oldest)', value: 'date,oldest' },
    { label: 'Sort by Date (Latest)', value: 'date,latest' },
  ];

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
    <div className="containerproductbacklog">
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
        <button className="menu-item" id="Team-board" onClick={() => navigate('/TeamBoardLogin')}>
          Team Board
        </button>
        <button className="menu-item" id="History-Log" onClick={() => navigate('/history')}>
          History Log
        </button>
      </div>
      <div className="main-content">
        <div className="header">
          <h2>Product Backlog:</h2>
          <button
            className="create-task"
            id="Create-task"
            onClick={() => navigate('/create-task')}
          >
            Create Task
          </button>

          {/* Sorting and Filter Components Stacked */}
          <div className="sorting-filter-container">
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
        </div>
        <div className="task-grid">
          {filteredTasks.map((task, index) => (
            <button
              key={index}
              className="task-box"
              onClick={() => navigate(`/edit-task/${task._id}`)}
            >
              <div className="task-name">Task Name: {task.name}</div>
              <div className="story-point">Story Point: {task.story_point}</div>
              <div className="priority-tag">
                <div className={`priority-tag-item ${task.priority.toLowerCase()}`}>
                  {task.priority}
                </div>
              </div>
              <div className="tags-box">
                {task.tags && task.tags.length > 0 ? (
                  task.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="tag">
                      {tag}
                    </span>
                  ))
                ) : (
                  <span>No Tags</span>
                )}
              </div>
              <div className="date">
                Date: {new Date(task.date).toLocaleDateString()}
              </div>
            </button>
          ))}
        </div>
      </div>
      <img src={animeChar} alt="Anime character" className="anime-character" />
    </div>
  );
};

export default ProductBacklogAdmin;