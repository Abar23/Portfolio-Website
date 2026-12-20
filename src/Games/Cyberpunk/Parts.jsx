import React from 'react';

// Small print that fills the corners of the game's screens. Decoration only.
export const Protocol = () => (
    <div className='cp-protocol' aria-hidden='true'>
        <svg viewBox='0 0 50 22' width='50' height='22'>
            <path d='M0 2h14l6 4h30M0 8h8l6 4h12l6-4h18M0 14h20l6-4h24M0 20h30l6-4h14' fill='none' stroke='currentColor' strokeWidth='2.5' />
        </svg>
        <p>Download or hire this programmer.</p>
    </div>
);

export const SectionTitle = ({ children }) => (
    <div className='section-title cp-title'>
        <h2>{children}</h2>
    </div>
);
