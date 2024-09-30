import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './DragAndDrop.css';
import { useNavigate } from 'react-router-dom';

const DragAndDrop = () => {
  const [tasks, setTasks] = useState([]);
  const [todoTasks, setTodoTasks] = useState([]);
  const navigate = useNavigate()

  useEffect(() => {
      axios.get('http://localhost:5000/task')
          .then(response => {
              setTasks(response.data);
          })
          .catch(error => {
              console.error('Error fetching tasks:', error);
          });
  }, []);

  const handleDragStart = (e, task, sourceColumn) => {
      e.dataTransfer.setData('task', JSON.stringify(task));
      e.dataTransfer.setData('sourceColumn', sourceColumn);
  };

  const handleDrop = (e, destinationColumn) => {
      e.preventDefault();
      const task = JSON.parse(e.dataTransfer.getData('task'));
      const sourceColumn = e.dataTransfer.getData('sourceColumn');

      if (sourceColumn !== destinationColumn) {
          if (destinationColumn === 'todoTasks') {
              setTodoTasks([...todoTasks, task]);
              setTasks(tasks.filter(t => t._id !== task._id));
          } else if (destinationColumn === 'tasks') {
              setTasks([...tasks, task]);
              setTodoTasks(todoTasks.filter(t => t._id !== task._id));
          }
      }
  };

  const handleDragOver = (e) => {
      e.preventDefault();
  };

  return (
      <div className="dragdrop-container">
          <h1>Kanban Board for Sprint</h1>
          <div className="dragdrop-board">
              <div
                  className="dragdrop-column not-started"
                  onDrop={(e) => handleDrop(e, 'tasks')}
                  onDragOver={handleDragOver}
              >
                  <h3>Task</h3>
                  {tasks.map((task, index) => (
                      <div
                          className="dragdrop-box"
                          key={index}
                          draggable
                          onDragStart={(e) => handleDragStart(e, task, 'tasks')}
                      >
                          <div className="dragdrop-task-name">Task Name: {task.name}</div>
                          <div className="dragdrop-story-point">Story Point: {task.story_point}</div>
                          <div className="dragdrop-tags-box">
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
                      </div>
                  ))}
              </div>

              <div
                  className="dragdrop-column in-progress"
                  onDrop={(e) => handleDrop(e, 'todoTasks')}
                  onDragOver={handleDragOver}
              >
                  <h3>Sprint To-do</h3>
                  {todoTasks.map((task, index) => (
                      <div
                          className="dragdrop-box"
                          key={index}
                          draggable
                          onDragStart={(e) => handleDragStart(e, task, 'todoTasks')}
                      >
                          <div className="dragdrop-task-name">Task Name: {task.name}</div>
                          <div className="dragdrop-story-point">Story Point: {task.story_point}</div>
                          <div className="dragdrop-tags-box">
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
                      </div>
                  ))}
              </div>
          </div>
          <button
            className="save-changes-dragdrop"
            id="save-changes-dragdrop"
            onClick={() => navigate('/sprint-backlog')}
          >
            Save Changes
          </button>
      </div>
  );
};

export default DragAndDrop;

