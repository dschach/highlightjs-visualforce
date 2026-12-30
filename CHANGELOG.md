# Changelog

## [1.68.1](https://github.com/dschach/highlightjs-visualforce/compare/v1.68.0...v1.68.1) (2026-12-30)


### 🔧 Miscellaneous Chores

* **developer:** remove the copies of the Apex themes ([#34](https://github.com/dschach/highlightjs-visualforce/issues/34)) ([2a87c95](https://github.com/dschach/highlightjs-visualforce/commit/2a87c95f73509f14b1b928cda65d06f33d27d7d3))


### 🏗️ Build System

* **glob:** update devDependency glob from 15.0.19 to 15.0.20 ([#31](https://github.com/dschach/highlightjs-visualforce/issues/31)) ([b4c2011](https://github.com/dschach/highlightjs-visualforce/commit/b4c201111b78fc8821f30f76e63ef0b63f33b868))

## [1.68.0](https://github.com/dschach/highlightjs-visualforce/compare/v1.1.1...v1.68.0) (2026-12-29)


### 🔧 Miscellaneous Chores

* **developer:** list all themes and remove auto-detection from the developer page ([#26](https://github.com/dschach/highlightjs-visualforce/issues/26)) ([3a01b3c](https://github.com/dschach/highlightjs-visualforce/commit/3a01b3c51d19038e0f6e355fc4789019da999746))
* **gitattributes:** keep the line endings of the test samples ([111e87d](https://github.com/dschach/highlightjs-visualforce/commit/111e87d05e2e8796144ddd9508f7a07378d42e2d))
* **husky:** stop a commit when the npm packages are missing ([111e87d](https://github.com/dschach/highlightjs-visualforce/commit/111e87d05e2e8796144ddd9508f7a07378d42e2d))
* **node:** update dependency node from v24.24.0 to v26.15.1 ([#21](https://github.com/dschach/highlightjs-visualforce/issues/21)) ([d5b7155](https://github.com/dschach/highlightjs-visualforce/commit/d5b71559f688afa5ead803f1c439e3c295a30237))
* **package:** remove a test script that nothing uses ([111e87d](https://github.com/dschach/highlightjs-visualforce/commit/111e87d05e2e8796144ddd9508f7a07378d42e2d))
* **release:** release as 1.68.0 ([#30](https://github.com/dschach/highlightjs-visualforce/issues/30)) ([c932cd7](https://github.com/dschach/highlightjs-visualforce/commit/c932cd7a83f721a781e81ad7138224d4dd96d6c4))


### 🐛 Bug Fixes

* **cdn-assets:** accept version 11.11.1 of the Highlight.js assets ([111e87d](https://github.com/dschach/highlightjs-visualforce/commit/111e87d05e2e8796144ddd9508f7a07378d42e2d))


### 🏗️ Build System

* **@x2od/prettier-config:** update devDependency @x2od/prettier-config from 0.7.0 to 0.9.1 ([#19](https://github.com/dschach/highlightjs-visualforce/issues/19)) ([df4e17f](https://github.com/dschach/highlightjs-visualforce/commit/df4e17f981b377f6c5897a21e27a65dc9c40aa8f))
* **cdn-assets:** replace the highlight.js peer dependency with the CDN assets package ([#24](https://github.com/dschach/highlightjs-visualforce/issues/24)) ([0ef90da](https://github.com/dschach/highlightjs-visualforce/commit/0ef90da3a5aad54344e3305c7927bfad04beddf6))
* **glob:** update devDependency glob from 15.0.14 to 15.0.16 ([#15](https://github.com/dschach/highlightjs-visualforce/issues/15)) ([f724888](https://github.com/dschach/highlightjs-visualforce/commit/f724888ee4de7b09e5db64a4b3921ff0c011e73d))
* **glob:** update devDependency glob from 15.0.16 to 15.0.19 ([#22](https://github.com/dschach/highlightjs-visualforce/issues/22)) ([5cde3da](https://github.com/dschach/highlightjs-visualforce/commit/5cde3dafc813575086dc8259fb7af526d4e6b5d2))
* **highlight.js:** make the minified files with the 11-stable branch ([#23](https://github.com/dschach/highlightjs-visualforce/issues/23)) ([ed85402](https://github.com/dschach/highlightjs-visualforce/commit/ed854023087076895742fc2b56d109f9c790be8f))
* **highlight.js:** update devDependency highlight.js from 11.11.1 to 11.13.0 ([#16](https://github.com/dschach/highlightjs-visualforce/issues/16)) ([9060c0a](https://github.com/dschach/highlightjs-visualforce/commit/9060c0a121698b8145f1b5cb11df0c202f230d9b))
* **package:** add the changelog to the npm package ([111e87d](https://github.com/dschach/highlightjs-visualforce/commit/111e87d05e2e8796144ddd9508f7a07378d42e2d))
* **rollup:** build all 5 files with Rollup and terser ([#25](https://github.com/dschach/highlightjs-visualforce/issues/25)) ([d74b393](https://github.com/dschach/highlightjs-visualforce/commit/d74b393a009256f1c35484ad8e9e2ea9a5a97a63))
* **rollup:** update devDependency rollup from 4.0.2 to 4.71.1 ([#18](https://github.com/dschach/highlightjs-visualforce/issues/18)) ([616e277](https://github.com/dschach/highlightjs-visualforce/commit/616e277136ca7f022455e4e086bab3d997c3d371))
* **rollup:** update devDependency rollup from 4.71.1 to 5.2.1 ([#20](https://github.com/dschach/highlightjs-visualforce/issues/20)) ([409c839](https://github.com/dschach/highlightjs-visualforce/commit/409c839674f4822cfb0c8eaf6056732454f25c91))


### 👷 Continuous Integration

* **dependabot:** open security updates with the package name in the title ([#29](https://github.com/dschach/highlightjs-visualforce/issues/29)) ([111e87d](https://github.com/dschach/highlightjs-visualforce/commit/111e87d05e2e8796144ddd9508f7a07378d42e2d))
* **github-actions:** limit the run time and cancel old runs ([111e87d](https://github.com/dschach/highlightjs-visualforce/commit/111e87d05e2e8796144ddd9508f7a07378d42e2d))
* **renovate:** get minor, patch, and digest updates for GitHub Actions ([#13](https://github.com/dschach/highlightjs-visualforce/issues/13)) ([53dc09c](https://github.com/dschach/highlightjs-visualforce/commit/53dc09cd1c06bf918e3d0027e93f3c6854c9f540))
* **renovate:** keep the lowest version of the Highlight.js assets ([111e87d](https://github.com/dschach/highlightjs-visualforce/commit/111e87d05e2e8796144ddd9508f7a07378d42e2d))
* **renovate:** pin new actions to a commit ([111e87d](https://github.com/dschach/highlightjs-visualforce/commit/111e87d05e2e8796144ddd9508f7a07378d42e2d))


### 📝 Documentation

* **demo:** add a demo page, a contributing guide, and the Monokai Apex theme ([#28](https://github.com/dschach/highlightjs-visualforce/issues/28)) ([f855bcd](https://github.com/dschach/highlightjs-visualforce/commit/f855bcd74af118230e0d5b201cb33bc9e1d121f0))
* **readme:** put the work instructions in the README ([#27](https://github.com/dschach/highlightjs-visualforce/issues/27)) ([cf19f8e](https://github.com/dschach/highlightjs-visualforce/commit/cf19f8e26f1824cbd86f4f46f2a1903540c8e555))
* **readme:** say how to prepare for Highlight.js 12 ([111e87d](https://github.com/dschach/highlightjs-visualforce/commit/111e87d05e2e8796144ddd9508f7a07378d42e2d))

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
