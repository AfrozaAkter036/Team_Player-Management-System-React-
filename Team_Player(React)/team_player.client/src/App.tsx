import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavMenu from './components/NavMenu';
import Home from './components/Home';
import Teams from './components/Teams';
import TeamForm from './components/TeamForm';

const App: React.FC = () => {
    return (
        <Router>
            <NavMenu />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/teams" element={<Teams />} />
                <Route path="/teams/create" element={<TeamForm />} />
                <Route path="/teams/edit/:id" element={<TeamForm />} />
            </Routes>
        </Router>
    );
};

export default App;