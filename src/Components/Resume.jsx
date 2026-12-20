import React, { useEffect } from 'react';
import { Footer, Contact } from './Components';
import Documents from '../Constants/Documents';
import { VscFilePdf } from 'react-icons/vsc';
import { FaUniversity } from 'react-icons/fa';
import { MdWork } from 'react-icons/md';
import { BsAwardFill, BsGearFill } from 'react-icons/bs';
import * as m from "framer-motion/m";
import ResumeInfoSection from './ResumeInfoSection';
import { experience, skillGroups } from '../Content/resume';
import { useGame } from '../Games/GameContext';
import '../Styles/Resume.css';

export const Resume = (props) => {
    const { slots } = useGame();

    useEffect(() => {
        window.document.querySelectorAll('.resumeNavLink')[0].classList.add('activeClass');
        window.document.querySelectorAll('.resumeNavLink-Mobile')[0].childNodes[1].classList.add('activeClassMobileText');
        window.document.querySelectorAll('.resumeNavLink-Mobile')[0].childNodes[0].classList.add('activeClassMobileIcon');

        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'instant'
        });

        props.setViewingResume(true);

        return () => {
            window.document.querySelectorAll('.resumeNavLink')[0].classList.remove('activeClass');
            window.document.querySelectorAll('.resumeNavLink-Mobile')[0].childNodes[1].classList.remove('activeClassMobileText');
            window.document.querySelectorAll('.resumeNavLink-Mobile')[0].childNodes[0].classList.remove('activeClassMobileIcon');
            props.setViewingResume(false);
        };
    }, [props]);

    return (
        <m.div
            initial={{ translateX: "100vw", opacity: 0 }}
            animate={{ translateX: 0, opacity: 1, transition: { type: "tween", ease: "easeInOut" } }}
            exit={{ translateX: "100vw", opacity: 0, transition: { type: "tween", ease: "easeInOut" } }}
        >
            <div className='contact container background-light-grey'>
                <div className='container-inner'>
                <div className='resume-margin-separation'>
                    <fieldset className='resume-fieldset'>
                        <legend className='lower-section-title-legend'>
                            <div className='lower-section-title-background'>
                                <h2 className='lower-section-title'>
                                    <MdWork />
                                    Experience
                                </h2>
                            </div>
                        </legend>
                        <div className='resume-list'>
                            {experience.map((section, index) => (
                                <ResumeInfoSection
                                key={index}
                                title={section.title}
                                company={section.company}
                                location={section.location}
                                date={section.date}
                                description={section.description}
                                />
                            ))}
                        </div>
                    </fieldset>
                </div>
                <div className='resume-margin-separation'>
                    <fieldset className='resume-fieldset'>
                        <legend className='lower-section-title-legend'>
                            <div className='lower-section-title-background'>
                                <h2 className='lower-section-title'>
                                    <FaUniversity />
                                    Education
                                </h2>
                            </div>
                        </legend>
                        <div className='resume-list'>
                            <div className='resume-info-section'>
                                <h2>DigiPen Institute of Technology</h2>
                                <hr className='resume-info-section-line' />
                                <div className='date-location-info'>
                                    <p>Redmond, Washington</p>
                                    <p>Aug 2022 - Aug 2024</p>
                                </div>
                                <p className='resume-info-section-description'>
                                    M.S. in Computer Science specializing in Computer Graphics
                                </p>
                            </div>
                            <div className='resume-info-section'>
                                <h2>Ohio State University</h2>
                                <hr className='resume-info-section-line' />
                                <div className='date-location-info'>
                                    <p>Columbus, Ohio</p>
                                    <p>Aug 2014 - Dec 2019</p>
                                </div>
                                <p className='resume-info-section-description'>
                                    B.S. in Computer Science and Engineering specializing in Computer Graphics and Game Design - Cum Laude
                                </p>
                            </div>
                        </div>
                    </fieldset>
                </div>
                <div className='resume-margin-separation'>
                    <fieldset className='resume-fieldset'>
                        <legend className='lower-section-title-legend'>
                            <div className='lower-section-title-background'>
                                <h2 className='lower-section-title'>
                                    <BsAwardFill />
                                    Awards
                                </h2>
                            </div>
                        </legend>
                        <div className='resume-list'>
                            <div className='resume-info-section'>
                                <div className='resume-info-section'>
                                    <h2>Capstone Project Competition - Best in Class for "Dungeons of Avarice"</h2>
                                    <hr className='resume-info-section-line' />
                                    <div className='date-location-info'>
                                        <p>December 2019</p>
                                    </div>
                                    <p className='resume-info-section-description'>
                                        Presented by Ohio State University's Department of Computer Science.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </fieldset>
                </div>
                <div className='resume-margin-separation'>
                    <fieldset className='resume-fieldset'>
                        <legend className='lower-section-title-legend'>
                            <div className='lower-section-title-background'>
                                <h2 className='lower-section-title'>
                                    <BsGearFill />
                                    Skills
                                </h2>
                            </div>
                        </legend>
                        {slots.Skills ? <slots.Skills /> : (
                            <div className='resume-skills'>
                                {skillGroups.map((group) => (
                                    <fieldset key={group.title} className={`resume-skills-fieldset ${group.borderClass}`}>
                                        <legend className='resume-skills-legend'>
                                            <div className='resume-skills-section-title'>
                                                <h3>{group.title}</h3>
                                            </div>
                                        </legend>
                                        <div className='resume-logo-grid'>
                                            {group.items.map(({ name, Logo }) => <Logo key={name} />)}
                                        </div>
                                    </fieldset>
                                ))}
                            </div>
                        )}
                    </fieldset>
                </div>
                <div className='resume-download'>
                    <a className='resume-download-button' href={Documents.resume} rel='noopener noreferrer' target='_blank'>
                        <div className='resume-download-button-contents'>
                            <VscFilePdf />
                            <span>Download Resume</span>
                        </div>
                    </a>
                </div>
                </div>
            </div>
            <Contact />
            <Footer />
        </m.div>
    )
}
