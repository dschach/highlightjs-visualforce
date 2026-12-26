/*! `visualforce` grammar built and tested with Highlight.js 11.13.0 */

var hljsVisualforce = (function () {
	'use strict';

	/*
	Language: Visualforce
	Description: Markup of Salesforce Visualforce pages and components.
	Author: David Schach (https://github.com/dschach)
	Website: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-intro-what-is-it.html
	Category: template

	The HTML and XML rules come from src/languages/xml.js of Highlight.js, with changes.
	Copyright (c) 2006, Ivan Sagalaev. BSD 3-Clause License, see THIRD-PARTY-NOTICES.md.
	*/

	/** @type LanguageFn */
	function visualforce (hljs) {
		const regex = hljs.regex;

		/* ----------------------------------------------------------------- NAMES */

		// The Unicode letter class covers almost all names that XML permits.
		const TAG_NAME_RE = regex.concat(/[\p{L}_]/u, regex.optional(/[\p{L}0-9_.-]*:/u), /[\p{L}0-9_.-]*/u);
		const ATTRIBUTE_NAME_RE = /[\p{L}0-9._:-]+/u;

		// `&amp;`, `&#160;`, `&#xa0;`
		const ENTITY = {
			scope: 'symbol',
			match: /&[a-z]+;|&#[0-9]+;|&#x[a-f0-9]+;/
		};

		// `&frac12;`. The xml grammar does not match these, so they must not add relevance: if they
		// do, HTML is detected as Visualforce.
		const ENTITY_WITH_DIGITS = {
			scope: 'symbol',
			match: /&[a-z]+[0-9][a-z0-9]*;/,
			relevance: 0
		};

		// https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global.html
		// `$RemoteAction` is not in that list, but the JavaScript remoting pages of the guide use it.
		const GLOBAL_VARIABLES = [
			'Action',
			'Api',
			'Asset',
			'Cache',
			'Component',
			'ComponentLabel',
			'CurrentPage',
			'FieldSet',
			'Label',
			'MessageChannel',
			'Network',
			'ObjectType',
			'Organization',
			'Page',
			'Permission',
			'Profile',
			'RemoteAction',
			'Resource',
			'SControl',
			'Setup',
			'Site',
			'System',
			'User',
			'UserRole'
		];

		// https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref.html
		// Only Visualforce has tags with these namespaces, such as `<apex:page>`.
		const NAMESPACES = ['apex', 'chatter', 'chatteranswers', 'ideas', 'knowledge', 'liveAgent', 'messaging'];

		// Other XML can have the namespaces of these standard components, and Aura has
		// `<wave:waveDashboard>`. So this list has the complete names.
		const COMPONENTS = [
			'analytics:reportChart',
			'flow:interview',
			'site:googleAnalyticsTracking',
			'site:previewAsAdmin',
			'social:profileViewer',
			'support:caseArticles',
			'support:caseFeed',
			'support:caseUnifiedFiles',
			'support:clickToDial',
			'support:portalPublisher',
			'topics:widget',
			'wave:dashboard'
		];

		/* ----------------------------------------------------------- EXPRESSIONS */

		// Plan B is active: each part inside `{! }` has its own scope.
		// Plan C also gives the braces and the names a scope. To use it, remove the comment
		// marks from the line or lines below each "Plan C" comment.

		const EXPRESSION_STRING = {
			scope: 'string',
			match: /'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"/,
			relevance: 0
		};

		// `&quot;Late&quot;`, `&#39;Late&#39;`: a string in an attribute value can use entities.
		const ENTITY_STRING = {
			scope: 'string',
			match: regex.either(/&quot;(?:\\.|(?!&quot;)[^"\\\n])*&quot;/, /&(?:#39|apos);(?:\\.|(?!&(?:#39|apos);)[^'\\\n])*&(?:#39|apos);/),
			relevance: 0
		};

		// `\'` outside a string, which occurs only after a string that has no end. Without this
		// rule, each `\'` starts a new search for the end, and a long text takes many seconds.
		const ESCAPED_QUOTE = {
			match: /\\['"&\\]/,
			relevance: 0
		};

		// `$Label`, `$CurrentPage`. Other languages have `{!`, but not `{!$Label`.
		const GLOBAL_VARIABLE = {
			scope: 'variable.language',
			match: regex.concat(/\$/, regex.either(...GLOBAL_VARIABLES), /\b/),
			relevance: 10
		};

		// Each other name that starts with `$`, such as a new global variable that is not in the
		// list. Minified JavaScript also has `{!$a`, so the relevance is low.
		const OTHER_GLOBAL_VARIABLE = {
			scope: 'variable.language',
			match: /\$[a-z]\w*/,
			relevance: 1
		};

		const LITERAL = {
			scope: 'literal',
			match: /\b(?:true|false|null)\b/,
			relevance: 0
		};

		// `IF(`, `JSENCODE(`
		const FUNCTION_CALL = {
			scope: 'built_in',
			match: /\b[a-z_]\w*(?=\s*\()/,
			relevance: 0
		};

		// The names after a dot: `.Name`, `.parameters`
		const PROPERTY = {
			match: [/\./, /[a-z_]\w*/],
			scope: { 2: 'property' },
			relevance: 0
		};

		// `-5` is a negative number at the start of an expression, and after an operator, a
		// bracket, a comma, or an entity such as `&lt;`. In `a -5` and `a-5`, the `-` is an
		// operator.
		const NEGATIVE_SIGN_RE = /(?:-(?<=[=(,[+*/^<>&|!;-]\s*-))?/;
		const NUMBER = {
			scope: 'number',
			match: regex.concat(NEGATIVE_SIGN_RE, /(?:\b\d+(?:\.\d+)?|(?<![\w)\]])\.\d+)\b/),
			relevance: 0
		};

		// Plan C: the names that are not after a dot
		// const NAME = { scope: 'template-variable', match: /\b[a-z_]\w*/, relevance: 0 };

		// These are never in a Visualforce expression, but they are in `{! }` of other languages:
		// `{!! $user->name !!}` in Laravel Blade, and `{!@variables.name}` in Agent Script.
		const ILLEGAL_IN_EXPRESSION = /->|!!\}|@/;

		// Highlight.js tries `contains` before `illegal`, so OPERATOR must not match `->` or `!!}`.
		const OPERATOR = {
			scope: 'operator',
			match: /&&|\|\||==|!=|<>|<=|>=|[+*/^=<>&]|-(?!>)|!(?!!\})/,
			relevance: 0
		};

		// `{!IF(count > 1, $Label.Many, account.Name)}`
		const EXPRESSION = {
			scope: 'subst',
			begin: /\{!/,
			end: /\}/,
			illegal: ILLEGAL_IN_EXPRESSION,
			// Plan C: the braces
			// beginScope: 'template-variable',
			// endScope: 'template-variable',
			contains: [
				ESCAPED_QUOTE,
				EXPRESSION_STRING,
				// ENTITY_STRING must be before ENTITY, because it starts with an entity.
				ENTITY_STRING,
				// ENTITY and NUMBER must be before OPERATOR, because they can start with `&` or `-`.
				ENTITY,
				ENTITY_WITH_DIGITS,
				// GLOBAL_VARIABLE must be first, because the other rule also matches its names.
				GLOBAL_VARIABLE,
				OTHER_GLOBAL_VARIABLE,
				LITERAL,
				FUNCTION_CALL,
				PROPERTY,
				NUMBER,
				// Plan C: the names
				// NAME,
				OPERATOR
			]
		};

		/* ---------------------------------------------------------- DECLARATIONS */

		// A comment must have the same relevance as in the xml grammar. If it is lower, a page with
		// comments is detected as xml. If it is higher, HTML with comments is detected as
		// Visualforce. The value is 10 in Highlight.js 11.13 and 1 in later versions, so read it
		// from the xml grammar. That grammar must be registered before this one.
		const XML_COMMENT = hljs.getLanguage('xml')?.contains?.find((mode) => String(mode.begin) === '/<!--/');
		const COMMENT = hljs.COMMENT(/<!--/, /--!?>/, { relevance: XML_COMMENT?.relevance ?? 1 });

		const CDATA = {
			begin: /<!\[CDATA\[/,
			end: /\]\]>/,
			relevance: 10,
			contains: [EXPRESSION]
		};

		const DECLARATION_KEYWORD = {
			begin: /\s/,
			contains: [
				{
					scope: 'keyword',
					begin: /#?[a-z_][a-z1-9_-]+/,
					illegal: /\n/
				}
			]
		};

		const DECLARATION_GROUP = hljs.inherit(DECLARATION_KEYWORD, { begin: /\(/, end: /\)/ });

		const DECLARATION_PARTS = [DECLARATION_KEYWORD, hljs.QUOTE_STRING_MODE, hljs.APOS_STRING_MODE, DECLARATION_GROUP];

		// `<!ENTITY nbsp "&#160;">` inside the brackets of a DOCTYPE
		const INNER_DECLARATION = {
			scope: 'meta.processing',
			begin: /<![a-z]/,
			end: />/,
			contains: DECLARATION_PARTS
		};

		const DECLARATION_BLOCK = {
			begin: /\[/,
			end: /\]/,
			contains: [INNER_DECLARATION]
		};

		// `<!DOCTYPE html>`
		const DECLARATION = {
			scope: 'meta.processing',
			begin: /<![a-z]/,
			end: />/,
			relevance: 10,
			contains: [...DECLARATION_PARTS, DECLARATION_BLOCK]
		};

		// `<?xml version="1.0"?>`
		const XML_DECLARATION = {
			scope: 'meta.processing',
			begin: /<\?xml/,
			end: /\?>/,
			relevance: 10,
			contains: [hljs.QUOTE_STRING_MODE]
		};

		const PROCESSING_INSTRUCTION = {
			scope: 'meta.processing',
			begin: /<\?(?!php)[a-z][a-z0-9]+/,
			end: /\?>/
		};

		/* ------------------------------------------------------------------ TAGS */

		const ATTRIBUTE_NAME = {
			scope: 'attr',
			begin: ATTRIBUTE_NAME_RE,
			relevance: 0
		};

		const ATTRIBUTE_STRING = {
			scope: 'string',
			endsParent: true,
			variants: [
				{ begin: /"/, end: /"/, contains: [EXPRESSION, ENTITY, ENTITY_WITH_DIGITS] },
				{ begin: /'/, end: /'/, contains: [EXPRESSION, ENTITY, ENTITY_WITH_DIGITS] },
				{ begin: /[^\s"'=<>`]+/ }
			]
		};

		const ATTRIBUTE_VALUE = {
			begin: /=\s*/,
			relevance: 0,
			contains: [ATTRIBUTE_STRING]
		};

		const ATTRIBUTES = {
			endsWithParent: true,
			illegal: /</,
			relevance: 0,
			contains: [ATTRIBUTE_NAME, ATTRIBUTE_VALUE]
		};

		// The end of `<script src="a.js" />`. A quoted value can hold a `>`.
		const SELF_CLOSING_RE = /(?:"[^"]*"|'[^']*'|[^"'>])*\/>/;

		// A tag that holds code in another language. `<script src="a.js" />` holds no code, so
		// it is an ordinary tag.
		const codeTag = (name, subLanguage) => ({
			scope: 'tag',
			begin: regex.concat('<', name, /(?=[\s>])/, '(?!', SELF_CLOSING_RE, ')'),
			end: />/,
			keywords: { name },
			contains: [ATTRIBUTES],
			starts: {
				end: regex.concat('</', name, /\s*>/),
				returnEnd: true,
				subLanguage,
				contains: [EXPRESSION]
			}
		});

		const STYLE_TAG = codeTag('style', 'css');
		const SCRIPT_TAG = codeTag('script', 'javascript');

		const OPEN_TAG = {
			scope: 'tag',
			begin: regex.concat(/<(?!(?:aura|lightning):)/, regex.lookahead(regex.concat(TAG_NAME_RE, /(?:\/?>|\s)/))),
			end: /\/?>/,
			contains: [
				{
					scope: 'name',
					begin: TAG_NAME_RE,
					relevance: 0,
					starts: ATTRIBUTES
				}
			]
		};

		// `<apex:page>`, `<messaging:emailTemplate>`, `<flow:interview>`
		const VISUALFORCE_NAME_RE = regex.either(regex.concat(regex.either(...NAMESPACES), /:[a-z]/), regex.concat(regex.either(...COMPONENTS), /[\s/>]/));
		const VISUALFORCE_TAG = hljs.inherit(OPEN_TAG, {
			begin: regex.concat('<', regex.lookahead(VISUALFORCE_NAME_RE)),
			relevance: 10
		});

		const CLOSE_TAG = {
			scope: 'tag',
			begin: regex.concat(/<\//, regex.lookahead(regex.concat(TAG_NAME_RE, />/))),
			contains: [
				{ scope: 'name', begin: TAG_NAME_RE, relevance: 0 },
				{ begin: /\s*>/, relevance: 0, endsParent: true }
			]
		};

		// `</apex:page >`, also with a line break before the `>`. The xml grammar does not match
		// these, so they must not add relevance: if they do, HTML is detected as Visualforce.
		const CLOSE_TAG_WITH_SPACE = hljs.inherit(CLOSE_TAG, {
			begin: regex.concat(/<\//, regex.lookahead(regex.concat(TAG_NAME_RE, /\s+>/))),
			relevance: 0
		});

		/* --------------------------------------------------------------- ILLEGAL */

		// The start of code in other languages, which stops the detection as Visualforce:
		// `<?php`, `<?=`, `<%` (JSP, ERB), and the Aura tags `<aura:component>` and
		// `<lightning:card>`. PROCESSING_INSTRUCTION and OPEN_TAG must not match these, because
		// Highlight.js tries `contains` before `illegal`.
		const ILLEGAL_IN_PAGE = [/<\?(?:php|=)/, /<%/, /<(?:aura|lightning):/];

		return {
			name: 'Visualforce',
			aliases: ['vf'],
			supersetOf: 'xml', // xml wins when both have the same relevance
			case_insensitive: true,
			unicodeRegex: true,
			illegal: ILLEGAL_IN_PAGE,
			contains: [
				EXPRESSION,
				ENTITY,
				ENTITY_WITH_DIGITS,
				COMMENT,
				CDATA,
				DECLARATION,
				XML_DECLARATION,
				PROCESSING_INSTRUCTION,
				// These 3 rules must be before OPEN_TAG, which also matches their tags.
				STYLE_TAG,
				SCRIPT_TAG,
				VISUALFORCE_TAG,
				OPEN_TAG,
				CLOSE_TAG,
				CLOSE_TAG_WITH_SPACE
			]
		};
	}

	return visualforce;

})();
hljs.registerLanguage("visualforce", hljsVisualforce);
