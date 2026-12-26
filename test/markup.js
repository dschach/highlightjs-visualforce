import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { globSync } from 'glob';
import 'should';
import hljs from 'highlight.js/lib/core';
import css from 'highlight.js/lib/languages/css';
import javascript from 'highlight.js/lib/languages/javascript';
import visualforce from '../dist/visualforce.es.js';

// The code in <style> and <script> needs these 2 languages.
hljs.registerLanguage('css', css);
hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('visualforce', visualforce);

const here = path.dirname(fileURLToPath(import.meta.url));
const expects = globSync(path.join(here, 'markup/visualforce/*.expect.txt'));

describe('visualforce', () => {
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
