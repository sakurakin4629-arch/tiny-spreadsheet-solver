import{readFileSync as f,writeFileSync as g,mkdirSync as h,readdirSync as j}from'node:fs';
process.umask(0o22);
const E=process.env,A=E.MAKEFUN_INPUT_DIR??'/input',B=E.MAKEFUN_OUTPUT_DIR??'/output';
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const rc=s=>[s.charCodeAt(0)-64,+s.substring(1)];
function parse(s){let t=[],m,i=0;RX.lastIndex=0;while(RX.lastIndex<s.length&&(m=RX.exec(s)))t.push(m);
const at=v=>t[i]&&t[i][5]===v,ch=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a},pm=()=>{let a=t[i++];
if(a[1])return['n',+a[1]];
if(a[2])return['n',a[2].slice(1,-1).replaceAll('""','"')];
if(a[3]){let p=a[3].replaceAll('$','').split(':'),u=rc(p[0]),v=p[1]?rc(p[1]):u;return['r',[Math.min(u[0],v[0]),Math.min(u[1],v[1]),Math.max(u[0],v[0]),Math.max(u[1],v[1])],p.length<2]}
if(a[4]){let w=a[4].toUpperCase(),n={TRUE:!0,FALSE:!1}[w];if(!at('('))return n==null?['u',w]:['n',n];let b=[];for(i++;!at(')');at(',')&&i++)b.push(ee());i++;return['c',w,b]}
let r=ee();i++;return r},sg=()=>at('-')||at('+')?['s',t[i++][5],sg()]:pm(),pp=()=>{let a=sg();for(;at('%');i++)a=['s','%',a];return a},ee=ch(ch(ch(ch(ch(pp,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return ee()}
const err=c=>({e:c}),isE=v=>v&&typeof v==='object'&&v.e;
const VE=err('#VALUE!'),NE=err('#NUM!'),DE=err('#DIV/0!'),NA=err('#N/A');
const dfc=(y,m,d)=>Date.UTC(y,m-1,d)/864e5+25569;
const cfd=s=>{let d=new Date((s-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]};
const fin=v=>isFinite(v)?v:NE;
const NM=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>{if(typeof v!=='string')return typeof v==='number'?v:v===null?0:isE(v)?v:v?1:0;let m=NM.exec(v);return m?m[2]?+m[1]/100:+m[1]:VE};
const toT=v=>typeof v==='string'?v:isE(v)?v:v===null?'':typeof v==='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const toB=v=>typeof v==='boolean'?v:isE(v)?v:v===null?!1:typeof v==='number'?v!==0:(u=>u==='TRUE'?!0:u==='FALSE'?!1:VE)(v.toUpperCase());
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const bl=(a,b)=>a===null?typeof b==='number'?0:typeof b==='string'?'':!1:a;
const cmp=(a,b)=>{a=bl(a,b);b=bl(b,a);let x=rk(a)-rk(b);if(x)return x<0?-1:1;if(rk(a)===1){let s=a.toLowerCase(),t=b.toLowerCase();return(s>t)-(s<t)}return(a>b)-(a<b)};
let cells,forms,cyc;
const cell=(x,y)=>{let c=cells.get(x*1000+y);if(!c)return null;if(!c.f)return c.v;if(cyc.has(c))return err('#CIRC!');if(c.v==null)c.v=ev(c.ast)??0;return c.v};
const rangeVals=r=>{let o=[];for(let y=r[1];y<=r[3];y++)for(let x=r[0];x<=r[2];x++)o.push(cell(x,y));return o};
const RA=a=>a[0]==='r'?a[1]:null;
const M=a=>{let o=[];for(let x of a){let r=RA(x),v;if(r)for(v of rangeVals(r)){if(isE(v))return v;if(typeof v==='number')o.push(v)}else if(isE(v=toN(ev(x))))return v;else o.push(v)}return o};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null|v===null|isE(x)|isE(v)|rk(x)!==rk(v))continue;let o=cmp(x,v);if(!t&&!o)return k;if(t){if(t<0?o>=0:o<=0)f=k;else break}}return f};
const w2=a=>{let v=toN(ev(a));return isE(v)?v:Math.trunc(v)};
const S=(a,l)=>{if(!a.length|a.length>2)return VE;let t=toT(ev(a[0]));if(isE(t))return t;let m=a.length>1?w2(a[1]):1;if(isE(m))return m;if(m<0)return VE;return l?t.slice(0,m):m===0?'':t.slice(-m)};
const Z=(a,k)=>{if(a.length-1)return VE;let m=toN(ev(a[0]));if(isE(m))return m;m=Math.floor(m);if(m<61|m>2958465)return NE;return cfd(m)[k]};
const ag=(a,h)=>{let x=M(a);if(isE(x))return x;return x.length?Math[h?'max':'min'](...x):0};
function ev(n){let k=n[0];
if(k==='n')return n[1];
if(k==='u')return err('#NAME?');
if(k==='r')return n[2]?cell(n[1][0],n[1][1]):VE;
if(k==='s'){if(n[1]==='+')return ev(n[2]);let v=toN(ev(n[2]));return isE(v)?v:n[1]==='-'?-v||0:v/100}
if(k==='c')return FN[n[1]]?FN[n[1]](n[2]):err('#NAME?');
let a=ev(n[2]),b=ev(n[3]),o=n[1];
if(o==='&'){let x=toT(a),y=toT(b);return isE(x)?x:isE(y)?y:x+y}
if(/^[=<>]/.test(o)){if(isE(a))return a;if(isE(b))return b;let r=cmp(a,b);return{'=':r===0,'<>':r!==0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}
let x=toN(a);if(isE(x))return x;let y=toN(b);if(isE(y))return y;
if(o==='/'&&y===0)return DE;
if(o==='^'&&x===0)return y===0?NE:y<0?DE:0;
let z={'+':x+y,'-':x-y,'*':x*y,'/':x/y,'^':Math.pow(x,y)}[o];
return fin(z)}
const FN={
SUM:a=>{let x=M(a);if(isE(x))return x;let s=0;for(let v of x)s+=v;return fin(s)},
AVERAGE:a=>{let x=M(a);if(isE(x))return x;if(!x.length)return DE;let s=0;for(let v of x)s+=v;return fin(s/x.length)},
MIN:a=>ag(a,0),MAX:a=>ag(a,1),
COUNT:a=>{let n=0;for(let x of a){let r=RA(x);if(r){for(let v of rangeVals(r))n+=typeof v==='number'}else{let v=ev(x);n+=typeof v==='number'||typeof v==='boolean'||typeof v==='string'&&!isE(toN(v))}}return n},
IF:a=>{if(a.length<2|a.length>3)return VE;let c=toB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):!1},
VLOOKUP:a=>{if(a.length<3|a.length>4)return VE;let v=ev(a[0]);if(isE(v))return v;if(v===null)return NA;let r=RA(a[1]);if(!r)return VE;let c=w2(a[2]);if(isE(c))return c;let p=a.length>3?toB(ev(a[3])):!0;if(isE(p))return p;if(c<1)return VE;if(c>r[2]-r[0]+1)return err('#REF!');let k=L(v,rangeVals([r[0],r[1],r[0],r[3]]),p?1:0);if(k<0)return NA;return cell(r[0]+c-1,r[1]+k)},
INDEX:a=>{if(a.length<2|a.length>3)return VE;let r=RA(a[0]);if(!r)return VE;let q=w2(a[1]);if(isE(q))return q;let c=1;if(a.length===3){c=w2(a[2]);if(isE(c))return c}else if(r[1]===r[3]&&r[2]>r[0]){c=q;q=1}if(q<1|c<1)return VE;if(q>r[3]-r[1]+1|c>r[2]-r[0]+1)return err('#REF!');return cell(r[0]+c-1,r[1]+q-1)},
MATCH:a=>{if(a.length<2|a.length>3)return VE;let v=ev(a[0]);if(isE(v))return v;if(v===null)return NA;let r=RA(a[1]);if(!r)return VE;let t=1;if(a.length===3){t=w2(a[2]);if(isE(t))return t;t=Math.sign(t)}if(r[1]!==r[3]&&r[0]!==r[2])return NA;let k=L(v,rangeVals(r),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(let x of a){let r=RA(x);for(let v of r?rangeVals(r):[ev(x)]){let t=toT(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>S(a,1),RIGHT:a=>S(a,0),
LEN:a=>{if(a.length-1)return VE;let t=toT(ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{if(a.length-3)return VE;let p=[];for(let x of a){let v=w2(x);if(isE(v))return v;p.push(v)}let[y,m,d]=p;if(y<1900|y>9999)return NE;let o=y*12+(m-1),u=Math.floor(o/12),s=dfc(u,o-u*12+1,1)+(d-1);if(s<61|s>2958465)return NE;return s},
YEAR:a=>Z(a,0),MONTH:a=>Z(a,1),DAY:a=>Z(a,2)};
function run(wb){cells=new Map();forms=[];
for(let ln of wb.split('\n'))if(ln){let t=ln.split('\t'),[x,y]=rc(t[0]),cl={x,y,ref:t[0]},s=t[1];
if(s[0]==='='){cl.ast=parse(s.slice(1));cl.f=1;forms.push(cl)}
else cl.v=s[0]==="'"?s.slice(1):s==='TRUE'?!0:s==='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cells.set(x*1000+y,cl)}
let dp=new Map();
const wk=(n,e)=>{if(!Array.isArray(n))return;if(n[0]==='r'){if(n[2]){let c=cells.get(n[1][0]*1000+n[1][1]);c&&c.f&&e.push(c)}else for(let c of forms)if(c.x>=n[1][0]&&c.x<=n[1][2]&&c.y>=n[1][1]&&c.y<=n[1][3])e.push(c);return}for(let q of n)wk(q,e)};
for(let f of forms){let e=[];wk(f.ast,e);dp.set(f,e)}
let ii=new Map(),lo=new Map(),st=[],on=new Set(),ct=0;cyc=new Set();
const stg=v=>{ii.set(v,ct);lo.set(v,ct++);st.push(v);on.add(v);
for(let w of dp.get(v)){if(!ii.has(w)){stg(w);lo.set(v,Math.min(lo.get(v),lo.get(w)))}else if(on.has(w))lo.set(v,Math.min(lo.get(v),ii.get(w)))}
if(lo.get(v)===ii.get(v)){let cp=[];for(let w;w!==v;){w=st.pop();on.delete(w);cp.push(w)}if(cp.length>1||dp.get(v).includes(v))for(let c of cp)cyc.add(c)}};
for(let f of forms)if(!ii.has(f))stg(f);
const fm=v=>isE(v)?v.e:typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?(v?'TRUE':'FALSE'):v===null?'0':''+(v||0);
return forms.map(f=>f.ref+'\t'+fm(cell(f.x,f.y))+'\n').join('')}
for(let id of j(A)){h(B+'/'+id,{recursive:!0});g(B+'/'+id+'/values.txt',run(f(A+'/'+id+'/workbook.txt','utf8')))}
