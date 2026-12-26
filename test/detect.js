import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import 'should';
import hljs from 'highlight.js';
import visualforce from '../dist/visualforce.es.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const samples = path.join(here, 'detect/visualforce');

// These samples look like Visualforce, but they are not. When the samples with a comment
// fail after an update of Highlight.js, see the relevance of COMMENT in the grammar.
const OTHER_LANGUAGES = {
	'HTML with a comment': '<!DOCTYPE html>\n<html>\n  <!-- The menu -->\n  <body><p class="note">Hello &amp; welcome</p></body>\n</html>',
	'XML with a prefix': '<?xml version="1.0"?>\n<!-- 1 order -->\n<c:order xmlns:c="urn:orders"><c:total>5</c:total></c:order>',
	'JSX with {!': 'const App = () => <div>{!isOpen && <Menu items={items} />}{!ready && <p>Wait</p>}</div>;\nexport default App;',
	'minified JavaScript with {!': 'function f(a,b){!a&&b();if(b){!c&&d()}return function(){!e&&g()}}var x=f(1,2);',
	'Handlebars with {{!': '<div class="entry">\n  {{! a comment }}\n  {{#if author}}<h1>{{firstName}}</h1>{{/if}}\n</div>',
	'Aura component':
		'<aura:component controller="Hello">\n  <!-- The name -->\n  <aura:attribute name="name" type="String" />\n  <p onclick="{!c.go}">{!v.name}</p>\n</aura:component>',
	'Laravel Blade': '@extends("layouts.app")\n<div class="card">\n  <h1>{{ $title }}</h1>\n  {!! $user->bio !!}\n  <p>{!! $page !!}</p>\n</div>'
};

// The grammar must stop at each of these. Each one has a part that is illegal in Visualforce.
const ILLEGAL = {
	'<?php': '<ul>\n<?php foreach ($items as $item) { ?>\n</ul>',
	'<?=': '<li><?= $item ?></li>',
	'<%': '<li><%= item.name %></li>',
	'<aura:': '<aura:component controller="Hello"></aura:component>',
	'-> in an expression': '<p>{!$user->name}</p>',
	'!!} in an expression': '<p>{!! $page !!}</p>',
	'@ in an expression': '<p>{!@variables.name}</p>'
};

describe('automatic detection', () => {
	// The first language wins a tie, so register visualforce last, as a web page does.
	before(function () {
		// The first detection compiles every language, which can be slow.
		this.timeout(20000);
		hljs.unregisterLanguage('visualforce');
		hljs.registerLanguage('visualforce', visualforce);
		hljs.highlightAuto('');
	});

	fs.readdirSync(samples).forEach((file) => {
		it(`should detect ${file} as visualforce`, () => {
			hljs.highlightAuto(fs.readFileSync(path.join(samples, file), 'utf8')).language.should.equal('visualforce');
		});
	});

	Object.entries(OTHER_LANGUAGES).forEach(([name, code]) => {
		it(`should not detect ${name} as visualforce`, () => {
			hljs.highlightAuto(code).language.should.not.equal('visualforce');
		});
	});

	Object.entries(ILLEGAL).forEach(([name, code]) => {
		it(`should stop at ${name}`, () => {
			hljs.highlight(code, { language: 'visualforce', ignoreIllegals: false }).illegal.should.equal(true);
		});
	});

	it('should prefer xml in a tie, in each order', () => {
		const code = '<p class="note">Hello</p>';
		hljs.highlightAuto(code, ['visualforce', 'xml']).language.should.equal('xml');
		hljs.highlightAuto(code, ['xml', 'visualforce']).language.should.equal('xml');
	});
});
