import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';

const App = () => {
  const [user, setUser] = useState(null);

const handleLogin = async (username, password) => {
    const authHeader = 'Basic ' + btoa(`${username}:${password}`);
    
    try {
        const response = await fetch('http://localhost:8080/auth/status', {
            headers: { 'Authorization': authHeader }
        });

        if (response.ok) {
            const data = await response.json(); // Get the roles directly from DB
            
            // Logic to determine the landing page
            if (data.roles.includes('ROLE_ADMIN')) {
                setUser({ ...data, portal: 'ADMIN' });
            } else {
                setUser({ ...data, portal: 'USER' });
            }
        } else {
            alert("Invalid Credentials");
        }
    } catch (err) {
        console.error("System error", err);
    }
};

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/dashboard" />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard user={user} />} />
      </Routes>
    </BrowserRouter>
  );
};

// ... (Dashboard component remains the same as provided previously)

// --- Demo Dashboards ---

const Dashboard = ({ user }) => {
    if (user.portal === 'ADMIN') {
        return <AdminDashboard data={user} />;
    }
    return <UserDashboard data={user} />;
};

const AdminDashboard = ({ data }) => (
    <div className="bg-slate-950 min-h-screen p-8">
        <h1 className="text-red-500 text-3xl font-bold">Admin Portal</h1>
        <p className="text-slate-400">Manage Degrees & Users</p>
        {/* Admin only charts and tables */}
    </div>
);

const UserDashboard = ({ data }) => (
    <div className="bg-slate-950 min-h-screen p-8">
        <h1 className="text-cyan-400 text-3xl font-bold">Student Portal</h1>
        <p className="text-slate-400">View Your Verified Degrees</p>
        {/* User only degree list */}
    </div>
);

export default App;