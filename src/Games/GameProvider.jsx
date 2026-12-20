import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { GameContext } from './GameContext';
import { games } from './games';
import './Games.css';

const MAIN_LAYOUT = 'gamejam';
const STORAGE_KEY = 'game'; // in sessionStorage, so it lasts until the tab closes

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Storage throws when the browser blocks it; the theme then just isn't remembered
const readSavedGame = () => {
    try {
        return games.find(({ id }) => id === sessionStorage.getItem(STORAGE_KEY));
    } catch {
        return undefined;
    }
};
const saveGame = (id) => {
    try {
        id ? sessionStorage.setItem(STORAGE_KEY, id) : sessionStorage.removeItem(STORAGE_KEY);
    } catch { /* not remembered */ }
};

// Home page section in the middle of the screen; undefined on the other pages
const getVisibleSection = () => document.querySelector('.projects')
    ? ['contact', 'projects', 'about', 'home'].find((name) =>
        document.querySelector(`.${name}`).getBoundingClientRect().top < window.innerHeight / 2)
    : undefined;

const scrollToSection = (name) => {
    if (name === 'home') {
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
    }
    const section = document.querySelector(`.${name}`);
    const header = document.querySelector('.navbar-header');
    if (section && header) {
        window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY - header.offsetHeight, behavior: 'instant' });
    }
};

export const GameProvider = ({ children }) => {
    const [game, setGame] = useState(null);
    const [restoring, setRestoring] = useState(() => Boolean(readSavedGame()));
    const [loadingScreen, setLoadingScreen] = useState(null);
    const busy = useRef(false);
    const unplayed = useRef([]);
    const afterSwitch = useRef(null);

    // A new game starts at the top of the home page; leaving one keeps your place
    const switchTo = useCallback(async (next) => {
        // loadingTime: how long the screen shows before and after the switch behind it
        const { Loading: Screen, loadingTime = [700, 500] } = (next ?? game)?.slots ?? {};
        const animate = Screen && !prefersReducedMotion();

        if (animate) {
            setLoadingScreen({ Screen, leaving: !next });
            await wait(loadingTime[0]);
        }
        const section = next ? 'home' : getVisibleSection();
        if (next && !/^#?\/?$/.test(window.location.hash)) {
            window.location.hash = '#/';
        }
        afterSwitch.current = { section, focus: next ? '.game-exit' : '.game-random' };
        setGame(next);
        saveGame(next?.id);
        if (animate) {
            // The sections move when the new fonts arrive, so scroll again behind the screen
            await Promise.all([wait(loadingTime[1]), Promise.race([document.fonts.ready, wait(1500)])]);
            section && scrollToSection(section);
            setLoadingScreen(null);
        }
    }, [game]);

    // Ignores clicks while a switch is running
    const run = useCallback(async (action) => {
        if (busy.current) {
            return;
        }
        busy.current = true;
        try {
            await action();
        } catch (error) {
            console.error('Could not load the game theme', error); // the current one stays
        } finally {
            busy.current = false;
        }
    }, []);

    // Goes through every game once before any comes back
    const playRandom = useCallback(() => run(async () => {
        const others = (list) => list.filter(({ id }) => id !== game?.id);
        if (!others(unplayed.current).length) {
            unplayed.current = games;
        }
        const choices = others(unplayed.current);
        if (!choices.length) {
            return;
        }
        const pick = choices[Math.floor(Math.random() * choices.length)];
        const { default: slots } = await pick.load();
        unplayed.current = unplayed.current.filter(({ id }) => id !== pick.id);
        await switchTo({ ...pick, slots });
    }), [game, run, switchTo]);

    const exitGame = useCallback(() => run(() => switchTo(null)), [run, switchTo]);

    useEffect(() => {
        const saved = readSavedGame();
        if (!saved) {
            return undefined;
        }
        let ignore = false;
        saved.load()
            .then(({ default: slots }) => !ignore && setGame({ ...saved, slots }))
            .catch(() => saveGame(null))
            .finally(() => !ignore && setRestoring(false));
        return () => { ignore = true; };
    }, []);

    useLayoutEffect(() => {
        const meta = document.querySelector('meta[name="theme-color"]');
        const mainColor = meta.content;

        document.documentElement.dataset.layout = game?.id ?? MAIN_LAYOUT;
        if (game) {
            meta.content = game.themeColor;
        }
        // Home.jsx positions the photo from the header height, which it re-reads on resize
        window.dispatchEvent(new Event('resize'));

        if (afterSwitch.current) {
            const { section, focus } = afterSwitch.current;
            afterSwitch.current = null;
            section && scrollToSection(section);
            // The button that was pressed is gone, so move keyboard users to its counterpart
            document.querySelector(focus)?.focus({ preventScroll: true });
        }
        return () => { meta.content = mainColor; };
    }, [game]);

    const value = useMemo(() => ({
        game,
        slots: game?.slots ?? {},
        hasOtherGames: games.some(({ id }) => id !== game?.id),
        playRandom,
        exitGame
    }), [game, playRandom, exitGame]);

    const { Screen, leaving } = loadingScreen ?? {};

    return (
        <GameContext.Provider value={value}>
            {!restoring && children}
            {Screen && <Screen leaving={leaving} />}
        </GameContext.Provider>
    );
};
