import React, { createRef, lazy, Suspense } from "react";
import { Routes, Route, useLocation } from 'react-router-dom';
import { MainPage } from './Components';
import { Resume } from './Resume';
import { useGame } from '../Games/GameContext';
import { AnimatePresence, LazyMotion, domAnimation } from 'framer-motion'

// Rarely visited pages load on demand so the main bundle stays smaller
// (PortalMario alone pulls in the Swiper library). Resume stays in the main
// bundle: lazy-loading it saved ~35 KB on the home page but dropped the resume
// page's Lighthouse score from 98 to ~82 when it is opened directly.
const NotFound = lazy(() => import('./NotFound').then(m => ({ default: m.NotFound })));
const PortalMario = lazy(() => import('./PortalMario').then(m => ({ default: m.PortalMario })));

const withSuspense = (element) => <Suspense fallback={null}>{element}</Suspense>;

export const AnimatedRoutes = (props) => {

    // Renders again when the game changes, so the new sections get observed
    useGame();

    const references = [];

    let location = useLocation();

    const newRef = () => {
        let ref = createRef();
        references.push(ref);
        return ref;
    };

    const callback = (sections) => {
        sections.forEach(section => {
            let navLinks = window.document.querySelectorAll('.' + section.target.classList[0] + 'NavLink');
            if (navLinks[0]) {
                navLinks[0].classList.toggle('activeClass', section.isIntersecting);
            }

            navLinks = window.document.querySelectorAll('.' + section.target.classList[0] + 'NavLink-Mobile');
            if (navLinks[0]) {
                navLinks[0].childNodes[0].classList.toggle('activeClassMobileIcon', section.isIntersecting);
                navLinks[0].childNodes[1].classList.toggle('activeClassMobileText', section.isIntersecting);
            }
        })
    }

    const options = {
        threshold: 0.0,
        rootMargin: "-58.99% 0px -41% 0px"
    }

    // LazyMotion with the m.* components loads only the animation features used
    // here, which keeps about 16 KB (gzipped) out of the main bundle.
    return (
        <LazyMotion features={domAnimation}>
            <AnimatePresence initial={false} mode="wait">
                <Routes location={location} key={location.pathname}>
                    <Route path='/' element={<MainPage options={options} callback={callback} ref={[newRef(), newRef(), newRef(), newRef()]} setElementScrollData={props.setElementScrollData} elementScrollData={props.elementScrollData} />} />
                    <Route path='/resume' element={<Resume setViewingResume={props.setViewingResume} />} />
                    <Route path='/portal-mario' element={withSuspense(<PortalMario setViewingResume={props.setViewingResume} />)} />
                    <Route path='*' element={withSuspense(<NotFound setViewingResume={props.setViewingResume} />)} />
                </Routes>
            </AnimatePresence>
        </LazyMotion>
    )
}
