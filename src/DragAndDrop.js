import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import axios from 'axios';
import './DragAndDrop.css';
import './ProductBacklogAdmin.css'

const DragAndDrop = () => {
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
      axios.get('http://localhost:5000/task')
          .then(response => {
              setTasks(response.data);
          })
          .catch(error => {
              console.error('Error fetching tasks:', error);
          });
    }, []);

    const formatDate = (dateStr) => {
      const date = new Date(dateStr);
      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const year = date.getFullYear();
      return `${day}/${month}/${year}`;
    };

    return (
        <div className="dragdrop-container">
          <h1>Kanban Board for Sprint </h1>
          <div className="dragdrop-board">
            <div className="dragdrop-column not-started">
              <h3>Task</h3>
                
              {tasks.map((task, index) => (
                        <button 
                        className="dragdrop-box" 
                        key={index}>
                          <div className="task-name">Task Name: {task.name}</div>
                        <div className="story-point">Story Point: {task.story_point}</div>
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
                      </button>
                    ))}

            </div>
            <div className="dragdrop-column in-progress">
              <h3>Sprint To-do</h3>
              

              
            </div>
          </div>
        </div>
  );
};

export default DragAndDrop;

