import React from 'react';

const Health = () => <div className='re-health' aria-hidden='true'><span /></div>;

export const Coin = () => (
    <svg className='re-coin' viewBox='0 0 24 24' aria-hidden='true'>
        <circle cx='12' cy='12' r='11' fill='#8d8f8c' />
        <circle cx='12' cy='12' r='8.6' fill='none' stroke='#43474a' strokeWidth='1' />
        <path d='M12 5.5l1.7 4.6 4.8.2-3.8 3 1.3 4.7-4-2.7-4 2.7 1.3-4.7-3.8-3 4.8-.2z' fill='#43474a' />
    </svg>
);

// One name at a time between two buttons, with a dot for each
export const Tabs = ({ names, index, onChange, children }) => {
    const move = (step) => onChange((index + step + names.length) % names.length);

    return (
        <div className='re-tabs'>
            <button type='button' aria-label='Previous category' onClick={() => move(-1)}><b>L1</b><i /></button>
            <div>
                <p className='re-tab' aria-live='polite'>{names[index]}</p>
                <p className='re-dots' aria-hidden='true'>
                    {names.map((name, i) => <span key={name} data-on={i === index} />)}
                </p>
                {children}
            </div>
            <button type='button' aria-label='Next category' onClick={() => move(1)}><i /><b>R1</b></button>
        </div>
    );
};

// The case that holds everything: handle and locks on top, health on the left
export const Case = ({ heading, corner, children }) => (
    <div className='re-case'>
        <svg className='re-handle' viewBox='0 0 700 60' aria-hidden='true'>
            <path d='M262 54h56M382 54h56M286 52l8-28q3-8 14-10 42-8 84 0 11 2 14 10l8 28M294 52l7-24q2-6 11-7 38-7 76 0 9 1 11 7l7 24' />
            <path d='M70 54h76M84 54v-6h16v6M108 54v-8h30v8M554 54h76M600 54v-6h16v6M562 54v-8h30v8' />
        </svg>
        <div className='re-case-top'>
            <Health />
            {heading}
            <p className='re-case-corner'>{corner}</p>
        </div>
        {children}
    </div>
);
