/*
Grammar: Example
Description: Replace this stub with your grammar.
Category: misc
*/

export default function (hljs) {
	return {
		name: 'Example',
		aliases: ['example'],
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
