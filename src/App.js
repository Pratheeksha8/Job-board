import React from 'react';
import Home from './components/Home';


import Register from './components/Register';
import Login from './components/Login';
import PostJob from"./components/PostJob";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import EmployeeDashboard from './components/EmployeeDashboard';
import JobList from './components/JobList';
import JobDetail from './components/JobDetail';
import CandidateDashboard from './components/CandidateDashboard';
function App() {
  return (
    <Router>
      <Routes>
        {/* Home route with Home and Listing combined */}
        <Route
          path="/"
          element={
            <div>
              <Home />
              
            </div>
          }
        />
        {/* Register page route */}
        <Route path="/register" element={<Register />} />
        <Route path="/Login" element={<Login />} />
<Route path="/EmployeeDashboard" element={<EmployeeDashboard />} />
 <Route path="/PostJob" element={<PostJob/>} />
  <Route path="/jobs" element={<JobList />} />
  <Route path="/jobs/:id" element={<JobDetail />} />
    <Route path="/CandidateDashboard" element={<CandidateDashboard />} />

</Routes>
    </Router>
  );
}

export default App;
