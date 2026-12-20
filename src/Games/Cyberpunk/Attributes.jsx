import React, { useState } from 'react';
import { skillGroups } from '../../Content/resume';
import { useMediaQuery } from '../useMediaQuery';

const total = skillGroups.reduce((sum, { items }) => sum + items.length, 0);

// From the top, or the middle of a side, of the center to each attribute, in the order of skillGroups
const LINES = [
    [300, 182, 300, 136],
    [241, 241, 200, 241],
    [359, 241, 400, 241],
    [241, 359, 180, 420],
    [359, 359, 420, 420]
];

const Skills = ({ group }) => (
    <ul className='cp-skills'>
        {group.items.map(({ name, Logo }) => (
            <li key={name} data-skill={name}>
                <span aria-hidden='true'><Logo /></span>
                {name}
            </li>
        ))}
    </ul>
);

// The character screen: five attributes around the level. Choosing one lists its
// skills. Small screens show all five lists instead.
export const Attributes = () => {
    const showTree = useMediaQuery('(min-width: 1025px)');
    const [selected, setSelected] = useState(0);
    const group = skillGroups[selected];

    if (!showTree) {
        return (
            <div className='cp-attribute-list'>
                {skillGroups.map((item) => (
                    <section key={item.title}>
                        <h3>{item.title} <span>{item.items.length}</span></h3>
                        <Skills group={item} />
                    </section>
                ))}
            </div>
        );
    }

    return (
        <div className='cp-attributes'>
            <div className='cp-tree'>
                <svg viewBox='0 0 600 556' aria-hidden='true'>
                    {LINES.map(([x1, y1, x2, y2], i) => (
                        <g key={i} data-on={i === selected}>
                            <path d={`M${x1} ${y1}L${x2} ${y2}`} />
                            <circle cx={x1} cy={y1} r='5' />
                        </g>
                    ))}
                </svg>
                <div className='cp-level' aria-hidden='true'><div><strong>{total}</strong>Skills</div></div>
                {skillGroups.map(({ title, items }, i) => (
                    <button type='button' key={title} className='cp-attribute' aria-pressed={i === selected} onClick={() => setSelected(i)}>
                        <span className='cp-attribute-title'>{title}</span>
                        <strong>{items.length}</strong>
                        <span className='cp-attribute-value'>Value</span>
                    </button>
                ))}
            </div>
            <div className='cp-tooltip' aria-live='polite'>
                <h3>{group.title}</h3>
                <Skills group={group} />
            </div>
        </div>
    );
};
