import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import RoleSelection from './pages/RoleSelection';
import Dashboard from './pages/Dashboard';
import Calendar from './pages/Calendar';
import Projects from './pages/Projects';
import Chat from './pages/Chat';
import './App.css';

function App() {
  const [selectedRole, setSelectedRole] = useState(null);

  return (
    <Router>
      <div className="App min-h-screen bg-gray-50">
        <Routes>
          <Route 
            path="/" 
            element={
              selectedRole ? 
                <Navigate to="/dashboard" replace /> : 
                <RoleSelection onRoleSelect={setSelectedRole} />
            } 
          />
          <Route 
            path="/dashboard" 
            element={
              selectedRole ? 
                <Dashboard selectedRole={selectedRole} /> : 
                <Navigate to="/" replace />
            } 
          />
          <Route 
            path="/calendar" 
            element={
              selectedRole ? 
                <Calendar selectedRole={selectedRole} /> : 
                <Navigate to="/" replace />
            } 
          />
          <Route 
            path="/projects" 
            element={
              selectedRole ? 
                <Projects selectedRole={selectedRole} /> : 
                <Navigate to="/" replace />
            } 
          />
          <Route 
            path="/chat" 
            element={
              selectedRole ? 
                <Chat selectedRole={selectedRole} /> : 
                <Navigate to="/" replace />
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
