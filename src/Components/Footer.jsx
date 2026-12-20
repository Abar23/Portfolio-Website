import React from 'react';
import { useGame } from '../Games/GameContext';
import '../Styles/Footer.css';

export const Footer = () => {
    const { slots } = useGame();

    return (
        <div className='container background-light-grey'>
            <div className='footer-container-inner'>
                <div className='footer'>
                    <p>Anthony Bartholomew - Game, Graphics, and Full Stack Programmer</p>
                    {slots.credit && <p className='game-credit'>{slots.credit}</p>}
                </div>
            </div>
        </div>
    )
}
