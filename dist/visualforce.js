/*! `visualforce` grammar built and tested with Highlight.js 11.13.0 */

var hljsVisualforce = (function () {
	'use strict';

	/*
	Language: Visualforce
	Description: Markup of Salesforce Visualforce pages and components. The rules are still a placeholder.
	Author: David Schach (https://github.com/dschach)
	Category: template
	*/

	function visualforce (hljs) {
		return {
			name: 'Visualforce',
			aliases: ['vf'],
			keywords: {
				keyword: 'fn let',
				literal: 'true false'
			},
			contains: [
				hljs.HASH_COMMENT_MODE,
				{
					match: /"[^"]*"/,
					scope: 'string'
				}
			]
		};
	}

	return visualforce;

})();
hljs.registerLanguage("visualforce", hljsVisualforce);
