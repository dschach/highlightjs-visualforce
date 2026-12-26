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

		/* ----------------------------------------------------------- EXPRESSIONS */

		// Plan B is active: each part inside `{! }` has its own scope.
		// Plan C also gives the braces and the names a scope. To use it, remove the comment
		// marks from the line or lines below each "Plan C" comment.

		const EXPRESSION_STRING = {
			scope: 'string',
			match: /'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"/,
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
				EXPRESSION_STRING,
				// ENTITY and NUMBER must be before OPERATOR, because they can start with `&` or `-`.
				ENTITY,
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

		// The relevance is the same as in the xml grammar of Highlight.js 11.13. Without it, a
		// page with comments is detected as xml. Later versions of xml.js use the default of 1:
		// when they are released, remove the value here.
		const COMMENT = hljs.COMMENT(/<!--/, /--!?>/, { relevance: 10 });

		const CDATA = {
			begin: /<!\[CDATA\[/,
			end: /\]\]>/,
			relevance: 10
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
			variants: [{ begin: /"/, end: /"/, contains: [EXPRESSION, ENTITY] }, { begin: /'/, end: /'/, contains: [EXPRESSION, ENTITY] }, { begin: /[^\s"'=<>`]+/ }]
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

		// A tag that holds code in another language. `<script src="a.js" />` holds no code, so
		// it is an ordinary tag.
		const codeTag = (name, subLanguage) => ({
			scope: 'tag',
			begin: regex.concat('<', name, /(?=[\s>])(?![^>]*\/>)/),
			end: />/,
			keywords: { name },
			contains: [ATTRIBUTES],
			starts: {
				end: regex.concat('</', name, '>'),
				returnEnd: true,
				subLanguage,
				contains: [EXPRESSION]
			}
		});

		const STYLE_TAG = codeTag('style', 'css');
		const SCRIPT_TAG = codeTag('script', 'javascript');

		const OPEN_TAG = {
			scope: 'tag',
			begin: regex.concat(/<(?!aura:)/, regex.lookahead(regex.concat(TAG_NAME_RE, /(?:\/?>|\s)/))),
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

		// `<apex:page>`. Only Visualforce has the prefix `apex`.
		const APEX_TAG = hljs.inherit(OPEN_TAG, { begin: /<(?=apex:[a-z])/, relevance: 10 });

		const CLOSE_TAG = {
			scope: 'tag',
			begin: regex.concat(/<\//, regex.lookahead(regex.concat(TAG_NAME_RE, />/))),
			contains: [
				{ scope: 'name', begin: TAG_NAME_RE, relevance: 0 },
				{ begin: />/, relevance: 0, endsParent: true }
			]
		};

		/* --------------------------------------------------------------- ILLEGAL */

		// The start of code in other languages, which stops the detection as Visualforce:
		// `<?php`, `<?=`, `<%` (JSP, ERB), and `<aura:component>`. PROCESSING_INSTRUCTION and
		// OPEN_TAG must not match these, because Highlight.js tries `contains` before `illegal`.
		const ILLEGAL_IN_PAGE = [/<\?(?:php|=)/, /<%/, /<aura:/];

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
				COMMENT,
				CDATA,
				DECLARATION,
				XML_DECLARATION,
				PROCESSING_INSTRUCTION,
				// These 3 rules must be before OPEN_TAG, which also matches their tags.
				STYLE_TAG,
				SCRIPT_TAG,
				APEX_TAG,
				OPEN_TAG,
				CLOSE_TAG
			]
		};
	}

	return visualforce;

})();
hljs.registerLanguage("visualforce", hljsVisualforce);
