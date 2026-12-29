import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { globSync } from 'glob';
import 'should';
import hljs from '@highlightjs/cdn-assets/es/core.min.js';
import css from '@highlightjs/cdn-assets/es/languages/css.min.js';
import javascript from '@highlightjs/cdn-assets/es/languages/javascript.min.js';
import visualforce from '../dist/visualforce.es.js';

// The code in <style> and <script> needs these 2 languages.
hljs.registerLanguage('css', css);
hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('visualforce', visualforce);

const here = path.dirname(fileURLToPath(import.meta.url));
// The folder is not part of the pattern, because a folder name can hold special characters
// such as `[1]`, and Windows paths have backslashes.
const expects = globSync('*.expect.txt', { cwd: path.join(here, 'markup/visualforce'), absolute: true }).sort();

describe('visualforce', () => {
	// With no files, the loop below makes no tests, and the run passes.
	it('should find the markup test files', () => {
		expects.should.not.be.empty();
	});

	expects.forEach((filename) => {
		const name = path.basename(filename, '.expect.txt');
		const skipped = name.endsWith('.skip');
		const run = skipped ? it.skip : it;
		run(`should markup ${name}`, () => {
			const source = fs.readFileSync(filename.replace(/\.expect/, ''), 'utf8');
			const expected = fs.readFileSync(filename, 'utf8');
			hljs.highlight(source, { language: 'visualforce' }).value.trim().should.equal(expected.trim());
		});
	});
});
