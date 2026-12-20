import { createContext, useContext } from 'react';

export const GameContext = createContext({ game: null, slots: {} });

// slots holds the components of the current game; empty in the main design
export const useGame = () => useContext(GameContext);
