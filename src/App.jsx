import React, { useState } from "react";
import { Navbar } from './Components/Components'
import { HashRouter as Router } from 'react-router-dom';
import { ScrollToTopButton, AnimatedRoutes } from './Components/Components';
import './App.css';
import './Styles/GameJam.css';

function App() {
    const [viewingResume, setViewingResume] = useState(false);

    const [elementScrollData, setElementScrollData] = useState({ element: null });

    return (
        <Router>
            <Navbar viewingResume={viewingResume} setViewingResume={setViewingResume} setElementScrollData={setElementScrollData} />
            <main className="background-light-grey">
                <AnimatedRoutes setViewingResume={setViewingResume} setElementScrollData={setElementScrollData} elementScrollData={elementScrollData} />
            </main>
            <ScrollToTopButton />
        </Router>
    );
}

export default App
