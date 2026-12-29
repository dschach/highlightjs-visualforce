import fs from 'fs';
import { createRequire } from 'module';
import path from 'path';
import { fileURLToPath } from 'url';
import vm from 'vm';
import { globSync } from 'glob';
import 'should';
import hljsCore from '@highlightjs/cdn-assets/es/core.min.js';
import css from '@highlightjs/cdn-assets/es/languages/css.min.js';
import javascript from '@highlightjs/cdn-assets/es/languages/javascript.min.js';
import visualforceSource from '../src/languages/visualforce.js';
import visualforceEsm from '../dist/visualforce.es.js';
import visualforceEsmMin from '../dist/visualforce.es.min.js';

const visualforceCjs = createRequire(import.meta.url)('../dist/visualforce.cjs');
const here = path.dirname(fileURLToPath(import.meta.url));

function newInstance() {
	const hljs = hljsCore.newInstance();
	// Fail on grammar errors. Without this, Highlight.js shows plain text.
	hljs.debugMode();
	// The code in <style> and <script> needs these 2 languages.
	hljs.registerLanguage('css', css);
	hljs.registerLanguage('javascript', javascript);
	return hljs;
}

function instanceWith(grammar) {
	const hljs = newInstance();
	hljs.registerLanguage('visualforce', grammar);
	return hljs;
}

// Loads a file from dist/ the way a browser does: as a classic script that finds `hljs`
// in the global scope and registers the grammar with it.
function loadBrowserBuild(file) {
	const hljs = newInstance();
	vm.runInNewContext(fs.readFileSync(path.join(here, '../dist', file), 'utf8'), { hljs });
	return hljs;
}

const BUILDS = {
	'src/languages/visualforce.js': () => instanceWith(visualforceSource),
	'dist/visualforce.cjs': () => instanceWith(visualforceCjs),
	'dist/visualforce.es.js': () => instanceWith(visualforceEsm),
	'dist/visualforce.es.min.js': () => instanceWith(visualforceEsmMin),
	'dist/visualforce.js': () => loadBrowserBuild('visualforce.js'),
	'dist/visualforce.min.js': () => loadBrowserBuild('visualforce.min.js')
};

// The folder is not part of the pattern, because a folder name can hold special characters
// such as `[1]`, and Windows paths have backslashes.
const expects = globSync('*.expect.txt', { cwd: path.join(here, 'markup/visualforce'), absolute: true }).sort();

describe('visualforce', () => {
	// With no files, the loops below make no tests, and the run passes.
	it('should find the markup test files', () => {
		expects.should.not.be.empty();
	});

	Object.entries(BUILDS).forEach(([buildName, load]) => {
		describe(buildName, () => {
			let hljs;

			before(() => {
				hljs = load();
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
	});
});
