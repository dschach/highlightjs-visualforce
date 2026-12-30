# Visualforce - a highlight.js language grammar for the [Salesforce Platform](https://developer.salesforce.com)

[![NPM](https://nodei.co/npm/highlightjs-visualforce.png)](https://www.npmjs.com/package/highlightjs-visualforce)

![Salesforce Version](https://img.shields.io/badge/Winter_27-0d9dda?style=flat&logo=salesforce&logoColor=white&label=Salesforce%20Release)
![Salesforce API](https://img.shields.io/badge/68.0-0d9dda?style=flat&logo=salesforce&logoColor=white&label=Salesforce%20API)
[![npm version](https://img.shields.io/npm/v/highlightjs-visualforce)](https://www.npmjs.com/package/highlightjs-visualforce)
[![npm downloads](https://img.shields.io/npm/dt/highlightjs-visualforce)](https://www.npmjs.com/package/highlightjs-visualforce)
![install size](https://badgen.net/packagephobia/install/highlightjs-visualforce)
[![License](https://img.shields.io/github/license/dschach/highlightjs-visualforce)](https://github.com/dschach/highlightjs-visualforce/blob/main/LICENSE)
[![CDN download](https://badgen.net/badge/jsDelivr/download/blue?icon=jsdelivr)](https://cdn.jsdelivr.net/npm/highlightjs-visualforce/dist/visualforce.min.js)

[![open issues](https://badgen.net/github/open-issues/dschach/highlightjs-visualforce?label=issues)](https://github.com/dschach/highlightjs-visualforce/issues)

A [Highlight.js](https://highlightjs.org/) language definition for [Visualforce](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-intro-what-is-it.html), the Salesforce markup language for pages (`.page` files) and components (`.component` files).

## What it highlights

- The HTML and XML in a page: tags, attributes, comments, entities, and declarations.
- Visualforce expressions, such as `{!IF(count > 1, $Label.Many, account.Name)}`. They work in text, in attribute values, and inside `<script>` and `<style>` tags.
- The parts of each expression: global variables such as `$User` and `$CurrentPage`, functions, properties, strings, numbers, literals, and operators.
- JavaScript in `<script>` tags, and CSS in `<style>` tags.

The language name is `visualforce`, and its alias is `vf`.

## Requirements

- Highlight.js 11, from version 11.11.0. See [Highlight.js compatibility](#highlightjs-compatibility).
- The Highlight.js languages `javascript` and `css`, to highlight the code in `<script>` and `<style>` tags. The standard Highlight.js builds include both. Without them, that code has no color, and the rest of the page works.
- A JavaScript engine with regular expression lookbehind. Safari supports lookbehind from version 16.4.

## Highlight.js compatibility

| `highlightjs-visualforce` | Highlight.js |
| ------------------------- | ------------ |
| Version 1                 | Version 11   |

Version 2 of `highlightjs-visualforce` will be compatible with version 12 of Highlight.js, when version 12 is released.

### Prepare for Highlight.js 12

Highlight.js 12 will remove language auto-detection. `highlightAuto` will no longer exist, and `highlightAll` will not highlight a block that has no language. You can make these changes now, because they also work with version 11:

- Add the language to each code block: `<pre><code class="language-visualforce">`. The short name `language-vf` also works.
- Replace `hljs.highlightAuto(code)` with `hljs.highlight(code, { language: "visualforce" })`.

If every block without a language on your page is Visualforce, set the language before you highlight:

```js
document.querySelectorAll("pre:not([class]) > code:not([class])").forEach((block) => block.classList.add("language-visualforce"));
hljs.highlightAll();
```

## Installation

```bash
npm install highlight.js highlightjs-visualforce
```

A web page can also load the files from a CDN, with no installation.

## Usage

### In a web page

Load this grammar after Highlight.js. The file in `dist` registers itself when it loads.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@highlightjs/cdn-assets@11/styles/github.min.css" />
<script src="https://cdn.jsdelivr.net/npm/@highlightjs/cdn-assets@11/highlight.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/highlightjs-visualforce/dist/visualforce.min.js"></script>
<script>
  hljs.highlightAll();
</script>
```

Mark each code block with the language. In the HTML of your page, write `<` as `&lt;` and `&` as `&amp;`, so that the browser shows the code and does not run it:

```html
<pre><code class="language-visualforce">&lt;apex:page controller="InvoiceController"&gt;
  &lt;apex:outputText value="{!$User.FirstName}" /&gt;
&lt;/apex:page&gt;
</code></pre>
```

The short name also works: `class="language-vf"`.

The same files are on [UNPKG](https://unpkg.com):

```html
<script src="https://unpkg.com/highlightjs-visualforce/dist/visualforce.min.js"></script>
```

### In a web page, with ES modules

```html
<script type="module">
  import hljs from "https://cdn.jsdelivr.net/npm/@highlightjs/cdn-assets@11/es/highlight.min.js";
  import visualforce from "https://cdn.jsdelivr.net/npm/highlightjs-visualforce/dist/visualforce.es.min.js";

  hljs.registerLanguage("visualforce", visualforce);
  hljs.highlightAll();
</script>
```

### With Node.js or a build system

ES module:

```js
import hljs from "highlight.js";
import visualforce from "highlightjs-visualforce";

hljs.registerLanguage("visualforce", visualforce);
const html = hljs.highlight("<p>{!account.Name}</p>", { language: "visualforce" }).value;
```

CommonJS:

```js
const hljs = require("highlight.js");
const visualforce = require("highlightjs-visualforce");

hljs.registerLanguage("visualforce", visualforce);
const html = hljs.highlight("<p>{!account.Name}</p>", { language: "visualforce" }).value;
```

To load only the languages that you need, use the core of Highlight.js:

```js
import hljs from "highlight.js/lib/core";
import css from "highlight.js/lib/languages/css";
import javascript from "highlight.js/lib/languages/javascript";
import visualforce from "highlightjs-visualforce";

hljs.registerLanguage("css", css);
hljs.registerLanguage("javascript", javascript);
hljs.registerLanguage("visualforce", visualforce);
```

If you also use the language `xml` and automatic detection, register `xml` before `visualforce`. The grammar reads a detection value from it. The standard Highlight.js builds already do this.

## Automatic detection

This section applies to Highlight.js 11 only, because [Highlight.js 12 will remove automatic detection](#prepare-for-highlightjs-12).

When a code block does not name its language, Highlight.js selects the language that fits best. The tags of the standard components, such as `<apex:page>` and `<messaging:emailTemplate>`, and the global variables, such as `$Label`, are the strongest signs of Visualforce.

Some languages look like Visualforce, because they also have tags or expressions in braces. The grammar does not match PHP, JSP, ERB, Laravel Blade, and Agent Script code in automatic detection, and it does not match Aura code with `<aura:` or `<lightning:` tags.

Detection is not certain for short code, or for a page with almost no Visualforce tags. Use the class `language-visualforce` when you know the language.

## Highlight scopes

The grammar uses only standard Highlight.js scopes, so each [Highlight.js theme](https://highlightjs.org/demo) works without changes. The demo page lets you compare 6 themes.

| Visualforce                                                         | Scope               |
| ------------------------------------------------------------------- | ------------------- |
| Tags, such as `<apex:page>`                                         | `tag`               |
| Tag names, such as `apex:page`                                      | `name`              |
| Attribute names                                                     | `attr`              |
| Attribute values, and strings in an expression                      | `string`            |
| `{!...}` expressions                                                | `subst`             |
| Global variables, such as `$User` and `$Label`                      | `variable.language` |
| Function names before `(`, such as `IF` and `URLFOR`                | `built_in`          |
| Names after a dot, such as `.Name`                                  | `property`          |
| Numbers, also negative numbers                                      | `number`            |
| `true`, `false`, and `null`                                         | `literal`           |
| Operators, such as `&&`, `==`, and `+`                              | `operator`          |
| Entities, such as `&nbsp;`                                          | `symbol`            |
| Comments                                                            | `comment`           |
| Declarations, such as `<!DOCTYPE html>` and `<?xml version="1.0"?>` | `meta.processing`   |

The code in `<script>` and `<style>` tags has the scopes of the JavaScript and CSS grammars.

## Work on this repository

### Set up

You need Node.js 22.22.1 or later, because lint-staged 17 needs that version, and Python 3 for the preview. The CI jobs use the version in `.node-version`. We recommend nvm to manage more than one Node.js version.

```bash
git clone https://github.com/dschach/highlightjs-visualforce.git
cd highlightjs-visualforce
npm install
```

The build and the tests use only the npm dependencies. You do not need a copy of the [Highlight.js](https://github.com/highlightjs/highlight.js) repository.

### Build

```bash
npm run build
```

This uses Rollup and terser (`rollup.config.mjs`) to make the 5 files in `dist` from `src/languages/visualforce.js`. The first line of each file names the Highlight.js version that it was built with. The files are committed, and CI checks that they match the source. After a change to the grammar, build them again and commit them.

The 2 minified files, `dist/visualforce.min.js` and `dist/visualforce.es.min.js`, are the same as the files that the Highlight.js CDN build makes. The `extra-build` job in `.github/workflows/ci.yml` checks this.

### Test

```bash
npm test
```

The command builds `dist` first, and then runs the tests:

- The `dist` tests check that the first line of each file names the Highlight.js version, and that strict mode is on.
- The markup tests compare the highlighted output of each file in `test/markup/visualforce` with its `.expect.txt` file. They run against the source file and against each file in `dist`.
- The detection tests check that Highlight.js detects the samples in `test/detect/visualforce` as Visualforce, and that it does not detect samples of other languages as Visualforce.

### Preview

To see the grammar in a browser, start a web server in this folder:

```bash
npm run preview
```

The command prints the address of the developer page, <http://localhost:8080/tools/developer.html>. Paste code into the page to see:

- The highlighted code, and the time it took.
- The HTML markup that Highlight.js made.
- The scope of each span, when you click "Show/hide structure".
- Any grammar error, because the page runs Highlight.js in debug mode.

You can select a theme and the grammar: the source file, the built file, or the published version. Use the published version to compare the colors before and after a change. The source file is the default, so you do not need to build after each change. The themes come from `tools/custom-themes` and the installed `@highlightjs/cdn-assets` package. The page always uses the language in the Language list, and does not detect the language. It keeps your code, language, theme, and grammar in the browser's local storage.

To test your own themes, put the `.css` files in `tools/custom-themes`. The themes `apex-monokai` and `apex-light` in that folder are copies of the [highlightjs-apex](https://github.com/highlightjs/highlightjs-apex) themes.

The demo page is at <http://localhost:8080/demo/>. It loads `dist/visualforce.min.js`.

### Format

CI runs the first command. The second command fixes the format.

```bash
npm run prettier:verify
npm run prettier
```

### Commits

`npm install` sets up the Husky git hooks:

- The `commit-msg` hook runs `scripts/lint-commit-msg.cjs`. Each commit title must be a Conventional Commit with a scope, such as `fix(grammar): end a string at a line break`.
- The `pre-commit` hook runs lint-staged, which formats the staged files with Prettier.

### Files

| Path                           | Contents                                                         | In the npm package |
| ------------------------------ | ---------------------------------------------------------------- | ------------------ |
| `src/languages/visualforce.js` | The language definition (ES module)                              | Yes                |
| `dist/visualforce.min.js`      | Browser build that registers itself with the global `hljs`       | Yes                |
| `dist/visualforce.js`          | Browser build, not minified                                      | Yes                |
| `dist/visualforce.es.min.js`   | ES module build                                                  | Yes                |
| `dist/visualforce.es.js`       | ES module build, not minified                                    | Yes                |
| `dist/visualforce.cjs`         | CommonJS build, which `require("highlightjs-visualforce")` loads | Yes                |
| `test/markup/visualforce`      | Markup tests                                                     | No                 |
| `test/detect/visualforce`      | Language detection tests                                         | No                 |
| `rollup.config.mjs`            | Build settings                                                   | No                 |
| `demo/index.html`              | Demo page                                                        | No                 |
| `tools/developer.html`         | Developer page                                                   | No                 |
| `tools/custom-themes`          | Your own themes for the developer page                           | No                 |

## Related grammars

- [highlightjs-apex](https://github.com/highlightjs/highlightjs-apex) highlights Apex classes and triggers, and SOQL.
- [highlightjs-agentscript](https://github.com/dschach/highlightjs-agentscript) highlights Agent Script, the language for Agentforce agents.

## Contributing

Issues and pull requests are welcome.

## License

[MIT](LICENSE)

The HTML and XML rules come from Highlight.js, which has the BSD 3-Clause license. See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
