// 올리기 전 검사: node check.mjs
import fs from 'node:fs';
const err=[],has=f=>fs.existsSync(f),dup=a=>a.filter((x,i)=>a.indexOf(x)!==i);
let C;
try{C=new Function(fs.readFileSync('content.js','utf8')+';return{NEWS,RECENT,MEMBERS,PROJECTS,FACILITIES,RESEARCH,NOTICES,POPUP,MEMBER_LINKS}')()}
catch(e){console.error('content.js를 읽을 수 없습니다. 따옴표나 쉼표를 확인하세요:',e.message);process.exit(1)}
let P,E;
try{P=JSON.parse(fs.readFileSync('papers.json','utf8'));E=JSON.parse(fs.readFileSync('elements.json','utf8'))}
catch(e){console.error('papers.json 또는 elements.json 형식이 잘못됐습니다:',e.message);process.exit(1)}
const pic=(n,w)=>{if(!n)return;const f=`img/${n}.webp`;if(!has(f))err.push(`${w}: ${f} 파일이 없습니다`);else if(fs.statSync(f).size>300*1024)err.push(`${w}: ${f} 가 300KB를 넘습니다`)};
for(const n of C.NEWS){pic(n[4],`뉴스 "${n[2]}"`);if(!/^[a-z0-9-]+$/.test(n[0]))err.push(`뉴스 id "${n[0]}": 영문 소문자, 숫자, 하이픈만 쓸 수 있습니다`);if(n.length<5)err.push(`뉴스 "${n[2]}": 항목이 부족합니다`)}
for(const d of dup(C.NEWS.map(n=>n[0])))err.push(`뉴스 id "${d}"가 겹칩니다`);
for(const [g,L] of C.MEMBERS)for(const m of L){pic(m[0],`구성원 ${m[1]}`);if(m.length!==7)err.push(`구성원 ${m[1]} (${g}): 항목이 7개여야 합니다`)}
for(const p of C.PROJECTS){for(const d of[p[1],p[2]])if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(d))err.push(`과제 "${p[0]}": 기간은 YYYY-MM 형식이어야 합니다 (${d})`);if(p[6]&&!C.RESEARCH.some(r=>r.id===p[6]))err.push(`과제 "${p[0]}": 연구분야 id "${p[6]}"가 없습니다`)}
for(const [n,u] of C.MEMBER_LINKS)if(!n||!/^https:\/\/docs\.google\.com\/spreadsheets\/d\/[\w-]+\/edit$/.test(u))err.push(`Members Only "${n}": 구글시트 주소가 https://docs.google.com/spreadsheets/d/…/edit 형식이어야 합니다`);
for(const [,L] of C.FACILITIES)for(const f of L)pic(f[1],`장비 ${f[0]}`);
for(const r of C.RECENT){pic(r.img,`첫 화면 논문 ${r.t}`);const k=P.filter(p=>r.t.test(p.t));if(k.length!==1)err.push(`첫 화면 논문 ${r.t}: papers.json에서 ${k.length}편이 맞습니다 (1편이어야 함)`);else{if(k[0].d!==r.doi)err.push(`첫 화면 논문 ${r.t}: DOI가 papers.json과 다릅니다`);if(!k[0].a.includes('Haeseong Jang*'))err.push(`첫 화면 논문 ${r.t}: 교수님이 교신저자가 아닙니다`)}}
P.forEach((p,i)=>{for(const k of'ycatj')if(!p[k])err.push(`논문 ${i}번: "${k}" 값이 없습니다`);if(!'EBR'.includes(p.c))err.push(`논문 ${i}번: c는 E, B, R 중 하나여야 합니다`);if(!String(p.a).includes('Haeseong Jang'))err.push(`논문 ${i}번: 저자에 Haeseong Jang이 없습니다`)});
for(const d of dup(P.map(p=>p.d).filter(Boolean)))err.push(`논문 DOI ${d}가 겹칩니다`);
// 기존 논문의 순서가 바뀌면 원소 연결이 어긋납니다
if(P[0]?.d!=='10.1002/adfm.202515920'||P[143]?.d!=='10.1021/acsnano.7b06595')err.push('papers.json의 기존 논문 순서가 바뀌었습니다. 새 논문은 맨 끝에만 추가하세요');
for(const e of E)for(const i of e.p||[])if(!P[i])err.push(`원소 ${e.s}: ${i}번 논문이 없습니다`);
if(err.length){console.error(`고칠 것 ${err.length}건\n- `+err.join('\n- '));process.exit(1)}
console.log(`이상 없음: 뉴스 ${C.NEWS.length}건, 논문 ${P.length}편, 첫 화면 논문 ${C.RECENT.length}편`);
