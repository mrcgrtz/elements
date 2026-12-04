/**
 * @see https://stylelint.io/user-guide/configure
 * @type {import('stylelint').Config}
 */
const config = {
	customSyntax: 'postcss-styled-syntax',
	extends: ['stylelint-config-standard', 'stylelint-prettier/recommended'],
	rules: {
		'property-layout-mappings': 'flow-relative',
		'unit-layout-mappings': 'flow-relative',
		'value-keyword-layout-mappings': 'flow-relative',
	},
};

export default config;
