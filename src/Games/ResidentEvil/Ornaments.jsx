import React from 'react';

// Decoration of the shop, all drawn here: engraved lines, a crest and gilded leaves

export const Flourish = () => (
    <svg className='re-flourish' viewBox='0 0 110 50' aria-hidden='true'>
        <path d='M108 30C84 44 56 40 40 26 28 15 14 14 8 22c-5 7 2 15 10 12 7-3 5-12-2-11M96 32C70 32 58 10 36 8 22 7 14 12 12 16M70 37C50 48 26 46 18 40M84 35c8-10 2-22-10-20-9 2-9 13 0 13 6 0 7-7 2-8M60 34C44 34 40 20 26 20' />
    </svg>
);

const round = (number) => Math.round(number * 10) / 10;

// ---------- The corners: dark bronze, with light only on the edges ----------

// An acanthus leaf: fingers that spread from 0,0 and curl over at the tip
const FINGERS = [[-74, 22], [74, 22], [-48, 31], [48, 31], [-24, 40], [24, 40], [0, 46]];
const finger = (length, curl) => {
    const tip = length * 0.16 * curl;
    return {
        shape: `M-3 0C${round(-length * 0.16)} ${round(-length * 0.4)} ${round(-length * 0.12)} ${round(-length * 0.8)} ${round(tip)} ${-length}C${round(tip * 2.4)} ${round(-length * 0.98)} ${round(tip * 2.2)} ${round(-length * 0.82)} ${round(tip * 1.2)} ${round(-length * 0.84)}C${round(length * 0.14)} ${round(-length * 0.6)} ${round(length * 0.1)} ${round(-length * 0.25)} 3 0Z`,
        light: `M0 ${round(-length * 0.3)}C${round(-length * 0.07)} ${round(-length * 0.55)} ${round(-length * 0.05)} ${round(-length * 0.8)} ${round(tip)} ${round(-length * 0.97)}`
    };
};

const Acanthus = ({ x, y, angle, size }) => (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`}>
        {FINGERS.map(([turn, length]) => {
            const { shape, light } = finger(length, turn < 0 ? -1 : 1);
            return (
                <g key={turn} transform={`rotate(${turn})`}>
                    <path className='re-leaf' d={shape} />
                    <path className='re-glint' d={light} />
                </g>
            );
        })}
    </g>
);

const SCROLLS = [
    // Ribs that fan out of the corner
    'M10 190C22 150 26 128 20 96', 'M10 190C32 156 44 140 46 116', 'M10 190C40 164 62 152 84 132', 'M10 190C46 174 70 166 92 162', 'M10 190C50 184 76 184 108 182',
    // Spirals
    'M20 96C22 70 52 64 62 84 70 102 50 118 38 106 30 96 42 86 50 93', 'M92 162C84 136 106 118 124 130 140 142 128 164 112 156 102 148 110 136 119 141',
    'M18 92C6 74 10 52 22 44', 'M108 182C130 194 148 190 160 180', 'M62 84C72 76 80 84 76 92', 'M124 130C122 118 112 112 106 118'
];

// x, y, angle, size
const LEAVES = [
    [22, 46, 14, 0.82], [14, 20, -6, 0.42], [36, 72, 62, 0.46],
    [158, 182, 76, 0.82], [184, 188, 96, 0.42], [132, 170, 28, 0.46],
    [84, 114, 44, 0.86], [26, 128, 30, 0.5], [76, 176, 60, 0.5]
];
const BEADS = [[50, 92], [119, 141], [76, 92], [106, 118], [16, 8], [194, 188]];

export const Corner = () => (
    <svg className='re-corner' viewBox='0 0 200 200' aria-hidden='true'>
        <defs>
            <linearGradient id='re-bronze' gradientUnits='userSpaceOnUse' x1='0' y1='0' x2='0' y2='-46'>
                <stop offset='0' stopColor='#120a05' />
                <stop offset='0.5' stopColor='#3d2712' />
                <stop offset='0.8' stopColor='#86592a' />
                <stop offset='1' stopColor='#e0ab68' />
            </linearGradient>
            <linearGradient id='re-bar' x1='0' y1='0' x2='1' y2='1'>
                <stop offset='0' stopColor='#f0c490' />
                <stop offset='0.4' stopColor='#6d4420' />
                <stop offset='0.8' stopColor='#2a180b' />
                <stop offset='1' stopColor='#c98f55' />
            </linearGradient>
        </defs>
        <path className='re-bar' d='M4 24H9V191H176V196H4Z' />
        {SCROLLS.map((d) => <path key={d} className='re-rib' d={d} />)}
        {SCROLLS.map((d) => <path key={d} className='re-rib-light' d={d} />)}
        {LEAVES.map(([x, y, angle, size]) => <Acanthus key={`${x} ${y}`} x={x} y={y} angle={angle} size={size} />)}
        {BEADS.map(([x, y]) => <circle key={x} className='re-bead' cx={x} cy={y} r='2.6' />)}
    </svg>
);

// ---------- The crest: copper ink on the cloth ----------

// A filled feather, with its shaft and barbs left out of the ink
const feather = (length, width) => `M0 0C${-width} ${round(-length * 0.3)} ${-width} ${round(-length * 0.88)} 0 ${-length} ${width} ${round(-length * 0.88)} ${width} ${round(-length * 0.3)} 0 0Z`;
const shaft = (length, width) => {
    let path = `M0 0V${round(-length * 0.9)}`;
    for (let at = 14; at < length * 0.88; at += 9) {
        path += `M${round(-width * 0.8)} ${round(-at - width * 0.7)}L0 ${-at} ${round(width * 0.8)} ${round(-at - width * 0.7)}`;
    }
    return path;
};

// From the longest row to the shortest one on top
const ROWS = [
    { count: 11, from: 150, to: 66, width: 9.5, start: -52, end: -108 },
    { count: 10, from: 108, to: 48, width: 9.5, start: -49, end: -112 },
    { count: 9, from: 72, to: 34, width: 9, start: -45, end: -116 },
    { count: 7, from: 42, to: 22, width: 8, start: -40, end: -122 }
];

const MANTLING = [
    // Leaves around the crown
    'M170 118C150 96 126 104 122 124 120 140 138 146 142 134 144 126 136 122 132 127M122 124C110 120 104 130 108 138M128 110C120 100 110 104 110 112M146 102C142 90 130 90 128 98M162 108C162 94 152 90 146 94',
    'M134 152C118 158 116 178 130 184 142 186 146 172 136 170M130 184C124 196 132 208 144 204',
    // Beasts holding the shield, as scrollwork
    'M138 236C112 226 86 238 84 262 84 280 104 286 110 272 112 262 100 258 98 266M84 262C68 258 58 270 64 282M92 242C82 230 68 234 66 244M112 230C106 216 92 216 88 226M106 278C86 300 88 326 112 336 130 340 138 322 124 316 114 314 112 324 118 326M88 304C72 304 66 318 74 328M94 326C82 336 86 350 98 352M120 338C118 352 130 360 140 354M130 300C112 294 104 306 110 314M140 262C126 258 118 268 122 278',
    'M66 284C56 296 60 310 70 312M110 338C96 352 70 350 62 338 56 326 70 318 76 328'
];

const Half = () => (
    <>
        {ROWS.flatMap(({ count, from, to, width, start, end }) => Array.from({ length: count }, (_, i) => {
            const t = i / (count - 1);
            const length = from + (to - from) * t;
            return (
                <g key={`${from} ${i}`} transform={`translate(${148 - 4 * t} ${146 + 44 * t}) rotate(${start + (end - start) * t})`}>
                    <path className='re-feather' d={feather(length, width)} />
                    <path className='re-barb' d={shaft(length, width)} />
                </g>
            );
        }))}
        {/* Antler, tapering to its points */}
        <path className='re-ink' d='M187 100C181 86 165 79 159 63 153 46 160 28 149 6 165 26 161 45 167 58 173 70 188 79 193 100ZM162 64C148 58 141 44 142 28 147 43 154 50 162 54ZM158 38C149 31 146 21 147 12 151 22 154 27 159 30ZM172 72C181 59 176 44 182 28 186 46 184 62 178 76Z' />
        {MANTLING.map((d) => <path key={d} strokeWidth='2.6' d={d} />)}
    </>
);

// Wings, antlers and a crowned shield with the initials, over three lines of script
export const Crest = () => (
    <svg className='re-crest' viewBox='0 0 400 500' aria-hidden='true'>
        <Half />
        <g transform='translate(400 0) scale(-1 1)'><Half /></g>
        {/* Crown */}
        <path className='re-ink' transform='translate(200 118) scale(1.15) translate(-200 -168)' fillRule='evenodd' d='M180 186H220V192H180ZM181 183C174 168 178 158 188 160 190 154 196 152 200 156 204 152 210 154 212 160 222 158 226 168 219 183ZM186 179H192C186 172 186 166 189 164 181 163 181 171 186 179ZM196 179H204C206 170 204 163 200 161 196 163 194 170 196 179ZM208 179H214C219 171 219 163 211 164 214 166 214 172 208 179ZM198 154V150H195V147H198V144H202V147H205V150H202V154Z' />
        <path strokeWidth='3' d='M200 200C236 200 252 224 252 256 252 292 228 314 200 330 172 314 148 292 148 256 148 224 164 200 200 200ZM200 208C230 208 243 228 243 256 243 286 224 306 200 320 176 306 157 286 157 256 157 228 170 208 200 208Z' />
        <path strokeWidth='2.5' d='M112 352q88 40 176 0v24q-88 40-176 0zM112 352l-22 20 22 4M288 352l22 20-22 4' />
        <text className='re-initials' x='200' y='276' textAnchor='middle'>AB</text>
        <text className='re-script' x='200' y='428' textAnchor='middle'>The Right Honourable</text>
        <text className='re-black-letter' x='200' y='453' textAnchor='middle'>~ Programmer ~</text>
        <text className='re-signature' x='200' y='490' textAnchor='middle'>Anthony Bartholomew</text>
    </svg>
);

export const Bag = () => (
    <svg className='re-bag' viewBox='0 0 24 20' aria-hidden='true'>
        <path d='M8 5V2h8v3h7v13H1V5zM10 5h4V4h-4z' />
    </svg>
);
