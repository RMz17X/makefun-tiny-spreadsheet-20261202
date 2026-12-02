import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[D,V,R,M,A,U,C]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e}));
const E=v=>v!==null&&typeof v==='object'&&typeof v.e==='string';
const th=e=>{throw e},chk=v=>E(v)?th(v):v;
const X=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const xy=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){
s=s.trim();const t=[];let m;X.lastIndex=0;while(X.lastIndex<s.length){m=X.exec(s);if(!m)throw 0;t.push(m)}
let i=0;
const o=v=>t[i]?.[5]===v;
const bin=(f,ops)=>()=>{let a=f();while(ops.includes(t[i]?.[5]))a=['b',t[i++][5],a,f()];return a};
const prim=()=>{
const x=t[i++];
if(x===undefined)throw 0;
if(x[1]!==undefined)return['l',+x[1]];
if(x[2]!==undefined)return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]!==undefined){const[a,b]=x[3].replaceAll('$','').split(':').map(xy);if(b===undefined)return['r',...a,...a];return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(x[4]!==undefined){
const w=x[4].toUpperCase();
if(!o('('))return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['n',w];
i++;const a=[];
if(!o(')'))do{a.push(cmp())}while(o(',')&&i++);
if(!o(')'))throw 0;i++;
return['f',w,a];
}
if(x[5]==='('){const e=cmp();if(!o(')'))throw 0;i++;return e}
throw 0;
};
const un=()=>{
if(o('-')||o('+')){const k=t[i++][5];return k==='-'?['u',un()]:un()}
return prim();
};
const pct=()=>{let a=un();while(o('%'))a=['p',a],i++;return a};
const cmp=['^','*/','+-','&','=<> <= >='].reduce(bin,pct);
const e=cmp();
if(t[i]!==undefined)throw 0;
return e;
}
const N=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const J=v=>{
if(typeof v!=='string')return v===null?0:+v;
const m=N.exec(v);
return m===null?th(V):m[2]==='%'?+m[1]/100:+m[1];
};
const K=v=>{
if(typeof v==='string')return v;
if(v===null)return'';
if(typeof v==='boolean')return v?'TRUE':'FALSE';
return''+(+v.toPrecision(15));
};
const L=v=>{
if(typeof v!=='string')return v===null?false:!!v;
return{'TRUE':true,'FALSE':false}[v.toUpperCase()]??th(V);
};
const H=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const B=(a,b)=>{
if(a===null)a=[0,'',false][H(b)];
if(b===null)b=[0,'',false][H(a)];
const x=H(a),y=H(b);
if(x!==y)return x<y?-1:1;
if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;
return a<b?-1:a>b?1:0;
};
const S=x=>isFinite(x)?x||0:th(U);
const Q=Date.UTC(1899,11,30)/864e5;
function w(t){
const m=new Map,o=[];
for(const l of t.split('\n')){
if(l==='')continue;
const i=l.indexOf('\t'),rf=l.slice(0,i),[cc,rr]=xy(rf),ct=l.slice(i+1),x={c:cc,r:rr,ref:rf};
if(ct[0]==='='){x.a=P(ct.slice(1));o.push(x)}
else x.v=ct[0]==="'"?ct.slice(1):{'TRUE':true,'FALSE':false}[ct]??(/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct);
m.set(rr*32+cc,x);
}
const u=(c,r)=>{
const x=m.get(r*32+c);
if(x===undefined)return null;
if(x.a===undefined)return x.v;
if(x.o)th(C);
if(x.v===undefined){
x.o=1;
try{x.v=g(x.a)??0}catch(e){x.v=E(e)?e:th(e)}
x.o=0;
}
return x.v;
};
const q=n=>n[0]==='g'||n[0]==='r'?n.slice(1,5):null;
const rt=n=>q(n)??th(V);
const e=t=>{const o=[];for(let r=t[1];r<=t[3];r++)for(let c=t[0];c<=t[2];c++)o.push(u(c,r));return o};
const y=a=>a.flatMap(x=>{const t=q(x);return t?e(t).map(chk).filter(v=>v===+v):[J(g(x))]});
const l=(v,t,s)=>{
let f=-1;
for(let k=0;k<t.length;k++){
const x=t[k];
if(x===null||E(x)||H(x)!==H(v))continue;
const o=B(x,v);
if(!s){if(!o)return k}
else if(s>0?o<=0:o>=0)f=k;
else break;
}
return f;
};
const k=(a,b,c)=>{if(a.length<b||a.length>c)th(V)};
const j=(a,x)=>{
k(a,1,2);
const t=K(g(a[0]));
const n=a.length===2?Z(a[1]):1;
if(n<0)th(V);
return x?t.slice(0,n):n?t.slice(-n):'';
};
const p=(a,x)=>{
k(a,1,1);
let n=Math.floor(J(g(a[0])));
if(n<61||n>2958465)th(U);
const d=new Date((n+Q)*864e5);
return d['getUTC'+['FullYear','Month','Date'][x]]()+(x===1);
};
const b=(o,a,c)=>{
if(o==='&')return K(a)+K(c);
if(o[0]==='='||o[0]==='<'||o[0]==='>'){
const x=B(a,c);
return{'=':x===0,'<>':x!==0,'<':x<0,'>':x>0,'<=':x<=0,'>=':x>=0}[o];
}
const x=J(a),y=J(c);
if(o==='/')return y===0?th(D):S(x/y);
if(o==='^'){if(x===0&&y<=0)th(y===0?U:D);const p=x**y;return p!==p?th(U):S(p)}
return S(o==='+'?x+y:o==='-'?x-y:x*y);
};
const g=n=>n[0]==='l'?n[1]:n[0]==='r'?chk(u(n[1],n[2])):n[0]==='g'?th(V):n[0]==='n'?th(M):n[0]==='u'?-J(g(n[1]))||0:n[0]==='p'?J(g(n[1]))/100:n[0]==='f'?(G[n[1]]?G[n[1]](n[2]):th(M)):b(n[1],g(n[2]),g(n[3]));
const Z=n=>Math.trunc(J(g(n)));
const W=(a,f,i,n)=>{const x=y(a);let s=i;for(const v of x)s=f(s,v);return n(s,x)};
const G={
SUM:a=>S(W(a,(s,v)=>s+v,0,s=>s)),
AVERAGE:a=>W(a,(s,v)=>s+v,0,(s,x)=>x.length?S(s/x.length):th(D)),
MIN:a=>W(a,(s,v)=>v<s?v:s,1/0,(s,x)=>x.length?s:0),
MAX:a=>W(a,(s,v)=>v>s?v:s,-1/0,(s,x)=>x.length?s:0),
COUNT:a=>{let n=0;for(const x of a){const t=q(x);if(t!==null){for(const v of e(t))if(typeof v==='number')n++}else{try{const v=g(x);n+=v===+v||typeof v==='boolean'?1:typeof v==='string'?(J(v),1):0}catch(e){}}}return n},
IF:a=>{k(a,2,3);if(L(g(a[0])))return g(a[1]);return a.length===3?g(a[2]):false},
VLOOKUP:a=>{
k(a,3,4);
const t=rt(a[1]),c=Z(a[2]),s=a.length===4?L(g(a[3])):true;
if(c<1)th(V);
if(c>t[2]-t[0]+1)th(R);
const n=G.MATCH([a[0],['g',t[0],t[1],t[0],t[3]],['l',s?1:0]]);
return chk(u(t[0]+c-1,t[1]+n-1));
},
INDEX:a=>{
k(a,2,3);
const t=rt(a[0]);
let r=Z(a[1]),c=1;
if(a.length===3)c=Z(a[2]);
else if(t[1]===t[3]&&t[2]>t[0]){c=r;r=1}
if(r<1||c<1)th(V);
if(r>t[3]-t[1]+1||c>t[2]-t[0]+1)th(R);
return chk(u(t[0]+c-1,t[1]+r-1));
},
MATCH:a=>{
k(a,2,3);
const v=g(a[0]);
if(v===null)th(A);
const t=rt(a[1]);
let s=1;
if(a.length===3)s=Math.sign(Z(a[2]));
if(t[1]!==t[3]&&t[0]!==t[2])th(A);
const n=l(v,e(t),s);
return n<0?th(A):n+1;
},
CONCAT:a=>{let s='';for(const x of a){const t=q(x);for(const v of t!==null?e(t):[g(x)])s+=K(chk(v))}return s},
LEFT:a=>j(a,true),
RIGHT:a=>j(a,false),
LEN:a=>{k(a,1,1);return K(g(a[0])).length},
DATE:a=>{
k(a,3,3);
const y=Z(a[0]),m=Z(a[1]),d=Z(a[2]);
if(y<1900||y>9999)th(U);
const s=Date.UTC(y,m-1,d)/864e5-Q;
if(!(s>=61&&s<=2958465))th(U);
return s;
},
YEAR:a=>p(a,0),
MONTH:a=>p(a,1),
DAY:a=>p(a,2),
};
const h=v=>E(v)?v.e:H(v)===2?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+(v||0);
return o.map(x=>x.ref+'\t'+h(u(x.c,x.r))+'\n').join('');
}
for(const id of readdirSync(I).sort())mkdirSync(O+'/'+id,{recursive:true}),writeFileSync(O+'/'+id+'/values.txt',w(readFileSync(I+'/'+id+'/workbook.txt','utf8')));
