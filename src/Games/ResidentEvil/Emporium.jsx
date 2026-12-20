import React, { useState } from 'react';
import { flushSync } from 'react-dom';
import { projectGroups } from '../../Content/projects';
import { useMediaQuery } from '../useMediaQuery';
import { Coin, Tabs } from './Parts';
import { Bag, Corner, Crest, Flourish } from './Ornaments';

const all = projectGroups.flatMap(({ title, projects }) => projects.map((project) => ({ ...project, group: title })));
const tabs = ['All', ...projectGroups.map(({ title }) => title)];
const RELEASED = 'Professional Titles'; // these wear a ribbon
const SPACES = 12; // four by three; the rest stay empty

const Scroll = ({ project }) => (
    <div className='re-scroll'>
        <img src={project.image} alt={project.imageAlt} loading='lazy' decoding='async' />
        <ul aria-label='Built with'>
            {project.tags.map(({ text }) => <li key={text}>{text}</li>)}
        </ul>
    </div>
);

const Info = ({ project }) => (
    <div className='re-info'>
        <div className='re-info-name'>
            <h3>{project.title}</h3>
            <span className='re-info-count' aria-hidden='true'><Bag />{project.tags.length}</span>
            <p className='re-info-group'>{project.group}</p>
        </div>
        <p className='re-info-text'>{project.description}</p>
    </div>
);

// The shop: a catalogue on the left and the chosen item on show at the right. On
// small screens the chosen item is shown below its own button.
export const Emporium = React.forwardRef((props, refs) => {
    const sideBySide = useMediaQuery('(min-width: 1025px)');
    const [tab, setTab] = useState(0);
    const [selected, setSelected] = useState(all[0].title);

    const wares = tab ? all.filter(({ group }) => group === tabs[tab]) : all;
    const current = wares.find(({ title }) => title === selected) ?? wares[0];

    const choose = (title, button) => {
        // On small screens the item shown before can be above this one: keep the button in place
        const top = button.getBoundingClientRect().top;
        flushSync(() => setSelected(title));
        window.scrollBy({ top: button.getBoundingClientRect().top - top, behavior: 'instant' });
    };

    return (
        <div className='projects container background-light-grey' ref={refs}>
            <div className='container-inner re-shop'>
                <Corner />
                <Corner />
                <div className='re-shop-title'>
                    <Flourish />
                    <div className='section-title'><h2>Projects</h2></div>
                    <Flourish />
                    <p>Browse today, hire tomorrow!</p>
                </div>
                <p className='re-purse' aria-hidden='true'><Coin /><span>{wares.length} <small>{wares.length === 1 ? 'Project' : 'Projects'}</small></span></p>
                <div className='re-shop-body'>
                    <div className='re-catalogue'>
                        <Tabs names={tabs} index={tab} onChange={setTab} />
                        <ul className='re-wares'>
                            {wares.map((project) => {
                                const { title, image } = project;
                                const active = title === current.title;
                                return (
                                    <React.Fragment key={title}>
                                        <li>
                                            <button type='button' data-active={active}
                                                aria-pressed={active}
                                                aria-controls='re-info'
                                                onClick={(event) => choose(title, event.currentTarget)}>
                                                <span className='re-print'><img src={image} alt='' loading='lazy' decoding='async' /></span>
                                                {project.group === RELEASED && <span className='re-ribbon'>Shipped</span>}
                                                <span className='re-price'><Coin /><span aria-hidden='true'>{title.split(':')[0]}</span><span className='re-full-name'>{title}</span></span>
                                            </button>
                                        </li>
                                        {!sideBySide && active && (
                                            <li className='re-ware-open' id='re-info'>
                                                <Scroll project={project} />
                                                <Info project={project} />
                                            </li>
                                        )}
                                    </React.Fragment>
                                );
                            })}
                            {sideBySide && Array.from({ length: SPACES - wares.length }, (_, i) => (
                                <li key={i} aria-hidden='true'><div className='re-empty'><span className='re-price'><Coin /></span></div></li>
                            ))}
                        </ul>
                        {sideBySide && <div id='re-info' aria-live='polite'><Info project={current} /></div>}
                    </div>
                    {sideBySide && (
                        <div className='re-display'>
                            <Crest />
                            <Scroll key={current.title} project={current} />
                        </div>
                    )}
                </div>
                <div className='re-prompt' aria-hidden='true'>
                    Select a project to inspect.
                    <span>
                        <svg viewBox='0 0 24 24'><circle cx='12' cy='12' r='11' fill='#aeb6b8' /><path d='M7 7l10 10M17 7 7 17' stroke='#22282b' strokeWidth='1.8' /></svg>
                        OK
                    </span>
                </div>
            </div>
        </div>
    );
});
