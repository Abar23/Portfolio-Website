import React, { useEffect } from 'react';
import { FaDice } from 'react-icons/fa';
import { useGame } from './GameContext';

export const RandomGameButton = () => {
    const { hasOtherGames, playRandom } = useGame();

    return hasOtherGames && (
        <button type='button' className='game-random' onClick={playRandom} title='Switch to a random game theme'>
            <FaDice aria-hidden='true' />
            <span>Random game</span>
        </button>
    );
};

// Back to the main design; Escape does the same
export const ExitGameButton = () => {
    const { game, exitGame } = useGame();

    useEffect(() => {
        if (!game) {
            return undefined;
        }
        const onKeyDown = (event) => {
            if (event.key === 'Escape' && !event.defaultPrevented) {
                exitGame();
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [game, exitGame]);

    return game && (
        <button type='button' className='game-exit' onClick={exitGame} aria-label='Exit the game theme'>
            <kbd>Esc</kbd>
            <span>Close</span>
        </button>
    );
};

// The buttons that games show around their menu tabs. They open the section before or
// after the current one, by following its link, and continue at the other end.
export const NavKey = ({ side }) => {
    const { slots } = useGame();
    if (!slots.navKeys) return null;

    const move = () => {
        const items = [...window.document.querySelectorAll('.navbar-links li')];
        const current = Math.max(items.findIndex((item) => item.classList.contains('activeClass')), 0);
        const next = (current + (side ? 1 : -1) + items.length) % items.length;
        items[next].querySelector('a').click();
    };

    return (
        <button type='button' className='nav-key' aria-label={side ? 'Next section' : 'Previous section'} onClick={move}>
            {slots.navKeys[side]}
        </button>
    );
};
