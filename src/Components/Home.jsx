import React, { useSyncExternalStore } from 'react'
import Typewriter from 'typewriter-effect';
import Images from '../Constants/Images';
import { Parallax } from 'react-parallax';
import '../Styles/Home.css';

const isSmallScreen = () => window.matchMedia('(max-width: 768px)').matches;

// Portrait screens only show the middle of the photo, so they get a smaller
// cropped file. Keep this query in step with the preloads in index.html.
const portraitQuery = window.matchMedia('(max-aspect-ratio: 3/4)');
const isPortrait = () => portraitQuery.matches;
const subscribeToPortrait = (onChange) => {
    portraitQuery.addEventListener('change', onChange);
    return () => portraitQuery.removeEventListener('change', onChange);
};

// Lighter parallax on small screens, none when the user prefers reduced motion.
const getParallaxStrength = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return 0;
    }
    return isSmallScreen() ? 120 : 250;
};

// At the top of the page react-parallax has already moved the photo up, because
// the hero starts below the header. Lowering the photo by the same amount stops
// the background showing underneath it.
const getPhotoOffset = () => {
    const header = document.querySelector('.navbar-header');
    return header ? getParallaxStrength() * header.offsetHeight / window.innerHeight : 0;
};
const subscribeToResize = (onChange) => {
    window.addEventListener('resize', onChange);
    return () => window.removeEventListener('resize', onChange);
};

export const Home = React.forwardRef((props, refs) => {
    const portrait = useSyncExternalStore(subscribeToPortrait, isPortrait);
    const photoOffset = useSyncExternalStore(subscribeToResize, getPhotoOffset);
    const strength = getParallaxStrength();

    return (
        <div className='home container' ref={refs}>
            {/* The key remounts it when the strength changes; it would keep the old position until the next scroll */}
            <Parallax   key={strength}
                        bgImage={portrait ? Images.ProfessionalPhotoPortrait : Images.ProfessionalPhoto}
                        strength={strength}
                        bgImageStyle={{
                            position: 'absolute',
                            top: photoOffset,
                            maxHeight: '100%',
                            // maxHeight alone leaves the photo too narrow on wide, short screens
                            minWidth: '100%',
                            objectFit: 'cover'
                        }}>
                <div className='container-inner home-content'>
                    <div className='home-description'>
                        <h1>Hello!</h1>
                        <div className='home-description-typing-info'>
                            <span>I'm a&nbsp;</span>
                            <span>
                                <Typewriter
                                    options={{
                                        strings: ['Graphics Programmer.', 
                                                'Game Developer.',
                                                'Full Stack Developer.'],
                                        // thin bar on phones; the block cursor is too heavy at that size
                                        cursor: isSmallScreen() ? '|' : ' \u2588',
                                        autoStart: true,
                                        loop: true,
                                        delay: 80
                                    }}
                                />
                            </span>
                        </div>
                    </div>
                </div>
            </Parallax>
        </div>
    )
})