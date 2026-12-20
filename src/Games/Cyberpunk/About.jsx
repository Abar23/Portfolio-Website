import React from 'react';
import { FaUserTie, FaBuilding, FaCube, FaGraduationCap, FaMapMarkerAlt } from 'react-icons/fa';
import { aboutText, facts } from '../../Content/about';
import { Protocol, SectionTitle } from './Parts';

const stats = [
    { Icon: FaUserTie, label: 'Role', value: facts.role },
    { Icon: FaBuilding, label: 'Studio', value: facts.studio },
    { Icon: FaCube, label: 'Engine', value: facts.engine },
    { Icon: FaGraduationCap, label: 'Degree', value: facts.degree },
    { Icon: FaMapMarkerAlt, label: 'Location', value: facts.location }
];

export const About = React.forwardRef((props, refs) => (
    <div className='about container background-light-black' ref={refs}>
        <div className='container-inner cp-about'>
            <div>
                <Protocol />
                <SectionTitle>About Me</SectionTitle>
                <p className='cp-text'>{aboutText}</p>
            </div>
            <div className='cp-stats'>
                <h3>Stats</h3>
                <dl>
                    {stats.map(({ Icon, label, value }) => (
                        <div key={label}>
                            <dt><Icon aria-hidden='true' />{label}</dt>
                            <dd>{value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </div>
    </div>
));
