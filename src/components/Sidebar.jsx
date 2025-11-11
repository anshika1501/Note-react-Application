// src/components/Sidebar.jsx
import React from 'react';

function Sidebar({ isLoggedIn, onToggleLogin, onViewChange, currentView }) {
    const userName = "User";

    return (
        <div className="sidebar">
            <h2 className="sidebar-app-name">Notes Application</h2>

            <div className="profile-section">
                <div className="profile-avatar">
                    {isLoggedIn ? userName[0] : '👤'}
                </div>
                <p className="profile-status">
                    {isLoggedIn ? `Welcome back, ${userName}!` : 'Please log in.'}
                </p>
                <button className="login-button" onClick={onToggleLogin}>
                    {isLoggedIn ? 'Logout' : 'Login'}
                </button>
            </div>

            <div className="sidebar-links">
                <p
                    className={currentView === 'all' ? 'active-link' : ''}
                    onClick={() => onViewChange('all')}
                >
                    All Notes
                </p>
                <p
                    className={currentView === 'archived' ? 'active-link' : ''}
                    onClick={() => onViewChange('archived')}
                >
                    Archived
                </p>
            </div>
        </div>
    );
}

export default Sidebar;
