import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import UsersManagement from './UsersManagement';
import CoursesManagement from './CoursesManagement';
import EnrollmentsManagement from './EnrollmentsManagement';
import ContentManagement from './ContentManagement';
import './AdminPanel.css';

const AdminPanel = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('users');

  const tabs = [
    { id: 'users', label: 'Users', icon: '👥' },
    { id: 'courses', label: 'Courses', icon: '📚' },
    { id: 'enrollments', label: 'Enrollments', icon: '📝' },
    { id: 'content', label: 'Website Content', icon: '🎨' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'users':
        return <UsersManagement />;
      case 'courses':
        return <CoursesManagement />;
      case 'enrollments':
        return <EnrollmentsManagement />;
      case 'content':
        return <ContentManagement />;
      default:
        return <UsersManagement />;
    }
  };

  return (
    <div className="admin-panel">
      <div className="admin-sidebar">
        <div className="admin-header">
          <h2>Admin Panel</h2>
          <p className="user-role">{user?.role}</p>
        </div>

        <nav className="admin-nav">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="icon">{tab.icon}</span>
              <span className="label">{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="admin-footer">
          <a href="/dashboard" className="back-link">← Back to Dashboard</a>
        </div>
      </div>

      <div className="admin-content">
        {renderContent()}
      </div>
    </div>
  );
};

export default AdminPanel;
