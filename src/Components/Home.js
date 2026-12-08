import React from 'react'
import Typewriter from 'typewriter-effect';
import Images from '../Constants/Images';
import { Parallax } from 'react-parallax';
import '../Styles/Home.css';

const isSmallScreen = () => window.matchMedia('(max-width: 768px)').matches;

// Lighter parallax on small screens, none when the user prefers reduced motion.
const getParallaxStrength = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return 0;
    }
    return isSmallScreen() ? 120 : 250;
};

export const Home = React.forwardRef((props, refs) => {

    return (
        <div className='home container' ref={refs}>
            <Parallax   bgImage={Images.ProfessionalPhoto}
                        strength={getParallaxStrength()}
                        bgImageStyle={{
                            position: 'absolute',
                            maxHeight: '100%',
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