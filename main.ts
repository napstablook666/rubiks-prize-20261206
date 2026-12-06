// min2phase.js, Copyright (c) 2023 Chen Shuang; MIT, see LICENSE.
import{readFileSync}from'node:fs';import{brotliDecompressSync}from'node:zlib';
new Function('require',brotliDecompressSync(readFileSync(new URL('./solver.br',import.meta.url))).toString())((await import('node:module')).createRequire(import.meta.url));
