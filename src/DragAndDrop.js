// import React, { useState, useEffect } from 'react';
// import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
// import axios from 'axios';
// import './DragAndDrop.css';

// const SprintBacklogDragAndDrop = () => {
//   const [tasks, setTasks] = useState([]);

//   // Fetch tasks from backend
//   useEffect(() => {
//     const fetchTasks = async () => {
//       try {
//         const response = await axios.get('/api/sprints');
//         const fetchedTasks = response.data.map((sprint) => ({
//           id: sprint._id,
//           content: sprint.sprintName
//         }));
//         setTasks(fetchedTasks);
//       } catch (error) {
//         console.error("Error fetching sprints:", error);
//       }
//     };

//     fetchTasks();
//   }, []); // Empty dependency array to run only once on mount

//   // Handling drag and drop
//   const handleOnDragEnd = async (result) => {
//     if (!result.destination) return; // If dropped outside of droppable area

//     const updatedTasks = Array.from(tasks);
//     const [reorderedTask] = updatedTasks.splice(result.source.index, 1);
//     updatedTasks.splice(result.destination.index, 0, reorderedTask);

//     setTasks(updatedTasks); // Update state

//     // Update the order in the backend
//     try {
//       await axios.put('/api/sprints/order', {
//         tasks: updatedTasks.map(task => task.id)
//       });
//     } catch (error) {
//       console.error("Error updating task order:", error);
//     }
//   };

//   return (
//     <div className="sprint-backlog-container">
//       <h2>Sprint Backlog</h2>

//       <DragDropContext onDragEnd={handleOnDragEnd}>
//         <Droppable droppableId="sprintBacklog">
//           {(provided) => (
//             <ul
//               className="task-list"
//               {...provided.droppableProps}
//               ref={provided.innerRef}
//             >
//               {tasks.map(({ id, content }, index) => (
//                 <Draggable key={id} draggableId={id} index={index}>
//                   {(provided) => (
//                     <li
//                       className="task-item"
//                       ref={provided.innerRef}
//                       {...provided.draggableProps}
//                       {...provided.dragHandleProps}
//                     >
//                       {content}
//                     </li>
//                   )}
//                 </Draggable>
//               ))}
//               {provided.placeholder}
//             </ul>
//           )}
//         </Droppable>
//       </DragDropContext>
//     </div>
//   );
// };

// export default SprintBacklogDragAndDrop;

import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import axios from 'axios';
import './DragAndDrop.css';
import './ProductBacklogAdmin.css'

const DragAndDrop = () => {
    const [tasks, setTasks] = useState([]);
    const [sprints, setSprints] = useState([]);

    useEffect(() => {
      axios.get('http://localhost:5000/tasks')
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

