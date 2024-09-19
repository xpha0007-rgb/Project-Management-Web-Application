import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import ProductBacklogAdmin from './ProductBacklogAdmin';
import CreateTask from './CreateTask';
import EditTask from './EditTask';
import CreateSprint from './CreateSprint';
import SprintBacklog from './SprintBacklog';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ProductBacklogAdmin />} />
        <Route path="/create-task" element={<CreateTask />} />
        <Route path ="/edit-task/:id" element={<EditTask />}/>
        <Route path = "/sprint-backlog" element = {<SprintBacklog/>}/>
        <Route path ="/create-sprint/" element={<CreateSprint />}/>
      </Routes>
    </Router>
  );
}

export default App;
