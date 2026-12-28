import fs from 'node:fs';
fs.rmSync('dist',{recursive:true,force:true});fs.mkdirSync('dist');
for(const f of['index.html','src','world','soldier'])fs.cpSync(f,'dist/'+f,{recursive:true});
console.log('Built to dist/');
