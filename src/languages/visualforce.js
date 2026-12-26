/*
Language: Visualforce
Description: Markup of Salesforce Visualforce pages and components. The rules are still a placeholder.
Author: David Schach (https://github.com/dschach)
Category: template
*/

export default function (hljs) {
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
