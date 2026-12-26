# Changelog

## [1.1.1](https://github.com/dschach/highlightjs-visualforce/compare/v1.1.0...v1.1.1) (2026-12-26)


### 🐛 Bug Fixes

* **commit-lint:** check only the text that git keeps ([98d66b4](https://github.com/dschach/highlightjs-visualforce/commit/98d66b4e5a376b4dd23916aabc5033d292300431))
* **detection:** do not detect HTML with comments as Visualforce ([#11](https://github.com/dschach/highlightjs-visualforce/issues/11)) ([98d66b4](https://github.com/dschach/highlightjs-visualforce/commit/98d66b4e5a376b4dd23916aabc5033d292300431))
* **detection:** do not detect Lightning component tags as Visualforce ([98d66b4](https://github.com/dschach/highlightjs-visualforce/commit/98d66b4e5a376b4dd23916aabc5033d292300431))
* **detection:** recognize the tags of all standard components ([98d66b4](https://github.com/dschach/highlightjs-visualforce/commit/98d66b4e5a376b4dd23916aabc5033d292300431))
* **developer-page:** show the errors of a grammar that does not load ([98d66b4](https://github.com/dschach/highlightjs-visualforce/commit/98d66b4e5a376b4dd23916aabc5033d292300431))
* **grammar:** highlight entity strings, more entities, and CDATA ([98d66b4](https://github.com/dschach/highlightjs-visualforce/commit/98d66b4e5a376b4dd23916aabc5033d292300431))
* **grammar:** recognize more forms of closing and self-closing tags ([98d66b4](https://github.com/dschach/highlightjs-visualforce/commit/98d66b4e5a376b4dd23916aabc5033d292300431))
* **package:** allow imports of the files in dist and src ([98d66b4](https://github.com/dschach/highlightjs-visualforce/commit/98d66b4e5a376b4dd23916aabc5033d292300431))


### ⚡ Performance Improvements

* **grammar:** highlight an expression with an unclosed string quickly ([98d66b4](https://github.com/dschach/highlightjs-visualforce/commit/98d66b4e5a376b4dd23916aabc5033d292300431))


### 👷 Continuous Integration

* **release-please:** do not repeat the check of the minified files ([98d66b4](https://github.com/dschach/highlightjs-visualforce/commit/98d66b4e5a376b4dd23916aabc5033d292300431))
* **workflow:** pin the actions and limit the token to read access ([98d66b4](https://github.com/dschach/highlightjs-visualforce/commit/98d66b4e5a376b4dd23916aabc5033d292300431))

## 1.1.0 (2026-12-26)


### ✨ Features

* **detection:** detect Visualforce pages automatically ([f9ea189](https://github.com/dschach/highlightjs-visualforce/commit/f9ea189083b988e9eb42f1c930af171594663921))
* **detection:** do not detect code of other languages as Visualforce ([f9ea189](https://github.com/dschach/highlightjs-visualforce/commit/f9ea189083b988e9eb42f1c930af171594663921))
* **grammar:** highlight Visualforce markup and expressions ([#8](https://github.com/dschach/highlightjs-visualforce/issues/8)) ([f9ea189](https://github.com/dschach/highlightjs-visualforce/commit/f9ea189083b988e9eb42f1c930af171594663921))
* **tools:** add a developer page to test the grammar ([f9ea189](https://github.com/dschach/highlightjs-visualforce/commit/f9ea189083b988e9eb42f1c930af171594663921))


### 🔧 Miscellaneous Chores

* **renovate:** use the shared preset with dashboard approval ([c34aea3](https://github.com/dschach/highlightjs-visualforce/commit/c34aea36c78eb615ca70722774545eddfeac1f4d))


### ♻️ Refactors

* **grammar:** rename the placeholder grammar to visualforce ([#7](https://github.com/dschach/highlightjs-visualforce/issues/7)) ([4acf677](https://github.com/dschach/highlightjs-visualforce/commit/4acf677868c199510cd488f1fcfd3655099c762b))


### 🏗️ Build System

* **dist:** add a command that makes the minified files ([#3](https://github.com/dschach/highlightjs-visualforce/issues/3)) ([ea62a15](https://github.com/dschach/highlightjs-visualforce/commit/ea62a1523be6c32a97c98b11b5c84499a9ba8973))
* **hooks:** add Husky, lint-staged, Prettier, and a commit linter ([#1](https://github.com/dschach/highlightjs-visualforce/issues/1)) ([9a567d7](https://github.com/dschach/highlightjs-visualforce/commit/9a567d7034d3660bb83dbeb5dcab30ab0eeb0e7a))
* **template:** import the Highlight.js grammar template ([#2](https://github.com/dschach/highlightjs-visualforce/issues/2)) ([59e8dc1](https://github.com/dschach/highlightjs-visualforce/commit/59e8dc11fcb21ddd1daff2848f74aea6f243491d))


### 👷 Continuous Integration

* **dist:** ignore the Highlight.js version in the build checks ([ea62a15](https://github.com/dschach/highlightjs-visualforce/commit/ea62a1523be6c32a97c98b11b5c84499a9ba8973))
* **release-please:** open a release pull request after each merge ([#5](https://github.com/dschach/highlightjs-visualforce/issues/5)) ([757f1c2](https://github.com/dschach/highlightjs-visualforce/commit/757f1c21f572590ec5249c84bf0b6ea13ce16af2))
* **release-please:** stage each release on npm ([#9](https://github.com/dschach/highlightjs-visualforce/issues/9)) ([6696a56](https://github.com/dschach/highlightjs-visualforce/commit/6696a5677458a1045a66d8625b77f0db6f94c266))
* **workflows:** test each commit once and check the formatting ([#4](https://github.com/dschach/highlightjs-visualforce/issues/4)) ([c34aea3](https://github.com/dschach/highlightjs-visualforce/commit/c34aea36c78eb615ca70722774545eddfeac1f4d))


### 📝 Documentation

* **readme:** describe usage, detection, scopes, and files ([#10](https://github.com/dschach/highlightjs-visualforce/issues/10)) ([3f11efd](https://github.com/dschach/highlightjs-visualforce/commit/3f11efd212aad7e766e413f83e9324dc426c2f1b))
