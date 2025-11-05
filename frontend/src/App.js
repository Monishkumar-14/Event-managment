import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Header'; // This imports Header.js as Navbar
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import CreateEvent from './pages/CreateEvent';
import EventDetail from './pages/EventDetail';
import Profile from './pages/Profile';

import AdminDashboard from './pages/AdminDashboard';
import OrganiserDashboard from './pages/OrganiserDashboard'; // <-- ADDED
import ProtectedRoute from './components/ProtectedRoute';
import AdminUserEvents from './pages/AdminUserEvents';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/event/:id" element={<EventDetail />} />
            
            <Route element={<ProtectedRoute />}>
              <Route path="/profile" element={<Profile />} />
            </Route>  
            
            {/* Organiser/Admin routes */}
            <Route element={<ProtectedRoute allowedRoles={['ROLE_ORGANISER', 'ROLE_ADMIN']} />}>
              <Route path="/create-event" element={<CreateEvent />} />
              <Route path="/edit-event/:id" element={<CreateEvent />} />
              <Route path="/organiser-dashboard" element={<OrganiserDashboard />} /> {/* <-- ADDED */}
            </Route>

            {/* Admin-only routes */}
            <Route element={<ProtectedRoute allowedRoles={['ROLE_ADMIN']} />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/user/:userId/events" element={<AdminUserEvents />} />
            </Route>      
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;