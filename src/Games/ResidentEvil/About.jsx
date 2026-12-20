import React from 'react';
import { FaGamepad, FaBuilding, FaCube, FaGraduationCap, FaMapMarkerAlt } from 'react-icons/fa';
import { aboutText, facts } from '../../Content/about';
import { Case } from './Parts';

const ingredients = [
    { Icon: FaBuilding, label: 'Studio', value: facts.studio },
    { Icon: FaCube, label: 'Engine', value: facts.engine },
    { Icon: FaGraduationCap, label: 'Degree', value: facts.degree }
];

// The crafting screen: what three ingredients make
export const About = React.forwardRef((props, refs) => (
    <div className='about container background-light-black' ref={refs}>
        <div className='container-inner'>
            <Case
                heading={<div className='section-title re-heading'><h2>About Me</h2></div>}
                corner={<><FaMapMarkerAlt aria-hidden='true' /> {facts.location}</>}
            >
                <div className='re-craft'>
                    <div className='re-result' aria-hidden='true'><FaGamepad /></div>
                    <p className='re-result-name'>{facts.role}</p>
                    <ul className='re-ingredients'>
                        {ingredients.map(({ Icon, label, value }) => (
                            <li key={label}>
                                <span aria-hidden='true'><Icon /></span>
                                <small>{label}</small>
                                {value}
                            </li>
                        ))}
                    </ul>
                </div>
                <p className='re-description'>{aboutText}</p>
            </Case>
        </div>
    </div>
));
