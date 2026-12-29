import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import 'should';
import hljsCore from '@highlightjs/cdn-assets/es/core.min.js';
import xml from '@highlightjs/cdn-assets/es/languages/xml.min.js';
import visualforce from '../dist/visualforce.es.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const samples = path.join(here, 'detect/visualforce');

// The tests use the published browser build of Highlight.js. It has no bundle with all
// languages, so register each one.
const hljs = hljsCore.newInstance();
const languageDir = new URL('.', import.meta.resolve('@highlightjs/cdn-assets/es/languages/xml.min.js'));
for (const file of fs.readdirSync(languageDir).sort()) {
	if (!file.endsWith('.min.js')) continue;
	const { default: grammar } = await import(new URL(file, languageDir));
	hljs.registerLanguage(file.replace('.min.js', ''), grammar);
}

// These samples look like Visualforce, but they are not. When the samples with a comment
// fail after an update of Highlight.js, see the relevance of COMMENT in the grammar.
const OTHER_LANGUAGES = {
	'HTML with a comment': '<!DOCTYPE html>\n<html>\n  <!-- The menu -->\n  <body><p class="note">Hello &amp; welcome</p></body>\n</html>',
	'HTML with a line break in its closing tags': '<p>\n  <a href="a.html">A</a\n  ><a href="b.html">B</a\n  ><a href="c.html">C</a\n  >\n</p>',
	'HTML with digits in its entities': '<p class="note">&frac12; &frac14; &sup2;</p>',
	'XML with a prefix': '<?xml version="1.0"?>\n<!-- 1 order -->\n<c:order xmlns:c="urn:orders"><c:total>5</c:total></c:order>',
	'JSX with {!': 'const App = () => <div>{!isOpen && <Menu items={items} />}{!ready && <p>Wait</p>}</div>;\nexport default App;',
	'minified JavaScript with {!': 'function f(a,b){!a&&b();if(b){!c&&d()}return function(){!e&&g()}}var x=f(1,2);',
	'Handlebars with {{!': '<div class="entry">\n  {{! a comment }}\n  {{#if author}}<h1>{{firstName}}</h1>{{/if}}\n</div>',
	'Aura component':
		'<aura:component controller="Hello">\n  <!-- The name -->\n  <aura:attribute name="name" type="String" />\n  <p onclick="{!c.go}">{!v.name}</p>\n</aura:component>',
	'Aura markup with no aura: tag': '<lightning:card title="Orders">\n  <lightning:button label="{!$Label.c.Save}" onclick="{!c.save}" />\n  <p>{!v.name}</p>\n</lightning:card>',
	'Laravel Blade': '@extends("layouts.app")\n<div class="card">\n  <h1>{{ $title }}</h1>\n  {!! $user->bio !!}\n  <p>{!! $page !!}</p>\n</div>'
};

// The grammar must stop at each of these. Each one has a part that is illegal in Visualforce.
const ILLEGAL = {
	'<?php': '<ul>\n<?php foreach ($items as $item) { ?>\n</ul>',
	'<?=': '<li><?= $item ?></li>',
	'<%': '<li><%= item.name %></li>',
	'<aura:': '<aura:component controller="Hello"></aura:component>',
	'<lightning:': '<lightning:card title="Orders"></lightning:card>',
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

	// 1 tag for each namespace of the standard components
	[
		'analytics:reportChart',
		'apex:page',
		'chatter:feed',
		'chatteranswers:login',
		'flow:interview',
		'ideas:listOutputLink',
		'knowledge:articleList',
		'liveAgent:clientChat',
		'messaging:emailTemplate',
		'site:previewAsAdmin',
		'social:profileViewer',
		'support:caseFeed',
		'topics:widget',
		'wave:dashboard'
	].forEach((name) => {
		it(`should give <${name}> a relevance of 10`, () => {
			hljs.highlight(`<${name}/>`, { language: 'visualforce' }).relevance.should.equal(10);
		});
	});

	['wave:waveDashboard', 'flow:step', 'c:orderList'].forEach((name) => {
		it(`should not give <${name}> a relevance of 10`, () => {
			hljs.highlight(`<${name}/>`, { language: 'visualforce' }).relevance.should.be.below(10);
		});
	});

	// The comments in xml.js have a relevance of 10 in Highlight.js 11.13, and 1 in later versions.
	[10, 1].forEach((relevance) => {
		it(`should use the comment relevance of xml when it is ${relevance}`, () => {
			const other = hljsCore.newInstance();
			other.registerLanguage('xml', (api) => {
				const language = xml(api);
				language.contains.find((mode) => String(mode.begin) === '/<!--/').relevance = relevance;
				return language;
			});
			other.registerLanguage('visualforce', visualforce);
			const comments = '<!-- 1 -->\n<!-- 2 -->\n<!-- 3 -->\n';
			other.highlightAuto(`${comments}<p class="note">Hello</p>`).language.should.equal('xml');
			other.highlightAuto(`${comments}<apex:page>Hello</apex:page>`).language.should.equal('visualforce');
		});
	});

	it('should highlight a long string that has no end in a short time', function () {
		this.timeout(2000);
		hljs.highlight(`{!'${"\\'".repeat(100000)}`, { language: 'visualforce' }).illegal.should.equal(false);
	});

	it('should prefer xml in a tie, in each order', () => {
		const code = '<p class="note">Hello</p>';
		hljs.highlightAuto(code, ['visualforce', 'xml']).language.should.equal('xml');
		hljs.highlightAuto(code, ['xml', 'visualforce']).language.should.equal('xml');
	});
});
