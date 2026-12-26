# Visualforce - a highlight.js language grammar for the [Salesforce Platform](https://developer.salesforce.com)

[![NPM](https://nodei.co/npm/highlightjs-visualforce.png)](https://www.npmjs.com/package/highlightjs-visualforce)

![Salesforce Version](https://img.shields.io/badge/Winter_27-0d9dda?style=flat&logo=salesforce&logoColor=white&label=Salesforce%20Release)
![Salesforce API](https://img.shields.io/badge/68.0-0d9dda?style=flat&logo=salesforce&logoColor=white&label=Salesforce%20API)
[![npm version](https://img.shields.io/npm/v/highlightjs-visualforce)](https://www.npmjs.com/package/highlightjs-visualforce)
[![npm downloads](https://img.shields.io/npm/dt/highlightjs-visualforce)](https://www.npmjs.com/package/highlightjs-visualforce)
![install size](https://badgen.net/packagephobia/install/highlightjs-visualforce)
[![License](https://img.shields.io/github/license/dschach/highlightjs-visualforce)](https://github.com/highlightjs/highlightjs-visualforce/blob/main/LICENSE)
[![CDN download](https://badgen.net/badge/jsDelivr/download/blue?icon=jsdelivr)](https://cdn.jsdelivr.net/npm/highlightjs-visualforce/dist/apex.min.js)

A third-party [highlight.js](https://highlightjs.org/) grammar for Salesforce [Visualforce](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-intro-what-is-it.html) pages and components.

The language name is `visualforce`, and its alias is `vf`.

The grammar highlights the HTML and XML in a page, the code in `<script>` and `<style>`, and Visualforce expressions such as `{!account.Name}`. To highlight the code in `<script>` and `<style>`, also register the Highlight.js languages `javascript` and `css`.

## Usage

Simply include the Highlight.js library in your webpage or Node app, then load this module.

### Static website or simple usage

Simply load the module after loading Highlight.js. You'll use the minified version found in the `dist` directory. This module is just a CDN build of the grammar, so it will register itself as the Javascript is loaded.

```html
<script type="text/javascript" src="/path/to/highlight.min.js"></script>
<script type="text/javascript" src="/path/to/visualforce.min.js"></script>
<script type="text/javascript">
  hljs.highlightAll();
</script>
```

### Using directly from the UNPKG CDN

```html
<script type="text/javascript" src="https://unpkg.com/highlightjs-visualforce/dist/visualforce.min.js"></script>
```

- More info: <https://unpkg.com>

### With Node or another build system

If you're using Node / Webpack / Rollup / Browserify, etc, simply load the grammar module, then register it with Highlight.js.

CommonJS (Highlight.js v11):

```javascript
var hljs = require("highlight.js");
var hljsVisualforce = require("highlightjs-visualforce");

hljs.registerLanguage("visualforce", hljsVisualforce);
hljs.highlightAll();
```

ESM:

```javascript
import hljs from "highlight.js";
import hljsVisualforce from "highlightjs-visualforce";

hljs.registerLanguage("visualforce", hljsVisualforce);
hljs.highlightAll();
```

## Develop

Clone [highlight.js](https://github.com/highlightjs/highlight.js) and clone this repo into `extra/`:

```bash
git clone https://github.com/highlightjs/highlight.js.git
cd highlight.js
git clone https://github.com/dschach/highlightjs-visualforce.git extra/highlightjs-visualforce
npm install
```

Markup tests for extras:

```bash
ONLY_EXTRA=true npm run test-markup
```

Minified CDN files (`dist/visualforce.min.js` and `dist/visualforce.es.min.js`):

```bash
node tools/build.js -t cdn
```

You can also make the minified files without your own Highlight.js checkout. In this repo, run:

```bash
npm run build:cdn
```

The first time, the script clones Highlight.js into `node_modules/.cache/highlight.js`. Then it runs the same CDN build on `src/` and copies the 2 files into `dist/`.

To make all 5 files in `dist/` with 1 command, run `npm run build:all`.

Commit the generated `dist/` files.

In this repo, `npm test` / `npm run test-markup` installs highlight.js from npm, builds the ESM bundle, and runs markup fixtures against `dist/visualforce.es.js`.

### Developer page

To see the grammar in a browser, serve the repository folder:

```bash
python3 -m http.server 8080
```

Then open <http://localhost:8080/tools/developer.html>. Paste code into the page to see:

- The highlighted code, the time it took, and the relevance of the best and second-best languages.
- The HTML markup that Highlight.js made.
- The scope of each span, when you click "Show/hide structure".
- Any grammar error, because the page runs Highlight.js in debug mode.

The page loads the grammar from `src/languages/visualforce.js` by default, so you do not need to build after each change. Select `dist/visualforce.min.js` in the Grammar list to test the build. The page keeps your code, language, theme, and grammar in the browser's local storage.

To test your own themes, put the `.css` files in `tools/custom-themes/`.

### Build without Highlight.js

Self-contained ESM build (no highlight.js checkout):

```bash
npm run build
```

That writes `dist/visualforce.es.js`, `dist/visualforce.cjs`, and the CDN build `dist/visualforce.js` (`hljs.registerLanguage` at the bottom). Commit them.

### Releases

After a push to `main`, Release Please opens or updates a release pull request with the next version and the new `CHANGELOG.md` entries. When that pull request merges, Release Please tags the version and publishes a GitHub release. The same workflow then tests the released commit and stages the package on npm. A maintainer approves the staged version on npm before it is public.

## License

MIT. See [LICENSE](LICENSE).

The HTML and XML rules come from Highlight.js, which has the BSD 3-Clause license. See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
