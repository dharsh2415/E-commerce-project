/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                brown: {
                    50: '#fdf8f6',
                    100: '#f2e8e5',
                    200: '#eaddd7',
                    300: '#e0cec7',
                    400: '#d2bab0',
                    500: '#a1887f',
                    600: '#8d6e63',
                    700: '#795548',
                    800: '#5d4037',
                    900: '#3e2723',
                    950: '#2a1a17',
                },
                sandal: {
                    50: '#faf7f2',
                    100: '#f5efe6',
                    200: '#ebdccb',
                    300: '#e1c9b0',
                    400: '#d7b695',
                    500: '#cdb492', // Base Sandal
                    600: '#c59d74',
                    700: '#a47e5b',
                    800: '#856448',
                    900: '#6b503b',
                    950: '#3a2a1e',
                }
            }
        },
    },
    plugins: [],
}
