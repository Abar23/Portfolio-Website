// The games the random button picks from. Each loads only when it is picked.
//
// Each game is a folder whose index.js exports the parts it replaces ("slots").
// Its styles are scoped to [data-layout='<id>'], like GameJam.css.
export const games = [
    {
        id: 'cyberpunk',
        title: 'Cyberpunk 2077',
        themeColor: '#2a0d13',
        load: () => import('./Cyberpunk')
    },
    {
        id: 'residentevil',
        title: 'Resident Evil Village',
        themeColor: '#0b0e10',
        load: () => import('./ResidentEvil')
    }
];
