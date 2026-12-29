import fs from 'fs';
import { createRequire } from 'module';
import 'should';

const { version } = createRequire(import.meta.url)('@highlightjs/cdn-assets/package.json');
const read = (file) => fs.readFileSync(new URL(`../dist/${file}`, import.meta.url), 'utf8');

describe('banner', () => {
	// Projects that use this package read the Highlight.js version in the first line.
	['visualforce.cjs', 'visualforce.es.js', 'visualforce.es.min.js', 'visualforce.js', 'visualforce.min.js'].forEach((file) => {
		it(`should name the Highlight.js version in dist/${file}`, () => {
			read(file).split('\n')[0].should.equal(`/*! \`visualforce\` grammar compiled for Highlight.js ${version} */`);
		});
	});
});

describe('strict mode', () => {
	// ES modules are always strict. The other files need the directive, and it works only as
	// the first statement, so it is on the line after the banner.
	['visualforce.cjs', 'visualforce.js'].forEach((file) => {
		it(`should be on in dist/${file}`, () => {
			read(file).split('\n')[1].should.equal('"use strict";');
		});
	});

	// The minified file is the same as the Highlight.js CDN build, which puts the directive
	// inside the function that holds the grammar.
	it('should be on for the grammar in dist/visualforce.min.js', () => {
		read('visualforce.min.js').should.match(/\(\(\)=>\{"use strict";return /);
	});
});
