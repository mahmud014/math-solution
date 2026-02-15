
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LiveChat from './components/LiveChat';
import Home from './pages/Home';
import Solution from './pages/Solution';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import ClassHub from './pages/ClassHub';
import TopicDetails from './pages/TopicDetails';
import BlogList from './pages/BlogList';
import BlogDetails from './pages/BlogDetails';
import NoticeList from './pages/NoticeList';
import NoticeDetails from './pages/NoticeDetails';
import HelpCenter from './pages/HelpCenter';
import Tutorials from './pages/Tutorials';
import PlatformDocs from './pages/PlatformDocs';
import History from './pages/History';
import ProtectedRoute from './components/ProtectedRoute';
import { LanguageProvider } from './context/LanguageContext';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-slate-50">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/solution" element={<Solution />} />
              <Route path="/blog" element={<BlogList />} />
              <Route path="/blog/:id" element={<BlogDetails />} />
              <Route path="/notice" element={<NoticeList />} />
              <Route path="/notice/:id" element={<NoticeDetails />} />
              <Route path="/help" element={<HelpCenter />} />
              <Route path="/tutorials" element={<Tutorials />} />
              <Route path="/docs" element={<PlatformDocs />} />
              <Route path="/class/:classId" element={<ClassHub />} />
              <Route path="/topic/:classId/:subject/:chapter" element={<TopicDetails />} />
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
                path="/history" 
                element={
                  <ProtectedRoute>
                    <History />
                  </ProtectedRoute>
                } 
              />
            </Routes>
          </main>
          <LiveChat />
          <Footer />
        </div>
      </Router>
    </LanguageProvider>
  );
};

export default App;
