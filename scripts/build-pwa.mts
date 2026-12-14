import sharp from 'sharp'
import {build} from 'vite'
import ts from 'typescript'
import {createHash} from 'node:crypto'
import {readFile,writeFile,copyFile} from 'node:fs/promises'
const svg=await readFile('public/favicon.svg','utf8')
for(const [file,size] of [['icon-192',192],['icon-512',512],['apple-touch-icon',180],['maskable-512',512]] as const){
 const full=file==='maskable-512'||file==='apple-touch-icon'
 const source=svg.replace('<svg ', '<svg width="'+size+'" height="'+size+'" ').replace('rx="16"',full?'rx="0"':'rx="16"')
 const art=file==='maskable-512'?source.replace('<path','<g transform="translate(9 9) scale(.72)"><path').replace('</svg>','</g></svg>'):source
 await sharp(Buffer.from(art)).png().toFile('public/'+file+'.png')
}
await copyFile('app/globals.css','public/offline.css')
await build({configFile:false,publicDir:false,define:{'process.env.NODE_ENV':'"production"'},build:{
 outDir:'public',emptyOutDir:false,copyPublicDir:false,minify:true,
 rolldownOptions:{input:'pwa/offline.tsx',output:{entryFileNames:'offline.js',codeSplitting:false}}
}})
const files=['offline.html','offline.js','offline.css','manifest.webmanifest','icon-192.png','icon-512.png','maskable-512.png','apple-touch-icon.png','favicon.svg','room.webp','portrait.webp','workshop.webp','campus.webp','400Regular.woff','700Bold.woff']
const code=await readFile('pwa/sw.ts','utf8')
const hash=createHash('sha256').update(code)
for(const file of files)hash.update(await readFile('public/'+file))
const worker=ts.transpileModule(code,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}}).outputText.replace(/export\s*\{\s*\};?/g,'')
await writeFile('public/sw.js','const VERSION="'+hash.digest('hex').slice(0,16)+'", FILES='+JSON.stringify(files.map(f=>'/'+f))+';\n'+worker)
