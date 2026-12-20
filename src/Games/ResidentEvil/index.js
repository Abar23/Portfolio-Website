import { Greeting } from './Greeting';
import { About } from './About';
import { Emporium } from './Emporium';
import { Inventory } from './Inventory';
import { Loading } from './Loading';
import './ResidentEvil.css';

// Modeled on the menus of Resident Evil Village: the Duke's shop, the crafting
// screen, the inventory case and the files. Everything is drawn here; no files
// from the game.
export default {
    Greeting,
    About,
    Projects: Emporium,
    Skills: Inventory,
    navKeys: ['L1', 'R1'],
    Loading,
    loadingTime: [1100, 1300],
    credit: 'Fan-made tribute to Resident Evil Village. Not affiliated with Capcom.'
};
