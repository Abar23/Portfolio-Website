import React from 'react'
import Postcard from './Postcard'
import { projectGroups } from '../Content/projects';
import { useGame } from '../Games/GameContext';
import '../Styles/Projects.css';

export const Projects = React.forwardRef((props, refs) => {
    const { slots } = useGame();

    if (slots.Projects) {
        return <slots.Projects ref={refs} />;
    }

    return (
        <div className='projects container background-light-grey' ref={refs}>
            <div className='container-inner project-section-list'>
                {projectGroups.map((group) => (
                    <div key={group.title}>
                        <div className='section-title'>
                            <h2>{group.title}</h2>
                        </div>
                        <div className='project-post-card-list'>
                            {group.projects.map((project) => (
                                <Postcard
                                    key={project.title}
                                    title={project.title}
                                    description={project.description}
                                    tags={project.tags}
                                    imageSrc={project.image}
                                    imageAlt={project.imageAlt}
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
})
