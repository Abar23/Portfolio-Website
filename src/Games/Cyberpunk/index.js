import { Greeting } from './Greeting';
import { About } from './About';
import { Journal } from './Journal';
import { Attributes } from './Attributes';
import { Loading } from './Loading';
import './Cyberpunk.css';

// Modeled on the menus of Cyberpunk 2077: the journal, the character screen, the
// main menu and a conversation. Everything is drawn here; no files from the game.
export default {
    Greeting,
    About,
    Projects: Journal,
    Skills: Attributes,
    navKeys: ['L1', 'R1'],
    Loading,
    credit: 'Fan-made tribute to Cyberpunk 2077. Not affiliated with CD PROJEKT RED.'
};
