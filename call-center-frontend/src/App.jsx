import './App.css';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/agent/Dashboard';
import { Routes, Route } from 'react-router-dom';
import PrivateRoute from './components/PrivateRoute'; // Assure-toi du bon chemin
import Calls from './pages/agent/calls'
import Ticket from './pages/agent/Ticket'
import Unauthorized from './pages/Unauthorized'
import CallsSupervisseur from './pages/superviseur/calls'
import TicketsSupervisseur from './pages/superviseur/Ticket'
import DashboardSupervisseur from './pages/superviseur/Dashboard'
import Agent from './pages/superviseur/Agent'
import NotificationAgent from './pages/agent/notification'
import NotificationSup from './pages/superviseur/notfication'
import ProfileAgent from './pages/agent/Profile'
import ProfileSup from './pages/superviseur/Profile'


function App() {
  return (
    <Routes>
      <Route 
        path="/" 
        element={
          <PrivateRoute allowedRoles={['agent']}>
            <Dashboard />
          </PrivateRoute>
        } 
      />
      <Route 
        path="/mycall" 
        element={
          <PrivateRoute allowedRoles={['agent']}>
            <Calls />
          </PrivateRoute>
        } 
      />
      <Route 
        path="/my-tickets" 
        element={
          <PrivateRoute allowedRoles={['agent']}>
            <Ticket />
          </PrivateRoute>
        } 
      />
       <Route 
        path="/supperviseur/calls" 
        element={
          <PrivateRoute allowedRoles={['superviseur']}>
            <CallsSupervisseur />
          </PrivateRoute>
        } 
      />
       <Route 
        path="/supperviseur/tickets" 
        element={
          <PrivateRoute allowedRoles={['superviseur']}>
            <TicketsSupervisseur />
          </PrivateRoute>
        } 
      />
      <Route 
        path="/supperviseur/dashboard" 
        element={
          <PrivateRoute allowedRoles={['superviseur']}>
            <DashboardSupervisseur />
          </PrivateRoute>
        } 
      />
       <Route 
        path="/supperviseur/Agents" 
        element={
          <PrivateRoute allowedRoles={['superviseur']}>
            <Agent />
          </PrivateRoute>
        } 
      />
      <Route 
        path="notifications" 
        element={
          <PrivateRoute >
            <NotificationAgent />
          </PrivateRoute>
        } 
      />

       <Route 
        path="/supperviseur/notifications" 
        element={
          <PrivateRoute >
            <NotificationSup />
          </PrivateRoute>
        } 
      />

      <Route 
        path="profile-superviseur" 
        element={
          <PrivateRoute allowedRoles={['superviseur']} >
            <ProfileSup />
          </PrivateRoute>
        } 
      />

      <Route 
        path="profile-agent" 
        element={
          <PrivateRoute allowedRoles={['agent']}>
            <ProfileAgent />
          </PrivateRoute>
        } 
      />

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/unauthorized" element={<Unauthorized />} />
    </Routes>
  );
}

export default App;
