import fs from 'node:fs';import path from 'node:path';
fs.mkdirSync('dist/assets',{recursive:true});
fs.copyFileSync('index.html','dist/index.html');
for(const f of fs.readdirSync('assets')) if(f.endsWith('.jpg')) fs.copyFileSync(path.join('assets',f),path.join('dist/assets',f));
const parts=fs.readdirSync('video-parts').sort().map(f=>fs.readFileSync(path.join('video-parts',f),'utf8')).join('');
fs.writeFileSync('dist/assets/jscommander-walkthrough.mp4',Buffer.from(parts,'base64'));
console.log('assembled',parts.length);
