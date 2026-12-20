import React, { useState } from 'react';
import { skillGroups } from '../../Content/resume';
import { skillsByUse } from '../../Content/skillUse';
import { Case, Coin, Tabs } from './Parts';

// The four most used skills are the main weapons: each takes four spaces and one side of
// the direction pad. Logos that are wider than tall take two spaces.
const directions = ['up', 'right', 'down', 'left'];
const wide = ['Git', 'Spring', 'Apache Kafka', 'Unity', 'OpenGL', 'WebGL'];
const all = skillsByUse.map((skill, rank) => ({
    ...skill,
    direction: directions[rank],
    size: directions[rank] ? 'large' : wide.includes(skill.name) ? 'wide' : undefined
}));
const tabs = ['All Skills', ...skillGroups.map(({ title }) => title)];

export const Inventory = () => {
    const [tab, setTab] = useState(0);
    const [selected, setSelected] = useState(all[0].name);

    const items = tab ? all.filter(({ group }) => group === tabs[tab]) : all;
    const current = items.find(({ name }) => name === selected) ?? items[0];

    return (
        <Case
            heading={<Tabs names={tabs} index={tab} onChange={setTab} />}
            corner={<><Coin /> {items.length} <small>{items.length === 1 ? 'Skill' : 'Skills'}</small></>}
        >
            <div className='re-grid-size'>
                <ul className='re-grid'>
                    {items.map(({ name, Logo, size, direction }) => (
                        <li key={name} data-skill={name} data-size={size} data-direction={direction}>
                            <button type='button' aria-pressed={name === current.name} onClick={() => setSelected(name)}>
                                <span aria-hidden='true'><Logo /></span>
                                {name}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
            <div className='re-description' aria-live='polite'>
                <h3>{current.name}</h3>
                <p>{current.group}{current.uses > 0 && ` · Used in ${current.uses} ${current.uses === 1 ? 'project or job' : 'projects and jobs'}`}</p>
            </div>
        </Case>
    );
};
