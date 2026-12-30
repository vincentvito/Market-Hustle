'use strict'
const fs = require('node:fs')
const path = require('node:path')

const file = path.resolve(__dirname, '../.open-next/cloudflare/next-env.mjs')
if (!fs.existsSync(file)) throw new Error('Build the Cloudflare Worker first')
fs.writeFileSync(file, 'export const production = {};\nexport const development = {};\nexport const test = {};\n')
console.log('Cloudflare build cleaned: runtime bindings/secrets only.')
