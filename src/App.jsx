import React, { lazy, Suspense, useState } from "react";
import { Navbar } from './Components/Components'
import { HashRouter as Router } from 'react-router-dom';
import { ScrollToTopButton, AnimatedRoutes } from './Components/Components';
import './App.css';

// Color scheme tester for "npm start"; never part of the production build
const ThemeSwitcher = import.meta.env.DEV
    ? lazy(() => import('./Dev/ThemeSwitcher').then(m => ({ default: m.ThemeSwitcher })))
    : null;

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
            {ThemeSwitcher && <Suspense fallback={null}><ThemeSwitcher /></Suspense>}
        </Router>
    );
}

export default App
