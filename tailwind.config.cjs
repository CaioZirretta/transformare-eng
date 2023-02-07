/** @type {import('tailwindcss').Config} */

module.exports = {
	content: ["./src/**/*.tsx", "index.html"],
	theme: {
		extend: {
			colors: {
				"t-blue": "#3352ff",
				"t-dark-purple": "#170535",
				"t-purple": "#170535",
				"t-beige": "#ded9c6",
				"t-gray": "#a6b2b9",
				"t-dark-gray": "#818b91",
				"t-black": "#1a1a1a",
				"t-white": "#fafafa",
				"t-yellow": "#ccad00",
				"t-lime": "#e8faca"
			},
			boxShadow: {
				"t-sm-gray": "0px 0px 10px -2px #818b91",
				"t-sm-black": "0px 0px 10px -2px #1a1a1a",
				"t-sm-beige": "0px 0px 10px -2px #ded9c6",
				"t-md-beige": "0px 0px 10px -2px #ded9c6",
			},
			backgroundImage: {
				'arrow-left': 'url("/svg/arrow-left.svg")',
				'arrow-right': 'url("/svg/arrow-right.svg")',
				'intro-base': 'url("/img/img_base.jpg")',
			},
			spacing: {
				'88': "22rem",
				'120': "30rem",
				'176': "44rem",
				'192': "48rem"
			},
			gridTemplateRows: {
				'10': 'repeat(10, minmax(0, 1fr))'
			},
			fontFamily: {
				'archia': "Archia Regular"
			}
		},
	},
	experimental: {
		applyComplexClasses: true,
	},
	plugins: [],
};
