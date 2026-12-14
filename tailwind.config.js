module.exports = {
	mode: 'jit',
	content: [
		'./pages/**/*.{js,ts,jsx,tsx}',
		'./components/**/*.{js,ts,jsx,tsx}',
		'./app/**/*.{js,ts,jsx,tsx}'
	],
	darkMode: 'class',
	theme: {
		extend: {
			// Content width for header, main and footer. Wide enough to fill a laptop
			// screen; capped so text lines stay readable on very large monitors.
			maxWidth: {
				site: '1440px',
			},
			// Matte "warm paper" palette: off-white page, warm charcoal in dark mode
			colors: {
				paper: '#F5F2EC',
				charcoal: '#1C1B19',
				ink: '#1F1D1A',
				bone: '#EDE9E2',
				// Text accents. DEFAULT is for the light paper background, `light`
				// for dark mode; both pass WCAG AA (4.5:1) on their background.
				terracotta: {DEFAULT: '#A84A28', light: '#E08A63'}, // headings, links
				sage: {DEFAULT: '#4E7252', light: '#9DC09F'},       // my name in author lists
				ochre: {DEFAULT: '#8A6418', light: '#D9B25E'},      // venues, small details
			},
		},
	},
	variants: {
		extend: {
			filter: ['hover'],
		},
	}
}
