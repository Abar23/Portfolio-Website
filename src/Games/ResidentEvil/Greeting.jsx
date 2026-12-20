import React from 'react';
import hello from './hello.svg';

// The title, then a subtitle, as while playing
export const Greeting = ({ typewriter }) => (
    <div className='home-description re-greeting'>
        <h1><img src={hello} alt='Hello!' width='556' height='262' /></h1>
        <div className='home-description-typing-info'>
            <span>I'm a&nbsp;</span>
            <span>{typewriter}</span>
        </div>
    </div>
);
