import { config as defaultConfig } from '@epic-web/config/eslint'

var module = { exports: {} };

/** @type {import("eslint").Linter.Config[]} */

export default [

	...defaultConfig,

	{

		ignores: ['./.wrangler/**'],

	},

];
