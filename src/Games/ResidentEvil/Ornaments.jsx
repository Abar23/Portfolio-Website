import React from 'react';

// Decoration of the shop, all drawn here: engraved lines, a crest and gilded leaves

export const Flourish = () => (
    <svg className='re-flourish' viewBox='0 0 110 50' aria-hidden='true'>
        <path d='M108 30C84 44 56 40 40 26 28 15 14 14 8 22c-5 7 2 15 10 12 7-3 5-12-2-11M93 36C70 35 58 10 36 8 22 7 14 12 11 19M71 38.5C50 48 26 46 18 40M84 37.7c8-10 2-22-10-20-9 2-9 13 0 13 6 0 7-7 2-8M60 36.7C44 35 40 20 26 20' />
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

// Everything grows out of the corner and stays joined to it. This is the upright
// half; the other one is its mirror image over the diagonal.
const SCROLLS = [
    // From the corner up into a spiral
    'M12 188C30 160 20 130 20 104 20 84 34 72 50 72 68 72 78 86 76 100 74 114 60 120 50 114 40 108 42 94 52 94',
    // From that stem up along the bar, into a small curl
    'M20 108C18 70 22 44 38 44 51 44 53 58 43 59',
    // From the stem in the diagonal to the bottom of the spiral
    'M40 160C46 146 42 128 53 115.5'
];
const DIAGONAL = 'M12 188L62 138';

// x, y, angle, size; each one has its root on a stem or on the end of the bar
const LEAVES = [[22, 137, 48, 0.5], [66, 76, 52, 0.5], [24, 56, 24, 0.5], [12.5, 46, 26, 0.75]];
const BEADS = [[52, 94], [43, 59]];

const CornerHalf = () => (
    <>
        <path className='re-bar' d='M10 44H15V190H10Z' />
        {SCROLLS.map((d) => <path key={d} className='re-rib' d={d} />)}
        {SCROLLS.map((d) => <path key={d} className='re-rib-light' d={d} />)}
        {LEAVES.map(([x, y, angle, size]) => <Acanthus key={`${x} ${y}`} x={x} y={y} angle={angle} size={size} />)}
        {BEADS.map(([x, y]) => <circle key={x} className='re-bead' cx={x} cy={y} r='3.6' />)}
    </>
);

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
        <CornerHalf />
        <g transform='matrix(0 -1 -1 0 200 200)'><CornerHalf /></g>
        <path className='re-rib' d={DIAGONAL} />
        <path className='re-rib-light' d={DIAGONAL} />
        <Acanthus x={60} y={140} angle={45} size={0.8} />
        <circle className='re-boss' cx='12.5' cy='187.5' r='8' />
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
    { count: 11, from: 168, to: 78, width: 9.5, start: -52, end: -108 },
    { count: 10, from: 124, to: 60, width: 9.5, start: -49, end: -112 },
    { count: 9, from: 86, to: 44, width: 9, start: -45, end: -116 },
    { count: 7, from: 54, to: 32, width: 8, start: -40, end: -122 }
];

// Every line starts on the crown, the shield or another line
const MANTLING = [
    // Leaves beside the crown
    'M180 124C166 100 140 98 138 113M160 106C156 92 144 88 137 95',
    // Beasts holding the shield, as scrollwork
    'M140 236C112 226 86 238 84 262 84 280 104 286 110 272 112 262 100 258 98 266M84 262C68 258 58 270 64 282M92 242C82 230 68 234 66 244M106 278C86 300 88 326 112 336 130 340 138 322 124 316 114 314 112 324 118 326M92 304C72 304 66 318 74 328M94 326C82 336 86 350 98 352M120 338C118 352 130 362 146 364.5M164 302C150 294 136 304 133 324M146 262C126 256 116 268 122 279',
    'M64 282C54 296 60 310 72 313M112 336C96 352 70 350 62 338 56 326 70 318 76 328'
];

const Half = () => (
    <>
        {ROWS.flatMap(({ count, from, to, width, start, end }) => Array.from({ length: count }, (_, i) => {
            const t = i / (count - 1);
            const length = from + (to - from) * t;
            return (
                <g key={`${from} ${i}`} transform={`translate(${174 - 26 * t} ${152 + 48 * t}) rotate(${start + (end - start) * t})`}>
                    <path className='re-feather' d={feather(length, width)} />
                    <path className='re-barb' d={shaft(length, width)} />
                </g>
            );
        }))}
        {/* Antler, tapering to its points */}
        <path className='re-ink' d='M187 110V100C181 86 165 79 159 63 153 46 160 28 149 6 165 26 161 45 167 58 173 70 188 79 193 100V110ZM162 64C148 58 141 44 142 28 147 43 154 50 162 54ZM158 38C149 31 146 21 147 12 151 22 154 27 159 30ZM172 72C181 59 176 44 182 28 186 46 184 62 178 76Z' />
        {MANTLING.map((d) => <path key={d} strokeWidth='2.6' d={d} />)}
    </>
);

// Wings, antlers and a crowned shield with the initials, over three lines of script
export const Crest = () => (
    <svg className='re-crest' viewBox='0 0 400 500' aria-hidden='true'>
        <Half />
        <g transform='translate(400 0) scale(-1 1)'><Half /></g>
        {/* Crown */}
        <path className='re-ink' transform='translate(200 118) scale(1.15) translate(-200 -168)' d='M180 182H220V192H180ZM198 158V150H195V147H198V144H202V147H205V150H202V158Z' />
        <path className='re-ink' transform='translate(200 118) scale(1.15) translate(-200 -168)' fillRule='evenodd' d='M181 183C174 168 178 158 188 160 190 154 196 152 200 156 204 152 210 154 212 160 222 158 226 168 219 183ZM186 179H192C186 172 186 166 189 164 181 163 181 171 186 179ZM196 179H204C206 170 204 163 200 161 196 163 194 170 196 179ZM208 179H214C219 171 219 163 211 164 214 166 214 172 208 179Z' />
        <path className='re-shield' d='M200 146C240 146 264 172 264 214 264 268 236 308 200 334 164 308 136 268 136 214 136 172 160 146 200 146ZM200 155C234 155 255 178 255 214 255 262 231 298 200 323 169 298 145 262 145 214 145 178 166 155 200 155Z' />
        <path strokeWidth='2.5' d='M112 352q88 40 176 0v24q-88 40-176 0zM112 352l-22 20 22 4M288 352l22 20-22 4' />
        <text className='re-initials' x='200' y='252' textAnchor='middle'>AB</text>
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
