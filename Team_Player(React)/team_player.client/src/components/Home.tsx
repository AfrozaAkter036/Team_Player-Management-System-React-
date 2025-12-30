import React from 'react';

const Home: React.FC = () => {
    return (
        <div className="container mt-1">
            <h1>Welcome to Team Player Management System</h1>
            <p>This app allows you to manage teams and their players.</p>
            <p>Navigate to <a href="/teams">Teams</a> to get started.</p>
        </div>
    );
};

export default Home;