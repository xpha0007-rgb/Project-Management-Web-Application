import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import ProductBacklogAdmin from './ProductBacklogAdmin';
import CreateTask from './CreateTask';
import EditTask from './EditTask';
import SprintBacklogDragAndDrop from './SprintBacklogDragAndDrop';
import Login from './Login';
import ProtectedRoute from './ProtectedRoute';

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
        <Route
          path="/sprint-backlog"
          element={
            <ProtectedRoute>
              <SprintBacklogDragAndDrop />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
