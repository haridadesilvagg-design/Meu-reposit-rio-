const { chromium } = require('playwright'); const fs=require('fs');const {execFileSync}=require('child_process');
const [,, v] = process.argv; const C='/home/user/Meu-reposit-rio-/criativos';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERRO',e.message));
await p.goto(`file://${C}/videos.html?v=${v}&narrado=1`,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
const dur=await p.evaluate(()=>DUR);const n=Math.round(dur*30);
const d='/tmp/claude-0/frn'+v;fs.rmSync(d,{recursive:true,force:true});fs.mkdirSync(d);
for(let i=0;i<n;i++){await p.evaluate(t=>render(t),i/30);await p.screenshot({path:`${d}/f${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});}
await b.close();
const nome=v==='1'?'video-1-celular-narrado.mp4':'video-2-simulado-narrado.mp4';
execFileSync('ffmpeg',['-y','-loglevel','error','-framerate','30','-i',`${d}/f%04d.jpg`,'-i',`${C}/audio/narr-v${v}.mp3`,
 '-af',`adelay=150|150,apad`,'-t',String(dur),'-c:v','libx264','-pix_fmt','yuv420p','-crf','20','-c:a','aac','-b:a','160k','-movflags','+faststart',`${C}/${nome}`]);
console.log(nome,dur,n);})();
