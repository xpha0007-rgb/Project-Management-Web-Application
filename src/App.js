import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import ProductBacklogAdmin from './ProductBacklogAdmin';
import CreateTask from './CreateTask';
import EditTask from './EditTask';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ProductBacklogAdmin />} />
        <Route path="/create-task" element={<CreateTask />} />
        <Route path ="/edit-task/:id" element={<EditTask />}/>
      </Routes>
    </Router>
  );
}

export default App;
