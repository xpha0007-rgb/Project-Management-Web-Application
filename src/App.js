import React, { useState, useEffect } from 'react';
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
import DragAndDrop from './DragAndDrop';
import TeamBoardLogin from './TeamBoardLogin';
import TeamBoardAdminLogin from './TeamBoardAdminLogin';
import TeamBoardUserLogin from './TeamBoardUserLogin';
import TeamBoardAdmin from './TeamBoardAdmin';
import TeamBoardUser from './TeamBoardUser';
import CreateManageTeam from './CreateManageTeam';
import AddMemberTeamBoard from './AddMemberTeamBoard';
import RemoveMemberTeamBoard from './RemoveMemberTeamBoard';
import TeamDashBoard from './TeamDashBoard';
import MemberDashBoard from './MemberDashBoard';
import UserResetPassword from './UserResetPassword';
import TeamAverageWorkingHours from './TeamAverageWorkingHours';
import MemberAverageWorkingHours from './MemberAverageWorkingHours';
import ProductBacklogUser from './ProductBacklogUser';
import SprintBoardUser from './SprintBoardUser';
import './App.css';
import LogTime from './LogTime';  // Adjust the path if necessary depending on your file structure

function App() {
  // State to store the selected background
  const [selectedBackground, setSelectedBackground] = useState(() => {
    // Retrieve stored background from localStorage, default to "light"
    return localStorage.getItem('background') || 'light';
  });

  // State to track if background has been selected
  const [isBackgroundSelected, setIsBackgroundSelected] = useState(false);

  useEffect(() => {
    // Store the selected background in localStorage
    localStorage.setItem('background', selectedBackground);
  }, [selectedBackground]);

  // Handler for changing the background
  const handleBackgroundChange = (e) => {
    setSelectedBackground(e.target.value);
    setIsBackgroundSelected(true);  // Set to true once background is selected
  };

  // Handler to reset background selection and show the background selector again
  const resetBackgroundSelection = () => {
    setIsBackgroundSelected(false); // Show background selector
  };

  return (
    <div className={`app-container ${selectedBackground}`}>
      <Router>
        {/* Background Selector */}
        {!isBackgroundSelected && (
          <div className="background-selector">
            <label htmlFor="background">Select Background:</label>
            <select
              id="background"
              value={selectedBackground}
              onChange={handleBackgroundChange}
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="beach">Beach</option>
              <option value="forest">Forest</option>
              <option value="anime">Anime</option>
            </select>
          </div>
        )}

        {/* Reset background selection button */}
        {isBackgroundSelected && (
          <div className="reset-background">
            <button onClick={resetBackgroundSelection}>
              Change Background
            </button>
          </div>
        )}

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
              path="/ProductBacklogUser" 
              element={
                <ProtectedRoute>
                  <ProductBacklogUser />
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
                <SprintBacklog />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/SprintBoardUser" 
            element={
              <ProtectedRoute>
                <SprintBoardUser />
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
          <Route 
            path="/history" 
            element={
              <ProtectedRoute>
                <History />
              </ProtectedRoute>
            } 
          />
          <Route
            path="/KanbanBoard/:id"
            element={
              <ProtectedRoute>
                <KanbanBoard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/DragAndDrop/:id"
            element={
              <ProtectedRoute>
                <DragAndDrop />
              </ProtectedRoute>
            }
          />
          <Route
            path="/TeamBoardLogin"
            element={
              <ProtectedRoute>
                <TeamBoardLogin />
              </ProtectedRoute>
            }
          />
          <Route
            path="/TeamBoardAdminLogin"
            element={
              <ProtectedRoute>
                <TeamBoardAdminLogin />
              </ProtectedRoute>
            }
            />
          <Route
            path="/TeamBoardUserLogin"
            element={
              <ProtectedRoute>
                <TeamBoardUserLogin />
              </ProtectedRoute>
            }
          />
          <Route 
            path="/TeamBoardAdmin" 
            element={
              <ProtectedRoute>
                <TeamBoardAdmin />
              </ProtectedRoute>
            } 
            />
            <Route 
              path="/TeamBoardUser" 
              element={
                <ProtectedRoute>
                  <TeamBoardUser />
                </ProtectedRoute>
              } 
          />
          <Route 
            path="/CreateManageTeam" 
            element={
              <ProtectedRoute>
                <CreateManageTeam />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/AddMemberTeamBoard" 
            element={
              <ProtectedRoute>
                <AddMemberTeamBoard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/RemoveMemberTeamBoard" 
            element={
              <ProtectedRoute>
                <RemoveMemberTeamBoard />
              </ProtectedRoute>
            } 
          />
          <Route
            path="/TeamDashBoard" 
            element={
              <ProtectedRoute>
                <TeamDashBoard />
              </ProtectedRoute>
            }
            />
            <Route
              path="/MemberDashBoard" 
              element={
                <ProtectedRoute>
                  <MemberDashBoard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/UserResetPassword" 
              element={
                <ProtectedRoute>
                  <UserResetPassword />
                </ProtectedRoute>
              } 
            />
            <Route
              path="/MemberAverageWorkingHours" 
              element={
                <ProtectedRoute>
                  <MemberAverageWorkingHours />
                </ProtectedRoute>
              }    
            />
          <Route path="/TeamAverageWorkingHours" element={<TeamAverageWorkingHours />} />
          <Route path="/log-time/:sprintId" element={<LogTime />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;