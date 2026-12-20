import React from 'react'
import { aboutText } from '../Content/about';
import { useGame } from '../Games/GameContext';
import '../Styles/About.css';

export const About = React.forwardRef((props, refs) => {
    const { slots } = useGame();

    if (slots.About) {
        return <slots.About ref={refs} />;
    }

    return (
        <div className='about container background-light-black' ref={refs}>
            <div className='container-inner about-container-inner-border-style'>
                <div className='section-title'>
                    <h2>About Me</h2>
                </div>
                <div className='contact-description'>
                    <p>{aboutText}</p>
                    <br/>
                </div>
            </div>
        </div>
    )
})