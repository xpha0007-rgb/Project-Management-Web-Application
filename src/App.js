import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import ProductBacklogAdmin from './ProductBacklogAdmin';
import CreateTask from './CreateTask';
import EditTask from './EditTask';
import Login from './Login';
import ProtectedRoute from './ProtectedRoute';
import History from './History';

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
