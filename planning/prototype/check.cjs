const fs=require("fs");const src=fs.readFileSync(process.argv[2],"utf8").split("/*CORE*/")[1].split("/*END*/")[0];
const {LV,parse,init,step}=new Function(src+";return{LV,parse,init,step}")();
function bfs(o,recs){const mx=Math.max(0,...recs.map(r=>r.length));
 const key=s=>[Math.min(s.t,mx),s.p.x,s.p.y,s.dead,JSON.stringify(s.g),s.e.map(e=>!!e.dead)].join();
 let q=[[init(o,recs),""]],seen=new Set([key(q[0][0])]),ends=new Map(),win=null;
 for(let i=0;i<q.length&&i<60000;i++){const[s,p]=q[i];const c=s.p.x+","+s.p.y+(s.dead?"!":"");if(p&&!ends.has(c))ends.set(c,p);
  if(s.won){win=p;break}if(s.dead)continue;for(const m of"LRUDW"){const n=step(o,recs,s,m),k=key(n);if(!seen.has(k)){seen.add(k);q.push([n,p+m])}}}
 return{win,ends}}
const path=(o,a,b)=>{const o2={...o,s:a,guards:[],x:{x:-1,y:-1}};return bfs(o2,[]).ends.get(b.x+","+b.y)};
function solve(o,recs,left){const r=bfs(o,recs);if(r.win!=null)return[...recs,r.win];if(!left)return null;
 let c=[];for(const[k,p]of r.ends){const[x,y]=k.replace("!","").split(",").map(Number);if(k.endsWith("!")||o.plates.some(q=>q.x==x&&q.y==y))c.push(p)}
 for(const a of o.plates)for(const b of o.plates)if(a!=b){const p=r.ends.get(a.x+","+a.y),q=path(o,a,b);if(p&&q)for(let w=0;w<14;w++)c.push(p+"W".repeat(w)+q)}
 for(const p of c){const z=solve(o,[...recs,p],left-1);if(z)return z}return null}
LV.forEach((l,i)=>{const o=parse(l);let min=null;for(let k=0;k<=l.e&&!min;k++){min=solve(o,[],k);if(min)console.log(i+1,l.n,"erlaubt",l.e,"gefunden mit",k,min.join(" | "))}if(!min)console.log(i+1,l.n,"KEINE LÖSUNG")});
