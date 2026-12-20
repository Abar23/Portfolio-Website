// Layouts to try out with the ThemeSwitcher. The styles for each id are in
// layouts.css; 'original' has none, so it is always the site's own layout.
export const layouts = [
    { id: 'original', name: 'Original' },
    { id: 'sidebar', name: 'Sidebar' },
    { id: 'spotlight', name: 'Spotlight' },
    { id: 'gallery', name: 'Gallery' },
    { id: 'split', name: 'Split' },
    { id: 'terminal', name: 'Terminal' },
    { id: 'magazine', name: 'Magazine' },
    { id: 'glow', name: 'Glow' },
    { id: 'carousel', name: 'Carousel' },
    { id: 'arcade', name: 'Arcade' },
    { id: 'minimal', name: 'Minimal' },
    { id: 'panels', name: 'Panels' },
    { id: 'stack', name: 'Stack' },
    { id: 'mosaic', name: 'Mosaic' },
    { id: 'scrapbook', name: 'Scrapbook' },
    { id: 'outline', name: 'Outline' },

    // Video games; styles in games.css, worlds.css, worlds2.css and worlds3.css. palette is
    // the color scheme made for the layout, which the panel offers as a shortcut.
    { id: 'pixel', name: 'Pixel', group: 'games' },
    { id: 'hud', name: 'HUD', group: 'games' },
    { id: 'quest', name: 'Quest', group: 'games', palette: 'Ashen Gold' },
    { id: 'souls', name: 'Souls', group: 'games', palette: 'Ashen Gold' },
    { id: 'cyberpunk', name: 'Cyberpunk', group: 'games', palette: 'Cyber Yellow' },
    { id: 'stardew', name: 'Stardew', group: 'games', palette: 'Harvest' },
    { id: 'gears', name: 'Gears', group: 'games', palette: 'Crimson Steel' },
    { id: 'halo', name: 'Halo', group: 'games', palette: 'Ring World' },
    { id: 'tekken', name: 'Tekken', group: 'games', palette: 'Golden Fist' },
    { id: 'lastofus', name: 'Last of Us', group: 'games', palette: 'Overgrown' },
    { id: 'borderlands', name: 'Borderlands', group: 'games', palette: 'Loot Orange' },
    { id: 'cod', name: 'Call of Duty', group: 'games', palette: 'Field Ops' },
    { id: 'cronos', name: 'Cronos', group: 'games', palette: 'Rift Orange' },
    { id: 'residentevil', name: 'Resident Evil', group: 'games', palette: 'Red Herb' },
    { id: 'outlast', name: 'Outlast', group: 'games', palette: 'Night Vision' },
    { id: 'terraria', name: 'Terraria', group: 'games', palette: 'Overworld' },
    { id: 'dota', name: 'Dota', group: 'games', palette: 'Ancient Red' },
    { id: 'isaac', name: 'Binding of Isaac', group: 'games', palette: 'Basement' },
    { id: 'amnesia', name: 'Amnesia', group: 'games', palette: 'Lantern' },
    { id: 'windwaker', name: 'Wind Waker', group: 'games', palette: 'Great Sea' },
    { id: 'botw', name: 'Breath of the Wild', group: 'games', palette: 'Slate Blue' },

    // Blends of the favorites; styles in blends.css
    { id: 'devlog', name: 'Dev Log', blend: 'Terminal + Scrapbook' },
    { id: 'bootscreen', name: 'Boot Screen', blend: 'Terminal + Arcade' },
    { id: 'blueprint', name: 'Blueprint', blend: 'Terminal + Outline' },
    { id: 'zine', name: 'Zine', blend: 'Scrapbook + Outline' },
    { id: 'gamejam', name: 'Game Jam', blend: 'Arcade + Scrapbook' },
    { id: 'player', name: 'Player Select', blend: 'Arcade + Outline' },
    { id: 'mashup', name: 'Mashup', blend: 'All four' }
];
