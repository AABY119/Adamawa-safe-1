const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),out=path.join(root,'www');
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
for(const file of ['index.html','admin.html','config.js','manifest.webmanifest','sw.js','icon.svg','icon-192.png','icon-512.png']){
 const src=path.join(root,file); if(fs.existsSync(src)) fs.copyFileSync(src,path.join(out,file));
}
console.log('Web assets copied to www/');
