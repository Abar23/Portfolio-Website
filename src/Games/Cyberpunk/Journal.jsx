import React, { useState } from 'react';
import { projectGroups } from '../../Content/projects';
import { useMediaQuery } from '../useMediaQuery';
import { Protocol, SectionTitle } from './Parts';

const firstTitle = projectGroups[0].projects[0].title;
const engineOf = ({ tags }) => (tags.find(({ kind }) => kind === 'engine') ?? tags[0]).text;

const Details = ({ project, id }) => (
    <article className='cp-job-details' id={id} aria-label={project.title}>
        <h3>{project.title}</h3>
        <div className='cp-job-image'>
            <img src={project.image} alt={project.imageAlt} loading='lazy' decoding='async' />
        </div>
        <ul className='cp-objectives' aria-label='Built with'>
            {project.tags.map(({ text }) => <li key={text}>{text}</li>)}
        </ul>
        <p className='cp-text'>{project.description}</p>
    </article>
);

// The jobs on the left and the chosen one on the right. On small screens each job
// opens below its own button, and several can be open.
export const Journal = React.forwardRef((props, refs) => {
    const sideBySide = useMediaQuery('(min-width: 1025px)');
    const [selected, setSelected] = useState(firstTitle);
    const [opened, setOpened] = useState([firstTitle]);
    const [closedGroups, setClosedGroups] = useState([]);

    const toggle = (list, item) => list.includes(item) ? list.filter((other) => other !== item) : [...list, item];

    const choose = (title) => {
        setSelected(title);
        setOpened((list) => toggle(list, title));
    };

    // Up and down move between the jobs, as in the game
    const onKeyDown = (event) => {
        const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
        const buttons = [...event.currentTarget.querySelectorAll('button')];
        const next = buttons[buttons.indexOf(document.activeElement) + step];
        if (step && next) {
            event.preventDefault();
            next.focus();
        }
    };

    const current = projectGroups.flatMap(({ projects }) => projects).find(({ title }) => title === selected);

    return (
        <div className='projects container background-light-grey' ref={refs}>
            <div className='container-inner'>
                <SectionTitle>Projects</SectionTitle>
                <div className='cp-journal'>
                    <div className='cp-jobs' onKeyDown={onKeyDown}>
                        {projectGroups.map((group) => {
                            const closed = closedGroups.includes(group.title);
                            return (
                                <section key={group.title}>
                                    <h3>
                                        <button type='button' className='cp-group' aria-expanded={!closed}
                                            onClick={() => setClosedGroups((list) => toggle(list, group.title))}>
                                            {group.title}
                                        </button>
                                    </h3>
                                    {!closed && (
                                        <ul>
                                            {group.projects.map((project) => {
                                                const active = sideBySide ? project.title === selected : opened.includes(project.title);
                                                const id = `job-${project.title.replace(/\W+/g, '-')}`;
                                                return (
                                                    <li key={project.title}>
                                                        <button type='button' className='cp-job' data-active={active}
                                                            aria-pressed={sideBySide ? active : undefined}
                                                            aria-expanded={sideBySide ? undefined : active}
                                                            aria-controls={sideBySide ? 'cp-job-details' : id}
                                                            onClick={() => choose(project.title)}>
                                                            <span className='cp-job-icon' aria-hidden='true' />
                                                            <span className='cp-job-title'>{project.title}</span>
                                                            <span className='cp-job-engine'>{engineOf(project)}</span>
                                                        </button>
                                                        {!sideBySide && active && <Details project={project} id={id} />}
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                    )}
                                </section>
                            );
                        })}
                    </div>
                    {sideBySide && (
                        <div className='cp-journal-page' aria-live='polite'>
                            <Protocol />
                            <Details key={current.title} project={current} id='cp-job-details' />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
});
