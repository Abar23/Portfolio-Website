import React, { useState, useEffect } from 'react';
import { Divide as Hamburger } from 'hamburger-react';
import { AiFillHome } from 'react-icons/ai';
import { BsPersonFill, BsFillBriefcaseFill, BsLinkedin, BsGithub } from 'react-icons/bs';
import { GrMail } from 'react-icons/gr';
import { Link } from 'react-scroll';
import { IoIosPaper } from 'react-icons/io';
import { Link as RouterLink } from 'react-router-dom';
import { NavKey, RandomGameButton } from '../Games/GameControls';
import '../Styles/Navbar.css';

// Desktop top bar height (76px) plus its 5px of borders.
const DESKTOP_BAR_OFFSET = -81;

// Mobile top bar height (--navbar-mobile-height) plus its 2px of borders,
// so section links stop below the bar.
const MOBILE_BAR_OFFSET = -66;

export const Navbar = (props) => {
    const [mobileNavbar, setMobileNavbar] = useState(false);

    const handleMobileToggle = () => {
        setMobileNavbar(!mobileNavbar);

        window.document.body.style.overflow = !mobileNavbar ? "hidden" : "auto";

        let mobileNavOverlay = window.document.querySelector('.navbar-smallscreen-overlay');
        if (!mobileNavbar) {
            mobileNavOverlay.classList.add('show');
            mobileNavOverlay.classList.remove('hide');
            mobileNavOverlay.classList.remove('animated-hide');
            window.document.body.classList.add('overlay');
        } else {
            mobileNavOverlay.classList.remove('show');
            window.document.body.classList.remove('overlay');
            mobileNavOverlay.classList.add('animated-hide');
        }
    }

    const handleResumeView = () => {
        props.setViewingResume(true);
    }

    // The target section is passed explicitly. Reading it from the clicked
    // element's text crashed when the tap landed on an icon or wrapper div.
    const handleHomeViewTransition = (section) => {
        homeViewTransition(section);
    }

    const handleMobileHomeViewTransition = (section) => {
        homeViewTransition(section);
        handleMobileToggle();
    }

    const homeViewTransition = (section) => {
        props.setViewingResume(false);
        props.setElementScrollData({ element: section });
        window.document.body.style.overflow = "auto";
    }

    const handleLogoClick = () => {
        if(mobileNavbar) {
            handleMobileToggle();
        }

        if(props.viewingResume) {
            props.setViewingResume(false);
        } else {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });        
        }
    }

    useEffect(() => {
        const handleMobileResize = () => {
            if (window.innerWidth > 1024) {
                window.document.body.style.overflow = "auto";
    
                setMobileNavbar(false);
    
                let mobileNavOverlay = window.document.querySelector('.navbar-smallscreen-overlay');
                mobileNavOverlay.classList.remove('show');
                mobileNavOverlay.classList.add('animated-hide');
            }
        }
        
        window.addEventListener("resize", handleMobileResize);

        return () => {
            window.removeEventListener("resize", handleMobileResize);
        };
    }, [props]);

    return (
        <div className='navbar-header'>
            <div className='navbar-header-inner'>
                <div className='navbar'>
                    <RouterLink to='/' className='p-nav-link-text' onClick={handleLogoClick}>
                        <div className='navbar-logo'>
                            <h3 className='navbar-logo-name'>Anthony Bartholomew</h3>
                            <p className='navbar-logo-subtext'>Graphics, Game, Full Stack Programmer</p>
                        </div>
                    </RouterLink>
                    <div className='navbar-links-container'>
                        <NavKey side={0} />
                        <ul className='navbar-links p-nav-link-text'>
                            {!props.viewingResume &&
                                (<>
                                    <li className='homeNavLink underline'>
                                        <Link to='home' href='#/' offset={DESKTOP_BAR_OFFSET} spy={true} smooth={true} duration={100}>
                                            Home
                                        </Link>
                                    </li>
                                    <li className=' aboutNavLink underline'>
                                        <Link to='about' href='#/' offset={DESKTOP_BAR_OFFSET} spy={true} smooth={true} duration={100}>
                                            About
                                        </Link>
                                    </li>
                                    <li className='projectsNavLink underline'>
                                        <Link to='projects' href='#/' offset={DESKTOP_BAR_OFFSET} spy={true} smooth={true} duration={100}>
                                            Projects
                                        </Link>
                                    </li>
                                    <li className='contactNavLink underline'>
                                        <Link to='contact' href='#/' offset={DESKTOP_BAR_OFFSET} spy={true} smooth={true} duration={100}>
                                            Contact
                                        </Link>
                                    </li>
                                </>
                                )
                            }
                            {props.viewingResume &&
                                (<>
                                    <li className='homeNavLink underline'>
                                        <RouterLink to='/' onClick={() => handleHomeViewTransition("home")}>
                                            Home
                                        </RouterLink>
                                    </li>
                                    <li className=' aboutNavLink underline'>
                                        <RouterLink to='/' onClick={() => handleHomeViewTransition("about")}>
                                            About
                                        </RouterLink>
                                    </li>
                                    <li className='projectsNavLink underline'>
                                        <RouterLink to='/' onClick={() => handleHomeViewTransition("projects")}>
                                            Projects
                                        </RouterLink>
                                    </li>
                                    <li className='contactNavLink underline'>
                                        <RouterLink to='/' onClick={() => handleHomeViewTransition("contact")}>
                                            Contact
                                        </RouterLink>
                                    </li>
                                </>
                                )
                            }
                            <li className='resumeNavLink underline'>
                                <RouterLink to='/resume' onClick={handleResumeView}>
                                    Resume
                                </RouterLink>
                            </li>
                        </ul>
                        <NavKey side={1} />
                    </div>
                    <RandomGameButton />
                </div>
            </div>
            <div className='navbar-smallscreen'>
                <div className='navbar-smallscreen-toggle no-highlight'>
                    <Hamburger size={27} color='var(--color-on-accent)' easing="ease" duration={0.85} toggled={mobileNavbar} onToggle={handleMobileToggle} label={mobileNavbar ? 'Close menu' : 'Open menu'} />
                </div>
                {mobileNavbar && <div className='navbar-smallscreen-backdrop' onClick={handleMobileToggle} />}
                <div className='navbar-smallscreen-overlay hide'>
                    <ul className='navbar-smallscreen-overlay-links p-nav-link-text'>
                        {!props.viewingResume && (
                            <>
                                <li>
                                    <Link to='home' href='#/' offset={MOBILE_BAR_OFFSET} spy={true} smooth={true} duration={100} onClick={handleMobileToggle}>
                                        <div className='navbar-smallscreen-overlay-icon-text homeNavLink-Mobile'>
                                            <AiFillHome />
                                            <span>Home</span>
                                        </div>
                                    </Link>
                                </li>
                                <li>
                                    <Link to='about' href='#/' offset={MOBILE_BAR_OFFSET} spy={true} smooth={true} duration={100} onClick={handleMobileToggle}>
                                        <div className='navbar-smallscreen-overlay-icon-text aboutNavLink-Mobile'>
                                            <BsPersonFill />
                                            <span>About</span>
                                        </div>
                                    </Link>
                                </li>
                                <li>
                                    <Link to='projects' href='#/' offset={MOBILE_BAR_OFFSET} spy={true} smooth={true} duration={100} onClick={handleMobileToggle}>
                                        <div className='navbar-smallscreen-overlay-icon-text projectsNavLink-Mobile'>
                                            <BsFillBriefcaseFill />
                                            <span>Projects</span>
                                        </div>
                                    </Link>
                                </li>
                                <li>
                                    <Link to='contact' href='#/' offset={MOBILE_BAR_OFFSET} spy={true} smooth={true} duration={100} onClick={handleMobileToggle}>
                                        <div className='navbar-smallscreen-overlay-icon-text contactNavLink-Mobile'>
                                            <GrMail />
                                            <span>Contact</span>
                                        </div>
                                    </Link>
                                </li>
                            </>
                        )}
                        {props.viewingResume && (
                            <>
                                <li>
                                    <RouterLink to='/' onClick={() => handleMobileHomeViewTransition("home")}>
                                        <div className='navbar-smallscreen-overlay-icon-text homeNavLink-Mobile'>
                                            <AiFillHome />
                                            <span>Home</span>
                                        </div>
                                    </RouterLink>
                                </li>
                                <li>
                                    <RouterLink to='/' onClick={() => handleMobileHomeViewTransition("about")}>
                                        <div className='navbar-smallscreen-overlay-icon-text aboutNavLink-Mobile'>
                                            <BsPersonFill />
                                            <span>About</span>
                                        </div>
                                    </RouterLink>
                                </li>
                                <li>
                                    <RouterLink to='/' onClick={() => handleMobileHomeViewTransition("projects")}>
                                        <div className='navbar-smallscreen-overlay-icon-text projectsNavLink-Mobile'>
                                            <BsFillBriefcaseFill />
                                            <span>Projects</span>
                                        </div>
                                    </RouterLink>
                                </li>
                                <li>
                                    <RouterLink to='/' onClick={() => handleMobileHomeViewTransition("contact")}>
                                        <div className='navbar-smallscreen-overlay-icon-text contactNavLink-Mobile'>
                                            <GrMail />
                                            <span>Contact</span>
                                        </div>
                                    </RouterLink>
                                </li>
                            </>
                        )}
                        <li>
                            <RouterLink to='/resume' onClick={handleMobileToggle}>
                                <div className='navbar-smallscreen-overlay-icon-text resumeNavLink-Mobile'>
                                    <IoIosPaper />
                                    <span>Resume</span>
                                </div>
                            </RouterLink>
                        </li>
                    </ul>
                    <ul className='navbar-smallscreen-overlay-socials'>
                        <li className='no-highlight'>
                            <a href='https://www.linkedin.com/in/anthony-bartholomew/' aria-label='LinkedIn' onClick={handleMobileToggle}>
                                <BsLinkedin />
                            </a>
                        </li>
                        <li className='no-highlight'>
                            <a href='https://github.com/Abar23' aria-label='GitHub' onClick={handleMobileToggle}>
                                <BsGithub />
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}