import React from 'react';

// The game's loading screens: a misty scene in black and white with a short caption,
// and the outline of a typewriter that types "Loading...". The scenes are drawn here.

// Repeatable random numbers, so the drawing is the same every time
const createRandom = (seed) => () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
};

// A round tower with a pointed, flared roof: center, width, top of the wall, height of the roof
const tower = (x, width, top, roof) => {
    const half = width / 2;
    return `M${x - half} 900V${top}H${x + half}V900ZM${x - half * 1.45} ${top + 6}Q${x - half * 0.3} ${top - roof * 0.3} ${x - 1.5} ${top - roof}V${top - roof * 1.2}H${x + 1.5}V${top - roof}Q${x + half * 0.3} ${top - roof * 0.3} ${x + half * 1.45} ${top + 6}Z`;
};

// A wall with battlements
const wall = (from, to, top) => {
    let path = `M${from} 900V${top}`;
    for (let x = from; x < to; x += 28) {
        path += `H${Math.min(x + 16, to)}V${top + 12}H${Math.min(x + 28, to)}V${top}`;
    }
    return `${path}V900Z`;
};

// A bare tree: every branch splits into two or three thinner ones
const tree = (x, y, angle, length, width, random) => {
    const branches = [];
    const grow = (x1, y1, direction, size, thickness, depth) => {
        const x2 = x1 + Math.cos(direction) * size;
        const y2 = y1 + Math.sin(direction) * size;
        const bend = (random() - 0.5) * size * 0.35;
        branches.push({ path: `M${x1.toFixed(1)} ${y1.toFixed(1)}Q${((x1 + x2) / 2 + bend).toFixed(1)} ${((y1 + y2) / 2 + bend).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`, width: thickness });
        if (depth) {
            const count = random() > 0.55 ? 3 : 2;
            for (let i = 0; i < count; i++) {
                grow(x2, y2, direction + (random() - 0.5) * 1.5, size * (0.62 + random() * 0.24), thickness * 0.62, depth - 1);
            }
        }
    };
    grow(x, y, angle, length, width, 6);
    return branches;
};

const random = createRandom(77);
const leftTree = tree(-40, 560, -0.62, 250, 26, random);
const rightTree = tree(1400, 900, -1.75, 130, 10, random);
const snow = Array.from({ length: 130 }, () => [random() * 1600, random() * 900, 0.8 + random() * 2.4, 0.2 + random() * 0.6]);
const birds = Array.from({ length: 22 }, () => [840 + random() * 640, 90 + random() * 300, 0.5 + random() * 0.9]);
const pines = Array.from({ length: 46 }, (_, i) => {
    const x = i * 36 + random() * 22;
    const height = 60 + random() * 100;
    const ground = 690 + Math.sin(i / 5) * 26;
    return `M${x} ${ground - height}l${height * 0.1} ${height * 0.34}h-${height * 0.05}l${height * 0.1} ${height * 0.32}h-${height * 0.05}l${height * 0.12} ${height * 0.4}h-${height * 0.46}l${height * 0.12}-${height * 0.4}h-${height * 0.05}l${height * 0.1}-${height * 0.32}h-${height * 0.05}Z`;
}).join('');

const Branches = ({ list }) => list.map(({ path, width }) => <path key={path} d={path} strokeWidth={width} />);

const Castle = () => (
    <>
        <g filter='url(#re-far)' fill='#8f9699'>
            <path d={tower(720, 74, 250, 130) + tower(790, 46, 210, 120) + tower(660, 40, 300, 90) + wall(640, 830, 330)} />
        </g>
        <g filter='url(#re-middle)' fill='#4d5356'>
            <path d={tower(480, 96, 330, 170) + tower(396, 50, 400, 110) + tower(920, 60, 340, 120) + tower(990, 34, 320, 110) + wall(380, 1010, 450)} />
            <path d='M430 470L560 330 690 470V900H430Z' />
        </g>
        <g filter='url(#re-near)' fill='#25292b'>
            <path d={tower(1120, 170, 220, 190) + tower(1040, 44, 400, 120) + tower(1320, 90, 420, 150) + tower(1440, 70, 470, 140) + tower(300, 80, 480, 140) + wall(230, 1600, 560)} />
            <path d={tower(800, 110, 560, 110)} fill='#1b1f21' />
        </g>
        {/* The gate */}
        <g fill='#101314'>
            <path d={wall(560, 700, 640) + wall(900, 1040, 640) + tower(610, 60, 620, 60) + tower(990, 60, 620, 60)} />
            <path d='M690 900V720Q800 610 910 720V900H870V750Q800 670 730 750V900Z' />
        </g>
        <g fill='none' stroke='#0c0e0f' strokeLinecap='round'><Branches list={leftTree} /><Branches list={rightTree} /></g>
    </>
);

const Windmill = () => (
    <>
        <path filter='url(#re-far)' fill='#6d7477' d='M0 560L150 430 260 500 430 330 560 450 700 380 860 520 1060 360 1210 470 1380 340 1600 500V900H0Z' />
        <path filter='url(#re-middle)' fill='#43494c' d='M0 660Q220 560 480 640T980 620T1600 640V900H0Z' />
        <g filter='url(#re-near)' fill='#1c2022'>
            {/* In the middle, so phones show it too */}
            <g transform='translate(330 0)'>
            <path d='M380 900L412 470H508L540 900ZM396 474Q410 400 460 380 510 400 524 474ZM360 640H560V654H360Z' />
            <g transform='rotate(24 460 440)' stroke='#1c2022' strokeWidth='7'>
                {[0, 90, 180, 270].map((angle) => (
                    <path key={angle} transform={`rotate(${angle} 460 440)`} fill='none'
                        d='M460 440V190M460 210h44v180h-44M482 210v180M460 240h44M460 270h44M460 300h44M460 330h44M460 360h44' strokeWidth='4' />
                ))}
            </g>
            </g>
            <path d='M900 900V650L960 590 1020 650V900ZM1080 900V680L1160 610 1240 680V900ZM700 900V700L750 650 800 700V900ZM1000 600V560H1014V620ZM1200 640V590H1216V660Z' />
            <path d={pines} transform='translate(0 60)' />
        </g>
        {birds.map(([x, y, size]) => (
            <path key={`${x}`} transform={`translate(${x} ${y}) scale(${size})`} fill='none' stroke='#14181a' strokeWidth='3' d='M-14-5Q-6-9 0 0 6-9 14-5' />
        ))}
        <g fill='none' stroke='#0c0e0f' strokeLinecap='round'><Branches list={rightTree} /></g>
    </>
);

const half = 'M300 10H196V50H92V12H198M92 50H66L56 62V74H198L182 50M84 22V48M66 84H190L214 108H60V84ZM78 92H180M16 6H60M16 6V50H60M4 14V44H16M4 22H16M4 30H16M4 38H16M60 0V110M40 50V96H60M40 66H60M284 16L270 24V34H284M200 30H270';
const typeBars = Array.from({ length: 23 }, (_, i) => {
    const angle = (28 + i * 5.64) * Math.PI / 180;
    const at = (radius) => `${(300 + Math.cos(angle) * radius).toFixed(1)} ${(22 + Math.sin(angle) * radius).toFixed(1)}`;
    return `M${at(40)}L${at(104)}`;
}).join('');

const TypewriterMachine = () => (
    <svg className='re-machine' viewBox='0 0 600 112' aria-hidden='true'>
        <path d={half} />
        <path d={half} transform='translate(600 0) scale(-1 1)' />
        <path d={typeBars} />
    </svg>
);

export const Loading = ({ leaving }) => (
    <div className='re-loading' role='status'>
        <svg className='re-scene' viewBox='0 0 1600 900' preserveAspectRatio='xMidYMid slice' aria-hidden='true'>
            <defs>
                <radialGradient id='re-fog' cx='0.47' cy='0.34' r='0.75'>
                    <stop offset='0' stopColor='#b4babc' />
                    <stop offset='0.4' stopColor='#757c7f' />
                    <stop offset='1' stopColor='#202426' />
                </radialGradient>
                <linearGradient id='re-fade' x2='0' y2='1'>
                    <stop offset='0.4' stopColor='#050606' stopOpacity='0' />
                    <stop offset='0.86' stopColor='#050606' />
                </linearGradient>
                {/* Mist thickens toward the ground: each layer is blurred and faded a little */}
                <filter id='re-far' x='-5%' y='-5%' width='110%' height='110%'><feGaussianBlur stdDeviation='3.5' /></filter>
                <filter id='re-middle' x='-5%' y='-5%' width='110%' height='110%'><feGaussianBlur stdDeviation='1.8' /></filter>
                <filter id='re-near' x='-5%' y='-5%' width='110%' height='110%'><feGaussianBlur stdDeviation='0.8' /></filter>
                <filter id='re-clouds' x='0' y='0' width='100%' height='100%'>
                    <feTurbulence type='fractalNoise' baseFrequency='0.0022 0.006' numOctaves='5' seed='12' />
                    <feColorMatrix values='0 0 0 0 0.06  0 0 0 0 0.07  0 0 0 0 0.08  2.4 0 0 0 -0.85' />
                </filter>
            </defs>
            <rect width='1600' height='900' fill='url(#re-fog)' />
            <rect width='1600' height='900' filter='url(#re-clouds)' />
            {leaving ? <Windmill /> : <Castle />}
            <rect width='1600' height='900' fill='url(#re-fade)' />
            <g className='re-snow' fill='#e8ecec'>
                {snow.map(([x, y, size, opacity]) => <ellipse key={x} cx={x} cy={y} rx={size * 1.5} ry={size} opacity={opacity} />)}
            </g>
        </svg>
        <p className='re-caption'>{leaving ? 'Leaving Village' : 'Entering Village'}</p>
        <div className='re-typing'>
            <TypewriterMachine />
            <p><span>Loading...</span></p>
        </div>
    </div>
);
