// Color schemes to try out with the ThemeSwitcher. Each one overrides the
// variables in App.css, so a scheme can be made permanent by copying its values
// into :root there.

const theme = (name, c) => ({
    name,
    vars: {
        '--color-light-black': c.surface,       // navbar, About, Contact, cards
        '--color-light-grey': c.surfaceAlt,     // Projects, Resume, footer, mobile menu
        '--color-light-blue': c.accent,
        '--color-accent-text': c.accentText ?? c.accent,
        '--color-on-accent': c.onAccent ?? 'rgb(255, 255, 255)',
        '--color-navy-blue': c.accentDeep,      // card borders, contact icons
        '--color-white': c.text ?? 'rgb(255, 255, 255)',
        '--color-grey': c.muted,
        // Project tags: [languages, graphics APIs, libraries, engines, spare]
        '--color-label-teal': c.labels[0],
        '--color-label-purple': c.labels[1],
        '--color-label-orange': c.labels[2],
        '--color-label-red': c.labels[3],
        '--color-label-green': c.labels[4],
        // Lines between the resume skill groups
        '--color-pastel-teal': c.lines[0],
        '--color-pastel-purple': c.lines[1],
        '--color-pastel-orange': c.lines[2],
        '--color-pastel-red': c.lines[3],
        '--color-pastel-green': c.lines[4]
    }
});

// Tag and line colors using only blue, purple, green and grey
const coolLabels = ['#2563a8', '#7046b0', '#59616e', '#257a4e', '#3f6f7a'];
const coolLines = ['#5b9bea', '#a583e6', '#98a1af', '#56bd85', '#6fb0be'];

export const themes = [
    { name: 'Current', vars: {} },

    theme('Graphite Blue', {
        surface: '#17181b', surfaceAlt: '#212327',
        accent: '#4a90f0', accentDeep: '#2b4a78', muted: '#a0a4ab',
        labels: coolLabels, lines: coolLines
    }),
    theme('Graphite Purple', {
        surface: '#18171b', surfaceAlt: '#232127',
        accent: '#a274ee', accentDeep: '#4d3a75', muted: '#a5a1ac',
        labels: coolLabels, lines: coolLines
    }),
    theme('Graphite Green', {
        surface: '#161817', surfaceAlt: '#202422',
        accent: '#2fa868', accentDeep: '#245a3f', muted: '#a0a7a3',
        labels: coolLabels, lines: coolLines
    }),
    theme('Monochrome', {
        surface: '#0f0f10', surfaceAlt: '#1b1b1d',
        accent: '#e4e4e7', onAccent: '#0f0f10', accentDeep: '#48484d', muted: '#a1a1a8',
        labels: ['#4a4a50', '#5c5c64', '#3a3a3f', '#6b6b73', '#52525a'],
        lines: ['#e4e4e7', '#b9b9c0', '#8f8f98', '#cfcfd4', '#a4a4ac']
    }),
    theme('Blackout Blue', {
        surface: '#000000', surfaceAlt: '#0c0e12',
        accent: '#3d8bff', accentDeep: '#17386b', muted: '#979ea9',
        labels: ['#1f5fb5', '#4a55b8', '#4c5563', '#31698c', '#5a4fa8'],
        lines: ['#3d8bff', '#7f8bf0', '#8b95a5', '#5aa9d6', '#9a8cf0']
    }),
    theme('Midnight Violet', {
        surface: '#12101f', surfaceAlt: '#1c1930',
        accent: '#9d78f5', accentDeep: '#43347a', muted: '#a6a1bd',
        labels: ['#4658b8', '#7a45b5', '#5d5a78', '#2f6b8f', '#3a7562'],
        lines: ['#7f92f0', '#b48af5', '#9b97ba', '#62aad1', '#68b89c']
    }),
    theme('Evergreen', {
        surface: '#0d1714', surfaceAlt: '#15231e',
        accent: '#34d399', onAccent: '#0d1714', accentDeep: '#1f5a46', muted: '#9bb0a7',
        labels: ['#1f7a5a', '#32708a', '#52665e', '#4d7a35', '#5f6299'],
        lines: ['#34d399', '#62b3d1', '#93aaa0', '#93c572', '#9b9fe0']
    }),
    // Two accents: purple highlights with green borders and icons, on navy
    theme('Aurora', {
        surface: '#0f1626', surfaceAlt: '#182136',
        accent: '#a67cf3', accentDeep: '#1f6b55', muted: '#9ca8bf',
        labels: ['#2563a8', '#7646b8', '#536079', '#23785a', '#36707f'],
        lines: ['#5b9bea', '#b08af5', '#8f9dba', '#4cc79a', '#6cb5c6']
    }),
    theme('Blackout Purple', {
        surface: '#000000', surfaceAlt: '#0f0c14',
        accent: '#a66bff', accentDeep: '#3f2470', muted: '#a29bad',
        labels: ['#4a55b8', '#7d3fc4', '#57505f', '#2d6790', '#3a7562'],
        lines: ['#7f8bf0', '#b98aff', '#988fa5', '#5aa9d6', '#68b89c']
    }),
    theme('Blackout Green', {
        surface: '#000000', surfaceAlt: '#0a100c',
        accent: '#22c55e', onAccent: '#000000', accentDeep: '#14522c', muted: '#97a59c',
        labels: ['#1c7a40', '#2f6f86', '#4d5a52', '#55742a', '#5f6299'],
        lines: ['#22c55e', '#5fb2cc', '#8d9c93', '#93c15a', '#9b9fe0']
    }),
    theme('Deep Ocean', {
        surface: '#0a1929', surfaceAlt: '#10263d',
        accent: '#38bdf8', onAccent: '#0a1929', accentDeep: '#1b4f7a', muted: '#9bb0c4',
        labels: ['#1a6fa3', '#4f5fc0', '#4b6179', '#1f776f', '#6d55b0'],
        lines: ['#38bdf8', '#8e9bf2', '#8fa5bc', '#4cc4b8', '#ab95ea']
    }),
    theme('Slate Ice', {
        surface: '#1e242c', surfaceAlt: '#29313b',
        accent: '#a9cdf0', onAccent: '#1e242c', accentDeep: '#47607a', muted: '#aab4c0',
        labels: ['#3d6a94', '#61609c', '#5a6674', '#3d7370', '#4f6f58'],
        lines: ['#a9cdf0', '#b5b3e6', '#a3afbd', '#92ccc8', '#a5cbb0']
    }),
    theme('Lavender Grey', {
        surface: '#222226', surfaceAlt: '#2d2d32',
        accent: '#c9b8f5', onAccent: '#222226', accentDeep: '#5d5380', muted: '#b0afb8',
        labels: ['#4f64a3', '#7658a8', '#62616c', '#3f7286', '#4a7360'],
        lines: ['#a8b8ee', '#c9b8f5', '#aeadb8', '#9accdd', '#a5d2bc']
    }),
    theme('Sage', {
        surface: '#1b1e1c', surfaceAlt: '#262a27',
        accent: '#9cc5a1', onAccent: '#1b1e1c', accentDeep: '#48624d', muted: '#a9b1ab',
        labels: ['#45714d', '#4c6f7d', '#5c655e', '#62703f', '#66658a'],
        lines: ['#9cc5a1', '#9cc0cd', '#a5aea7', '#bcc893', '#b3b2d8']
    }),
    // Two accents: blue highlights on deep purple
    theme('Nebula', {
        surface: '#1a1030', surfaceAlt: '#251841',
        accent: '#5ea2ff', onAccent: '#1a1030', accentDeep: '#5b3a9e', muted: '#b0a5c9',
        labels: ['#2f64b8', '#8445c4', '#635a80', '#2b6f8c', '#37755f'],
        lines: ['#5ea2ff', '#bd8cff', '#a59bc0', '#63b7da', '#68bf9f']
    }),
    // Two accents: green highlights with purple borders and icons, on charcoal
    theme('Orchid Moss', {
        surface: '#151518', surfaceAlt: '#202024',
        accent: '#4ade80', onAccent: '#151518', accentDeep: '#5f4494', muted: '#a5a5ae',
        labels: ['#257a4e', '#7646b8', '#5b5b66', '#2f6b8f', '#5a6b35'],
        lines: ['#4ade80', '#b08af5', '#9c9ca8', '#62aad1', '#b0c47c']
    }),
    // Made for the Souls layout
    theme('Ashen Gold', {
        surface: '#12110e', surfaceAlt: '#1c1a16',
        accent: '#c9a24d', onAccent: '#12110e', accentDeep: '#5a4a28', muted: '#a8a294',
        labels: ['#3f6488', '#6f5590', '#8a6420', '#9c3b34', '#4c6f45'],
        lines: ['#7fa6c9', '#a98fc9', '#d8b25e', '#cf6a5f', '#8fb585']
    }),
    theme('Blood Moon', {
        surface: '#100c0e', surfaceAlt: '#1b1417',
        accent: '#d24b4b', onAccent: '#100c0e', accentText: '#e26a68', accentDeep: '#5c2226', muted: '#aa9fa2',
        labels: ['#3f5f8f', '#7a4a8c', '#85602a', '#a83238', '#4d6b52'],
        lines: ['#86a2d0', '#b58ac6', '#cfae74', '#e26a68', '#93b59a']
    }),
    // Made for the layouts in worlds.css
    theme('Cyber Yellow', {
        surface: '#0b0c11', surfaceAlt: '#13151d',
        accent: '#f7e017', onAccent: '#0b0c11', accentDeep: '#14626c', muted: '#a3a9b3',
        labels: ['#0f7482', '#8a3fa0', '#7d6a12', '#b8303f', '#2f7a55'],
        lines: ['#2fd9ea', '#c77be0', '#f7e017', '#ff4d5e', '#5fd39a']
    }),
    theme('Harvest', {
        surface: '#17261c', surfaceAlt: '#1f3324',
        accent: '#f2b03d', onAccent: '#17261c', accentDeep: '#7a4a20', muted: '#a9b8a6',
        labels: ['#2f6f9c', '#7a4fa0', '#965c1c', '#a8423a', '#3f7a35'],
        lines: ['#7cb8dd', '#b892da', '#f2b03d', '#e57d6c', '#8fca7c']
    }),
    theme('Crimson Steel', {
        surface: '#131314', surfaceAlt: '#1e1e20',
        accent: '#d93c33', onAccent: '#ffffff', accentText: '#ee6d63', accentDeep: '#54201d', muted: '#a6a6a9',
        labels: ['#48637c', '#6c5784', '#7d6233', '#a3332d', '#54704a'],
        lines: ['#8eacc7', '#ab95c6', '#c9a563', '#ee6d63', '#97b58b']
    }),
    theme('Ring World', {
        surface: '#0b141d', surfaceAlt: '#12202d',
        accent: '#5fc4f0', onAccent: '#0b141d', accentDeep: '#1f5270', muted: '#9db1c0',
        labels: ['#1f6f9c', '#5c5fb0', '#7d6836', '#a3443f', '#43744d'],
        lines: ['#5fc4f0', '#a3a6ee', '#dcbc6c', '#ee7a72', '#8dca99']
    }),
    theme('Golden Fist', {
        surface: '#0f0b1a', surfaceAlt: '#191229',
        accent: '#f3b62f', onAccent: '#0f0b1a', accentDeep: '#55268a', muted: '#aaa3bd',
        labels: ['#3b61b8', '#7d40bd', '#8a6212', '#b5323c', '#2f7560'],
        lines: ['#7fa0ee', '#b98af0', '#f3b62f', '#f0545c', '#6cc4a6']
    }),
    // Made for the layouts in worlds2.css
    theme('Overgrown', {
        surface: '#13150f', surfaceAlt: '#1d2017',
        accent: '#a3b56c', onAccent: '#13150f', accentDeep: '#465230', muted: '#a9ab9b',
        labels: ['#4b6a78', '#6d5f80', '#7c6436', '#8f4a3c', '#566b36'],
        lines: ['#93b3bf', '#b3a5c6', '#cdb27a', '#d18a78', '#a3b56c']
    }),
    theme('Loot Orange', {
        surface: '#1b1714', surfaceAlt: '#2b241e',
        accent: '#ffb01f', onAccent: '#1b1714', accentDeep: '#8a4514', muted: '#b5aba0',
        labels: ['#2468a8', '#8240b0', '#96600f', '#a83a2c', '#3c7a30'],
        lines: ['#4fa8f0', '#bf78ee', '#ff9a2b', '#f0604a', '#72cf5c']
    }),
    theme('Field Ops', {
        surface: '#0e1012', surfaceAlt: '#181b1e',
        accent: '#c3d84e', onAccent: '#0e1012', accentDeep: '#48532a', muted: '#a3a8ad',
        labels: ['#46657d', '#665a80', '#75632f', '#8f433b', '#4f6d3f'],
        lines: ['#8fb2cc', '#ada0cc', '#d0b866', '#dd7d72', '#9dc084']
    }),
    theme('Rift Orange', {
        surface: '#111718', surfaceAlt: '#1c2526',
        accent: '#ff7f33', onAccent: '#111718', accentDeep: '#24565a', muted: '#a2b0b0',
        labels: ['#24707a', '#6a5c8c', '#8f5a22', '#a0432f', '#44705a'],
        lines: ['#4fc3cf', '#ab9ed2', '#ff9d5c', '#f0705a', '#86bf9f']
    }),
    theme('Red Herb', {
        surface: '#0d0f0e', surfaceAlt: '#161a18',
        accent: '#c4342d', accentText: '#ea6f66', accentDeep: '#4d1b19', muted: '#a2a8a4',
        labels: ['#456478', '#67567d', '#79602e', '#9c302a', '#3f7046'],
        lines: ['#8cb0c6', '#a996c4', '#cbaa68', '#ea6f66', '#6fd07f']
    }),
    theme('Night Vision', {
        surface: '#050a06', surfaceAlt: '#0b130c',
        accent: '#7df58a', onAccent: '#050a06', accentDeep: '#235c2d', muted: '#93a896',
        labels: ['#2c6a66', '#4f6288', '#5f6a2c', '#8a3f38', '#2c7038'],
        lines: ['#6cd6cc', '#9db4e6', '#c6d66c', '#f07a6e', '#7df58a']
    }),
    // Made for the layouts in worlds3.css
    theme('Overworld', {
        surface: '#1a2350', surfaceAlt: '#232f68',
        accent: '#ffd84a', onAccent: '#1a2350', accentDeep: '#3f52a8', muted: '#b9c2e4',
        labels: ['#2f62b0', '#7a45b5', '#8a5a16', '#a83a3a', '#2f7538'],
        lines: ['#7cc0ff', '#cf9bff', '#ffab4a', '#ff8585', '#74e07e']
    }),
    theme('Ancient Red', {
        surface: '#14171a', surfaceAlt: '#1e2327',
        accent: '#c23c2a', accentText: '#ec7a66', accentDeep: '#4a1d17', muted: '#a5abb0',
        labels: ['#33628c', '#6c5494', '#84602a', '#9c3527', '#4c7032'],
        lines: ['#6fb2e2', '#b59ae0', '#e0b45c', '#ec7a66', '#9cc95a']
    }),
    theme('Basement', {
        surface: '#1d1411', surfaceAlt: '#2b1e19',
        accent: '#e8a598', onAccent: '#1d1411', accentDeep: '#6b2d27', muted: '#b9a69c',
        labels: ['#4a6880', '#74567e', '#86592c', '#9c3a32', '#5a6c38'],
        lines: ['#93bcd8', '#c4a2cf', '#dfae6e', '#e8897c', '#a9c07c']
    }),
    theme('Lantern', {
        surface: '#0e1114', surfaceAlt: '#171b20',
        accent: '#e6a54a', onAccent: '#0e1114', accentDeep: '#5a3a16', muted: '#a8a69d',
        labels: ['#42637a', '#665a80', '#85602a', '#934536', '#506a42'],
        lines: ['#8db3ca', '#ad9fc9', '#e6b76a', '#d98871', '#9dbb87']
    }),
    theme('Great Sea', {
        surface: '#0a479c', surfaceAlt: '#0d5ab8',
        accent: '#ffe98a', onAccent: '#0a3170', accentDeep: '#1f8fe8', muted: '#d8eafb',
        labels: ['#1f6da3', '#7553a8', '#97591a', '#b03f35', '#2c7544'],
        lines: ['#8fd8ff', '#cfb5ff', '#ffc170', '#ff9f92', '#8fe6a4']
    }),
    theme('Slate Blue', {
        surface: '#10191d', surfaceAlt: '#18252b',
        accent: '#5fd6f2', onAccent: '#10191d', accentDeep: '#1f5666', muted: '#a9babf',
        labels: ['#236b80', '#625a8c', '#8a5a22', '#9a4538', '#3f7048'],
        lines: ['#5fd6f2', '#b0a4dc', '#f29b38', '#ec7f6e', '#86cf8a']
    })
];
