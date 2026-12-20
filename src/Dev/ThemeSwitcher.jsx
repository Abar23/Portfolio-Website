import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { themes } from './themes';
import { layouts } from './layouts';
import './layouts.css';
import './blends.css';
import './mobile.css';
import './games.css';
import './worlds.css';
import './worlds2.css';
import './worlds3.css';
import './ThemeSwitcher.css';

const themeNames = themes.map((theme) => theme.name);
const layoutIds = layouts.map((layout) => layout.id);

const useSavedIndex = (storageKey, names) => {
    const [index, setIndex] = useState(() => Math.max(0, names.indexOf(localStorage.getItem(storageKey))));
    useEffect(() => localStorage.setItem(storageKey, names[index]), [storageKey, names, index]);
    return [index, setIndex];
};

const isTyping = (target) => target.closest?.('input, textarea, select, [contenteditable]');

const scrollToSection = (name, behavior) => {
    const section = document.querySelector(`.${name}`);
    const header = document.querySelector('.navbar-header');
    const top = section.getBoundingClientRect().top + window.scrollY - header.offsetHeight;
    window.scrollTo({ top, behavior });
};

// Home page section in the middle of the screen; undefined on the other pages
const getVisibleSection = () => {
    if (!document.querySelector('.projects')) {
        return undefined;
    }
    return ['contact', 'projects', 'about', 'home'].find((name) =>
        document.querySelector(`.${name}`).getBoundingClientRect().top < window.innerHeight / 2);
};

// Development only: App.jsx leaves this out of the production build.
export const ThemeSwitcher = () => {
    const [themeIndex, setThemeIndex] = useSavedIndex('dev-theme', themeNames);
    const [layoutIndex, setLayoutIndex] = useSavedIndex('dev-layout', layoutIds);
    const [open, setOpen] = useState(true);
    const sectionToRestore = useRef(undefined);

    const changeLayout = (next) => {
        if (next !== layoutIndex) {
            sectionToRestore.current = getVisibleSection();
            setLayoutIndex(next);
        }
    };

    const pickRandom = () => {
        // Moving by 1 to length - 1 steps never lands on the current one
        const other = (index, length) => (index + 1 + Math.floor(Math.random() * (length - 1))) % length;
        setThemeIndex(other(themeIndex, themes.length));
        changeLayout(other(layoutIndex, layouts.length));
    };

    useLayoutEffect(() => {
        const { vars } = themes[themeIndex];
        const root = document.documentElement;

        Object.entries(vars).forEach(([key, value]) => root.style.setProperty(key, value));
        return () => Object.keys(vars).forEach((key) => root.style.removeProperty(key));
    }, [themeIndex]);

    useLayoutEffect(() => {
        document.documentElement.dataset.layout = layouts[layoutIndex].id;
        // Home.jsx positions the photo from the header height, which it re-reads on resize
        window.dispatchEvent(new Event('resize'));

        // Sections change height, so go back to the one that was on screen
        if (sectionToRestore.current) {
            scrollToSection(sectionToRestore.current, 'instant');
            sectionToRestore.current = undefined;
        }
    }, [layoutIndex]);

    // The nav links stop a fixed 90px above a section, which only suits the
    // original header, so the other layouts use their own header height.
    useEffect(() => {
        if (layouts[layoutIndex].id === 'original') {
            return undefined;
        }
        const onClick = (event) => {
            const item = event.target.closest?.('.navbar-links li');
            const name = item?.className.match(/(home|about|projects|contact)NavLink/)?.[1];
            if (name && document.querySelector('.projects')) {
                event.preventDefault();
                event.stopPropagation();
                scrollToSection(name, 'smooth');
            }
        };

        document.addEventListener('click', onClick, true);
        return () => document.removeEventListener('click', onClick, true);
    }, [layoutIndex]);

    useEffect(() => {
        const onKeyDown = (event) => {
            if (event.ctrlKey || event.metaKey || event.altKey || isTyping(event.target)) {
                return;
            }
            const step = (index, by, length) => (index + by + length) % length;
            switch (event.key) {
                case ']': setThemeIndex(step(themeIndex, 1, themes.length)); break;
                case '[': setThemeIndex(step(themeIndex, -1, themes.length)); break;
                case '}': changeLayout(step(layoutIndex, 1, layouts.length)); break;
                case '{': changeLayout(step(layoutIndex, -1, layouts.length)); break;
                default: break;
            }
        };

        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    });

    // -1 when the layout has no palette of its own
    const matchingTheme = themeNames.indexOf(layouts[layoutIndex].palette);

    return (
        <div className='theme-switcher'>
            <button className='theme-switcher-toggle' onClick={() => setOpen(!open)} aria-expanded={open}>
                <span>{layouts[layoutIndex].name} + {themes[themeIndex].name}</span>
                <span aria-hidden='true'>{open ? '–' : '+'}</span>
            </button>
            {open && (
                <>
                    <div className='theme-switcher-heading'>Layout <span>{'keys { }'}</span></div>
                    <div className='theme-switcher-layouts'>
                        {layouts.map((layout, i) => !layout.blend && !layout.group && (
                            <button key={layout.id} aria-pressed={i === layoutIndex} onClick={() => changeLayout(i)}>
                                {layout.name}
                            </button>
                        ))}
                    </div>
                    <div className='theme-switcher-heading'>Games</div>
                    <div className='theme-switcher-layouts'>
                        {layouts.map((layout, i) => layout.group === 'games' && (
                            <button key={layout.id} aria-pressed={i === layoutIndex} onClick={() => changeLayout(i)}>
                                {layout.name}
                            </button>
                        ))}
                    </div>
                    {matchingTheme >= 0 && matchingTheme !== themeIndex && (
                        <button className='theme-switcher-random' onClick={() => setThemeIndex(matchingTheme)}>
                            Use its colors: {themes[matchingTheme].name}
                        </button>
                    )}
                    <div className='theme-switcher-heading'>Blends</div>
                    {layouts.map((layout, i) => layout.blend && (
                        <button key={layout.id} aria-pressed={i === layoutIndex} onClick={() => changeLayout(i)}>
                            {layout.name}
                            <span className='theme-switcher-blend'>{layout.blend}</span>
                        </button>
                    ))}
                    <div className='theme-switcher-heading'>Colors <span>keys [ ]</span></div>
                    {themes.map((theme, i) => (
                        <button key={theme.name} aria-pressed={i === themeIndex} onClick={() => setThemeIndex(i)}>
                            <span className='theme-switcher-swatches' aria-hidden='true'>
                                <span style={{ background: theme.vars['--color-light-black'] ?? 'rgb(33, 36, 49)' }} />
                                <span style={{ background: theme.vars['--color-light-grey'] ?? '#2c2f3f' }} />
                                <span style={{ background: theme.vars['--color-navy-blue'] ?? 'rgb(23, 59, 108)' }} />
                                <span style={{ background: theme.vars['--color-light-blue'] ?? 'rgb(20, 157, 221)' }} />
                            </span>
                            {theme.name}
                        </button>
                    ))}
                    <button className='theme-switcher-random' onClick={pickRandom}>Random combination</button>
                </>
            )}
        </div>
    );
};
