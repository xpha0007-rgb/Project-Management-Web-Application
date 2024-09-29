import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import ProductBacklogAdmin from './ProductBacklogAdmin';
import CreateTask from './CreateTask';
import EditTask from './EditTask';
import Login from './Login';
import ProtectedRoute from './ProtectedRoute';
import CreateSprint from './CreateSprint';
import SprintBacklog from './SprintBacklog';
import History from './History';
import KanbanBoard from './KanbanBoard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Protected Routes */}
        <Route 
          path="/" 
          element={
            <ProtectedRoute>
              <ProductBacklogAdmin />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/create-task" 
          element={
            <ProtectedRoute>
              <CreateTask />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/edit-task/:id" 
          element={
            <ProtectedRoute>
              <EditTask />
            </ProtectedRoute>
          } 
        />
<<<<<<< HEAD
        <Route path="/" element={<ProductBacklogAdmin />} />
        <Route path="/create-task" element={<CreateTask />} />
        <Route path ="/edit-task/:id" element={<EditTask />}/>
        <Route path ="/sprint-backlog" element = {<SprintBacklog/>}/>
        <Route path ="/create-sprint/" element={<CreateSprint />}/>
        <Route path ="/kanbanBoard/" element={<KanbanBoard />}/>
=======
        <Route 
          path="/sprint-backlog" 
          element={
            <ProtectedRoute>
              <SprintBacklog />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/create-sprint" 
          element={
            <ProtectedRoute>
              <CreateSprint />
            </ProtectedRoute>
          } 
        />
>>>>>>> ee68e3a3bcee1cec8ebe669b2acda2ff8fb8e003
        <Route 
          path="/history" 
          element={
            <ProtectedRoute>
              <History />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;
