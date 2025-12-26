import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';

// Pages
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Programs from './components/programs/programs';
import Title from './components/Title/Title';
import About from './components/About/About';
import Course from "./components/Course/Course";
import Blog from './components/Blog/Blog';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import VideoPlayer from './components/VideoPlayer/VideoPlayer';
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import Dashboard from './pages/Dashboard/Dashboard';
import AdminPanel from './pages/Admin/AdminPanel';

const HomePage = () => {
  const [playState, setPlayState] = React.useState(false);

  return (
    <div>
      <Navbar/>
      <Hero/>
      <div className='container'>
        <Title subTitle='Our PROGRAM' Title='What We Offer' />
        <Programs/>
        <About setPlayState={setPlayState}/>
        <Title subTitle='Courses We Provide' Title='Eat Clean Train Hard' />
        <Course/>
        <Title subTitle='Our BLOG' Title='Read More About Us' />
        <Blog/>
        <Title subTitle='GET IN TOUCH' Title='Contact Us For Any Query' />
        <Contact/>
        <Footer/>
      </div>
      <VideoPlayer playState={playState} setPlayState={setPlayState}/>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/admin/*" 
            element={
              <ProtectedRoute roles={['admin', 'developer']}>
                <AdminPanel />
              </ProtectedRoute>
            } 
          />
          
          <Route path="/unauthorized" element={<div style={{ textAlign: 'center', padding: '100px 20px' }}><h1>Unauthorized Access</h1><p>You don't have permission to access this page.</p><a href="/">Go Home</a></div>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
};

export default App;
