import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Register from '../pages/Register';
import Login from '../pages/Login';
import Dashboard from '../pages/Dashboard';
import Home from '../pages/Home';
import ProtectedRoute from '../components/ProtectedRoute';
import ProjectDetails from '../pages/ProjectDetails';

function App() {
  return (
    <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/register" element={<Register/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/dashboard" element={<ProtectedRoute element={<Dashboard />} />} />
          <Route path="/projects/:projectId" element={<ProtectedRoute element={<ProjectDetails />} />} />
        </Routes>
    </BrowserRouter>
  );
}

export default App
