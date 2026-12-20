import React from 'react';

const ticker = 'Heavy Iron Studios // Unreal Engine 5 // C++ // Graphics programming // Ohio, United States // ';

// A conversation: the scanned name over a progress bar, then the answer to pick
export const Greeting = ({ typewriter }) => (
    <>
        <div className='cp-ticker' aria-hidden='true'>
            <div><span>{ticker}</span><span>{ticker}</span></div>
        </div>
        <div className='home-description cp-greeting'>
            <h1 data-text='Hello!'>Hello!</h1>
            <div className='cp-scan' aria-hidden='true'><span /></div>
            <div className='cp-dialogue'>
                <span className='cp-speaker' aria-hidden='true'>Anthony</span>
                <kbd aria-hidden='true'>M</kbd>
                <div className='home-description-typing-info'>
                    <span>I'm a&nbsp;</span>
                    <span>{typewriter}</span>
                </div>
            </div>
        </div>
    </>
);
