export default {
    extends: ['@commitlint/config-conventional'],rules: {
        'type-enum': [
            2,
            'always',
            [
                'feat',      // new feature
                'fix',       // bug fix
                'style',     // UI/CSS changes
                'refactor',  // code restructure
                'chore',     // config, dependencies
                'perf',      // performance
                'docs',      // documentation
                'test',      // tests
            ],
        ],
        'scope-enum': [
            2,
            'always',
            [
                'map',        // Leaflet map, markers, overlays
                'search',     // search bar, geocoding
                'api',        // OpenAQ, IQAir, WAQI API calls
                'ui',         // general UI components
                'auth',       // if you add user accounts
                'store',      // Redux store, slices, thunks
                'router',     // routing
                'config',     // vite, eslint, husky config
            ],
        ],
        'scope-case': [2, 'always', 'lower-case'],
        'subject-min-length': [2, 'always', 10],
        'subject-max-length': [2, 'always', 72],
    },
};