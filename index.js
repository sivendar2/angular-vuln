// Minimal usage of vulnerable deps (for demo only)
const _ = require('lodash');
const minimist = require('minimist');

const args = minimist(process.argv.slice(2));
const arr = [1, 2, 3, 4];
console.log('chunk demo:', _.chunk(arr, 2));
console.log('args:', args);
