import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const hljsVersion = require('highlight.js/package.json').version;
const banner = `/*! \`visualforce\` grammar built and tested with Highlight.js ${hljsVersion} */\n`;

export default {
	input: 'src/languages/visualforce.js',
	output: [
		{
			file: 'dist/visualforce.es.js',
			format: 'es',
			banner
		},
		{
			file: 'dist/visualforce.cjs',
			format: 'cjs',
			exports: 'default',
			banner
		},
		{
			file: 'dist/visualforce.js',
			format: 'iife',
			name: 'hljsVisualforce',
			banner,
			footer: 'hljs.registerLanguage("visualforce", hljsVisualforce);'
		}
	]
};
