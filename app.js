const APP_VER=28;

/* ---------- utilidades ---------- */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const brl=c=>((c||0)/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const brlShort=c=>{const v=(c||0)/100;return Math.abs(v)>=1000?'R$ '+(v/1000).toLocaleString('pt-BR',{maximumFractionDigits:1})+' mil':'R$ '+Math.round(v).toLocaleString('pt-BR')};
const compact=c=>{const v=(c||0)/100;return v>=1000?(v/1000).toLocaleString('pt-BR',{maximumFractionDigits:1})+' mil':Math.round(v).toLocaleString('pt-BR')};
const pad=n=>String(n).padStart(2,'0');
function parseMoney(s){s=String(s??'').replace(/[^\d,.\-]/g,'');if(!s)return null;
  if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');else if(/^\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');
  const v=parseFloat(s);return isNaN(v)?null:Math.round(v*100)}
const moneyInput=c=>c==null?'':(c/100).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
const now=new Date(), TODAY=`${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}`, CUR=TODAY.slice(0,7);
const MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const addM=(k,n)=>{let [y,m]=k.split('-').map(Number);const t=y*12+(m-1)+n;return `${Math.floor(t/12)}-${pad(t%12+1)}`};
const diffM=(a,b)=>{const [y1,m1]=a.split('-').map(Number),[y2,m2]=b.split('-').map(Number);return (y2-y1)*12+m2-m1};
const dim=k=>{const [y,m]=k.split('-').map(Number);return new Date(y,m,0).getDate()};
const clampDay=(k,d)=>`${k}-${pad(Math.min(d,dim(k)))}`;
const mShort=k=>{const [y,m]=k.split('-');return MES[+m-1].slice(0,3)+'/'+y.slice(2)};
const mLong=k=>{const [y,m]=k.split('-');return MES[+m-1]+' de '+y};
const dBr=d=>d?`${d.slice(8,10)}/${d.slice(5,7)}`:'';
const addDays=(iso,n)=>{const [y,m,d]=iso.split('-').map(Number);const t=new Date(y,m-1,d+n);return `${t.getFullYear()}-${pad(t.getMonth()+1)}-${pad(t.getDate())}`};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const ls={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const ICON={invest:'<path d="M4 19h16"/><path d="M7 16v-4M12 16V8M17 16v-6"/><path d="M5 9l5-4 4 3 5-4"/>',fatura:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>',tag:'<path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.7 7.7a1 1 0 0 1-1.4 0z"/><circle cx="8" cy="8" r="1.4"/>',anel:'<circle cx="12" cy="14.5" r="6"/><path d="M9.5 3.5h5L12 7.5z"/>',painel:'<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',lista:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',pizza:'<path d="M12 3a9 9 0 1 0 9 9h-9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>',divida:'<path d="M3 17l6-6 4 4 8-9"/><path d="M15 6h6v6" transform="rotate(90 18 9)"/>',cartao:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18"/>',cal:'<rect x="4" y="5" width="16" height="16" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>',plus:'<path d="M12 5v14M5 12h14"/>',left:'<path d="M15 6l-6 6 6 6"/>',right:'<path d="M9 6l6 6-6 6"/>',bell:'<path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 21h4"/>',moon:'<path d="M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z"/>',panel:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M10 4v16"/>',alert:'<path d="M12 4l9 16H3zM12 10v4M12 17h.01"/>',clock:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',up:'<path d="M12 19V5M6 11l6-6 6 6"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',clip:'<path d="M20 11l-8.5 8.5a5 5 0 0 1-7-7L13 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L14 7"/>',check:'<path d="M5 12l5 5 9-10"/>',down:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',out:'<path d="M10 5H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h4M15 8l4 4-4 4M19 12H9"/>',trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;

/* ---------- categorias ---------- */
const GRUPOS={essencial:{nome:'Essenciais',cor:'var(--g1)'},nao:{nome:'Não essenciais',cor:'var(--g2)'},fin:{nome:'Financeiras',cor:'var(--g3)'}};
const CAT_D={essencial:['Moradia','Alimentação','Energia','Água','Internet e celular','Transporte','Saúde','Educação','Seguros','Cachorros'],nao:['Restaurantes','Delivery','Lazer','Assinaturas','Compras','Viagens','Casamento','Presentes','Outros'],fin:['Pagamento de dívida','Juros e multas','Tarifas e anuidade','IOF','Empréstimos']};
const CAT_R=['Salário','Pró-labore','Comissões','Trabalhos extras','Rendimentos','Reembolso','Ajuda de família','Casamento','Outras receitas'];
const MEIOS={pix:'Pix / conta',debito:'Débito',cartao:'Crédito',dinheiro:'Dinheiro',boleto:'Boleto'};

/* ---------- estado ---------- */
const S={tx:[],debts:[],cards:[],cas:[],inv:[],forn:[],casTab:ls.get('fd_castab','fin'),fornSel:null,cfg:{},loaded:{tx:false,debts:false,cards:false,cas:false,inv:false,forn:false},page:'painel',month:CUR,fTipo:'todos',fCat:'',fStatus:'',fMeios:[],fText:'',fVal:'',sel:{},day:null,strategy:null,offline:false,unreach:false,planMonths:null};
const PAGES=[['painel','Painel','painel'],['lancamentos','Lançamentos','lista'],['para-onde-vai','Para onde vai','pizza'],['dividas','Dívidas','divida'],['cartoes','Cartões','cartao'],['faturas','Faturas','fatura'],['proximos-meses','Próximos meses','cal'],['casamento','Casamento','anel'],['investimentos','Investimentos','invest'],['categorias','Categorias','tag']];
const groupOf=(tx)=>{if(tx.grupo)return tx.grupo;for(const g in CAT_D)if(CAT_D[g].includes(tx.categoria))return g;return 'nao'};

/* ---------- regras: parcelas, fatura, ocorrências ---------- */
function faturaDue(iso,card){ // data da compra -> vencimento da fatura em que ela entra
  const k=iso.slice(0,7),d=+iso.slice(8,10);
  const closeK=d<card.fecha?k:addM(k,1);
  const dueK=card.venc>card.fecha?closeK:addM(closeK,1);
  return clampDay(dueK,card.venc)}
function parcelaCents(tx,i){const N=tx.parcelas||1;if(tx.valorBase==='parcela')return tx.valorCents;
  const base=Math.floor(tx.valorCents/N);return i<N?base:tx.valorCents-base*(N-1)}
function firstDate(tx){const card=tx.cartaoId&&S.cards.find(c=>c.id===tx.cartaoId);return card?faturaDue(tx.data,card):tx.data}
function occsOf(tx,limitKey){const out=[],start=firstDate(tx),k0=start.slice(0,7),day=+start.slice(8,10);
  const mk=(off,n,N,c)=>{const key=addM(k0,off);if(tx.ate&&key>tx.ate)return;if(tx.excl&&tx.excl.includes(key))return;const vr=tx.modo==='recorrente'&&tx.valorVariavel===true,inf=vr&&tx.valores?.[key]!=null;const o={tx,key,date:clampDay(key,day),cents:inf?tx.valores[key]:c,n,N,paid:tx.pagos?.[key]===true,variavel:vr,informado:inf},pc=!tx.cartaoId&&tx.parciais?.[key];if(pc&&pc.c!=null&&(pc.quitado||pc.c>0)){if(pc.quitado){out.push({...o,full:o.cents,cents:pc.c,paid:true,ts:pc.ts,parcial:'quitado',prox:!!pc.prox});return}out.push({...o,full:o.cents,cents:pc.c,paid:true,ts:pc.ts,parcial:'parte'});out.push({...o,full:o.cents,cents:Math.max(0,o.cents-pc.c),ts:o.paid?tx.pagosEm?.[key]:undefined,parcial:'resto'});return}out.push(o)};
  const pul=new Set(tx.cartaoId?[]:(tx.pulos||[]));
  if(tx.modo==='parcelado'){const N=tx.parcelas||1,k=tx.parcelaInicial||1;let off=0;for(let i=k;i<=N&&off<600;off++){if(pul.has(addM(k0,off)))continue;mk(off,i,N,parcelaCents(tx,i));i++}}
  else if(tx.modo==='recorrente'){const end=tx.fim&&tx.fim<limitKey?tx.fim:limitKey;for(let o=0;addM(k0,o)<=end;o++){if(pul.has(addM(k0,o)))continue;mk(o,null,null,tx.valorCents)}}
  else mk(0,null,null,tx.valorCents);
  return out}
const paidIn=(d,key)=>(d.pagamentos||[]).filter(p=>p.data.slice(0,7)===key).reduce((a,p)=>a+p.valorCents,0);
function debtOccs(d,limitKey){ // previsão: só do mês atual em diante
  const out=[];if(!d.parcelaCents||d.saldoCents<=0)return out;
  const est=Math.ceil(d.saldoCents/d.parcelaCents),rest=d.parcelasRestantes??est;
  const paidNow=paidIn(d,CUR),skip=paidNow>=d.parcelaCents?1:0;
  for(let i=0;i<rest;i++){const key=addM(CUR,i+skip);if(key>limitKey)break;
    const c=i===0&&!skip?d.parcelaCents-paidNow:d.parcelaCents;
    out.push({debt:d,key,date:clampDay(key,d.venc||1),cents:c,n:null,N:null,paid:false})}
  return out}
let IDX=null;
function index(){if(IDX&&S.month<=IDX.lim)return IDX;
  const lim=addM(S.month>CUR?S.month:CUR,36),by={};const add=o=>{(by[o.key]=by[o.key]||[]).push(o)};
  S.tx.forEach(t=>occsOf(t,lim).forEach(add));S.debts.forEach(d=>debtOccs(d,lim).forEach(add));
  IDX={by,lim};return IDX}
const dirty=()=>{IDX=null};
const occs=k=>index().by[k]||[];
const tipoOf=o=>o.debt?'despesa':o.tx.tipo;
function sums(k){const r={in:0,out:0,inPaid:0,outPaid:0,parc:0,rec:0,div:0,avista:0,cat:{},grp:{essencial:0,nao:0,fin:0}};
  for(const o of occs(k)){if(tipoOf(o)==='receita'){r.in+=o.cents;if(o.paid)r.inPaid+=o.cents;continue}
    r.out+=o.cents;if(o.paid)r.outPaid+=o.cents;
    if(o.debt){r.div+=o.cents;r.grp.fin+=o.cents;r.cat['Pagamento de dívida']=(r.cat['Pagamento de dívida']||0)+o.cents;continue}
    if(o.tx.modo==='parcelado')r.parc+=o.cents;else if(o.tx.modo==='recorrente')r.rec+=o.cents;else r.avista+=o.cents;
    r.grp[groupOf(o.tx)]+=o.cents;r.cat[o.tx.categoria]=(r.cat[o.tx.categoria]||0)+o.cents}
  r.saldo=r.in-r.out;return r}
const totalDebt=()=>S.debts.reduce((a,d)=>a+Math.max(0,d.saldoCents||0),0);
function parcelasFuturas(){let t=0;for(const x of S.tx){if(x.tipo!=='despesa'||x.modo!=='parcelado')continue;for(const o of occsOf(x,'9999-12'))if(!o.paid)t+=o.cents}return t}
function attention(){const lim=addDays(addM(CUR,1)+'-01',-1),items=[],cardsDone={};
  const keys=Object.keys(index().by).filter(k=>k<=lim.slice(0,7)).sort();
  for(const o of occs(CUR))if(o.variavel&&!o.informado&&!o.paid)items.push({kind:'val',o,date:o.date,cents:o.cents});
  for(const k of keys)for(const o of occs(k)){if(o.paid||o.date>lim)continue;if(k===CUR&&o.variavel&&!o.informado)continue;
    if(o.tx?.cartaoId&&S.cards.some(c=>c.id===o.tx.cartaoId))continue;
    items.push({kind:o.debt?'debt':'tx',o,date:o.date,cents:o.cents})}
  for(const c of S.cards){const use=faturasAbertas(c.id).filter(f=>f.date<=lim);for(const f of use)items.push({kind:'fatura',card:c,key:f.key,date:f.date,cents:f.cents})}
  items.sort((a,b)=>a.date.localeCompare(b.date)||(a.kind==='fatura'?-1:0)-(b.kind==='fatura'?-1:0));return items}
function faturasAbertas(cardId){const out=[];for(const k of Object.keys(index().by).sort()){let c=0,d=null;for(const o of occs(k))if(o.tx?.cartaoId===cardId&&!o.paid){c+=o.cents;d=o.date}if(c>0)out.push({key:k,date:d,cents:c})}return out}
const urgentes=at=>at.filter(a=>a.date<=addDays(TODAY,7));

/* ---------- plano de quitação ---------- */
function simulate(debts,extra,mode){ // mode: 'min' | 'juros' | 'saldo'. Valores em centavos, juros mensais.
  let L=debts.filter(d=>d.saldoCents>0).map(d=>({id:d.id,nome:d.credor,s:d.saldoCents,r:(d.jurosMes||0)/100,min:d.parcelaCents||0}));
  const res={months:0,juros:0,never:false,serie:[L.reduce((a,d)=>a+d.s,0)],payoff:{},plano:[]};
  if(!L.length)return res;
  const budget=L.reduce((a,d)=>a+d.min,0)+(mode==='min'?0:extra);
  const order=mode==='saldo'?(a,b)=>a.s-b.s:(a,b)=>b.r-a.r||a.s-b.s;
  for(let m=1;m<=600;m++){
    const act=L.filter(d=>d.s>0.5);if(!act.length)break;
    const pays={};let left=budget;
    for(const d of act){const j=d.s*d.r;d.s+=j;res.juros+=j}
    for(const d of act){const p=Math.min(d.min,d.s);d.s-=p;pays[d.id]=p;left-=p}
    if(mode!=='min'){for(const d of [...act].sort(order)){if(left<=0)break;if(d.s<=0)continue;const p=Math.min(left,d.s);d.s-=p;pays[d.id]=(pays[d.id]||0)+p;left-=p}}
    for(const d of act)if(d.s<=0.5){d.s=0;res.payoff[d.id]=m}
    res.months=m;res.serie.push(L.reduce((a,d)=>a+d.s,0));
    res.plano.push({m,pays,total:Object.values(pays).reduce((a,b)=>a+b,0),saldo:L.reduce((a,d)=>a+d.s,0),nomes:Object.fromEntries(act.map(d=>[d.id,d.nome]))})}
  if(L.some(d=>d.s>0.5)){res.never=true}
  return res}
const prazo=m=>m<12?`${m} ${m===1?'mês':'meses'}`:`${Math.floor(m/12)} ${m<24?'ano':'anos'}${m%12?` e ${m%12} ${m%12===1?'mês':'meses'}`:''}`;

/* ---------- armazenamento ---------- */
const COLS={tx:'lancamentos',debts:'dividas',cards:'cartoes',cas:'casamentoPagamentos',inv:'investimentos',forn:'casamentoFornecedores'};
let store=null,unreachTimer=null;
function fireStore(fs,uid){const base=`users/${uid}`,col=k=>F_.collection(fs,base,COLS[k]);const unsub=[];return{
  watch(k,cb){unsub.push(F_.onSnapshot(col(k),{includeMetadataChanges:false},s=>cb(s.docs.map(d=>({id:d.id,...d.data()})),s.metadata.fromCache),onDbError))},
  watchCfg(cb){unsub.push(F_.onSnapshot(F_.doc(fs,base,'config','geral'),s=>cb(s.exists()?s.data():{}),onDbError))},
  put(k,id,data){return F_.setDoc(F_.doc(col(k),id),data)},
  patch(k,id,data){return F_.setDoc(F_.doc(col(k),id),data,{merge:true})},
  del(k,id){return F_.deleteDoc(F_.doc(col(k),id))},
  putAnexo(id,data){return F_.setDoc(F_.doc(fs,base,'anexos',id),data)},
  getAnexo(id){return F_.getDoc(F_.doc(fs,base,'anexos',id)).then(d=>d.exists()?d.data():null)},
  delAnexo(id){return F_.deleteDoc(F_.doc(fs,base,'anexos',id))},
  cfg(data){return F_.setDoc(F_.doc(fs,base,'config','geral'),data)},
  async wipe(){const ps=[];for(const t of S.tx){for(const x of (t.anexos||[]))ps.push(F_.deleteDoc(F_.doc(fs,base,'anexos',x.id)));ps.push(F_.deleteDoc(F_.doc(col('tx'),t.id)))}for(const d of S.debts)ps.push(F_.deleteDoc(F_.doc(col('debts'),d.id)));for(const c of S.cards)ps.push(F_.deleteDoc(F_.doc(col('cards'),c.id)));for(const x of (S.cas||[]))ps.push(F_.deleteDoc(F_.doc(col('cas'),x.id)));for(const x of (S.inv||[]))ps.push(F_.deleteDoc(F_.doc(col('inv'),x.id)));for(const x of (S.forn||[])){for(const d of (x.docs||[]))ps.push(docApaga(d));ps.push(F_.deleteDoc(F_.doc(col('forn'),x.id)))}ps.push(F_.deleteDoc(F_.doc(fs,base,'config','geral')));await Promise.all(ps)},
  stop(){unsub.forEach(f=>f())}}}
function onDbError(e){console.warn(e);if(e?.code==='permission-denied'&&!retried){retried=true;setTimeout(resubscribe,800);return}S.dbErr=e?.code||'erro';S.unreach=true;render(false)}
async function write(fn,ok){try{const w=Promise.resolve(fn());if(navigator.onLine)await w;else w.catch(e=>console.warn(e));if(ok)toast(ok)}catch(e){console.warn(e);toast('Não salvou. Confira a conexão e tente de novo.')}}
const clean=o=>JSON.parse(JSON.stringify(o));

/* ---------- ações sobre dados ---------- */
const togglePaid=(tx,key,val)=>write(()=>store.patch('tx',tx.id,{pagos:{[key]:val},pagosEm:{[key]:Date.now()}}),val?(tx.tipo==='receita'?'Marcado como recebido':'Marcado como pago'):'Desmarcado');
async function payFatura(cardId,key){const list=occs(key).filter(o=>o.tx?.cartaoId===cardId&&!o.paid);for(const o of list){await write(()=>store.patch('tx',o.tx.id,{pagos:{[key]:true},pagosEm:{[key]:Date.now()}}))}toast('Fatura marcada como paga')}
async function saveDebtPayment(d,valor,data,novoSaldo){const txId=uid();
  await write(()=>store.put('tx',txId,clean({tipo:'despesa',descricao:'Pagamento: '+d.credor,modo:'avista',valorCents:valor,data,categoria:'Pagamento de dívida',grupo:'fin',meio:'pix',pagos:{[data.slice(0,7)]:true},pagosEm:{[data.slice(0,7)]:Date.now()},debtId:d.id,criadoEm:Date.now()})));
  const pg=[...(d.pagamentos||[]),{txId,data,valorCents:valor,saldoAntes:d.saldoCents}];
  const patch={saldoCents:Math.max(0,novoSaldo),pagamentos:pg};
  if(d.parcelasRestantes!=null&&d.parcelaCents&&valor>=d.parcelaCents)patch.parcelasRestantes=Math.max(0,d.parcelasRestantes-1);
  await write(()=>store.patch('debts',d.id,patch),'Pagamento registrado');}
async function deleteTx(tx){
  if(tx.debtId){const d=S.debts.find(x=>x.id===tx.debtId);if(d){const p=(d.pagamentos||[]).find(i=>i.txId===tx.id);
    if(p)await write(()=>store.patch('debts',d.id,{saldoCents:p.saldoAntes??(d.saldoCents+p.valorCents),pagamentos:d.pagamentos.filter(i=>i.txId!==tx.id)}))}}
  for(const a of (tx.anexos||[]))write(()=>store.delAnexo(a.id));
  await write(()=>store.del('tx',tx.id),'Lançamento excluído')}

/* ---------- gráficos ---------- */
function niceMax(v){if(v<=0)return 10000;const e=Math.pow(10,Math.floor(Math.log10(v))),f=v/e;return (f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*e}
function roundedTop(x,y,w,h,r=4){if(h<=0)return '';r=Math.min(r,w/2,h);return `M${x},${y+h}V${y+r}Q${x},${y} ${x+r},${y}H${x+w-r}Q${x+w},${y} ${x+w},${y+r}V${y+h}Z`}
function drawFlow(el){const W=el.clientWidth||600,H=Math.max(232,el.clientHeight||0),narrow=W<560;
  const from=addM(CUR,narrow?-2:-5),n=narrow?6:12,keys=Array.from({length:n},(_,i)=>addM(from,i));
  const d=keys.map(k=>({k,...sums(k)}));const max=niceMax(Math.max(...d.flatMap(x=>[x.in,x.out])));
  const L=64,B=22,T=8,pw=W-L-4,ph=H-T-B,bw=pw/n,y=v=>T+ph-(v/max)*ph;let g='';
  for(let i=0;i<=4;i++){const v=max*i/4;g+=`<line class="gl" x1="${L}" x2="${W}" y1="${y(v)}" y2="${y(v)}"/><text x="${L-7}" y="${y(v)+4}" text-anchor="end">${brlShort(v)}</text>`}
  const tw=Math.min(13,(bw-10)/2);
  d.forEach((m,i)=>{const x=L+i*bw,c=x+bw/2,fut=m.k>CUR,op=fut?.5:1;
    g+=`<g class="col ${m.k===S.month?'sel':''}"><rect class="hit" x="${x+1}" y="${T}" width="${bw-2}" height="${ph+B}" rx="8" data-act="month" data-k="${m.k}" tabindex="0" role="button" aria-label="${mLong(m.k)}" data-tip="${esc(`${mLong(m.k)}${fut?' (previsão)':''}\nEntradas: ${brl(m.in)}\nSaídas: ${brl(m.out)}\nSaldo: ${brl(m.saldo)}`)}"/>`+
      `<path d="${roundedTop(c-tw-1,y(m.in),tw,T+ph-y(m.in))}" fill="var(--s-in)" opacity="${op}" pointer-events="none"/><path d="${roundedTop(c+1,y(m.out),tw,T+ph-y(m.out))}" fill="var(--s-out)" opacity="${op}" pointer-events="none"/>`+
      `<text x="${c}" y="${H-6}" text-anchor="middle" pointer-events="none" ${m.k===CUR?'style="fill:var(--fg);font-weight:600"':''}>${mShort(m.k).split('/')[0]}</text></g>`});
  el.innerHTML=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Entradas e saídas por mês">${g}</svg>`+(d.every(m=>!m.in&&!m.out)?'<div class="chart-empty">O gráfico aparece no primeiro lançamento.</div>':'')}
function drawGroups(el){const W=el.clientWidth||600,H=220,n=W<520?4:6,keys=Array.from({length:n},(_,i)=>addM(S.month,i-n+1));
  const d=keys.map(k=>({k,...sums(k)}));const max=niceMax(Math.max(...d.map(x=>x.out)));
  const L=64,B=22,T=6,pw=W-L-4,ph=H-T-B,bw=pw/n,y=v=>T+ph-(v/max)*ph,tw=Math.min(34,bw*.5);let g='';
  for(let i=0;i<=4;i++){const v=max*i/4;g+=`<line class="gl" x1="${L}" x2="${W}" y1="${y(v)}" y2="${y(v)}"/><text x="${L-7}" y="${y(v)+4}" text-anchor="end">${brlShort(v)}</text>`}
  d.forEach((m,i)=>{const x=L+i*bw,c=x+bw/2;let acc=0,segs='';const ks=['essencial','nao','fin'],top=ks.filter(k=>m.grp[k]>0).pop();
    for(const k of ks){const v=m.grp[k];if(!v)continue;const h=(v/max)*ph,yy=y(acc+v);segs+=k===top?`<path d="${roundedTop(c-tw/2,yy,tw,Math.max(h-(acc?2:0),1))}" fill="${GRUPOS[k].cor}" pointer-events="none"/>`:`<rect x="${c-tw/2}" y="${yy}" width="${tw}" height="${Math.max(h-(acc?2:0),1)}" fill="${GRUPOS[k].cor}" pointer-events="none"/>`;acc+=v}
    g+=`<g class="col ${m.k===S.month?'sel':''}"><rect class="hit" x="${x+1}" y="${T}" width="${bw-2}" height="${ph+B}" rx="8" data-act="month" data-k="${m.k}" data-tip="${esc(`${mLong(m.k)}\nEssenciais: ${brl(m.grp.essencial)}\nNão essenciais: ${brl(m.grp.nao)}\nFinanceiras: ${brl(m.grp.fin)}`)}"/>${segs}<text x="${c}" y="${H-6}" text-anchor="middle" pointer-events="none">${mShort(m.k)}</text></g>`});
  el.innerHTML=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Gastos por grupo nos últimos meses">${g}</svg>`+(d.every(m=>!m.out)?'<div class="chart-empty">Sem despesas nesse período.</div>':'')}
function drawPlan(el){const res=S.planSim;if(!res)return;const W=el.clientWidth||600,H=220;
  const others=[res.juros,res.saldo].map(r=>r.never?0:r.months);let len=Math.max(...others,res.min.never?0:res.min.months,1);if(res.min.never)len=Math.max(len,Math.max(...others)*2,24);len=Math.min(len,180);
  const max=niceMax(res.min.serie[0]||0),L=64,B=22,T=8,R=6,pw=W-L-R,ph=H-T-B,x=i=>L+(i/len)*pw,y=v=>T+ph-(Math.min(v,max)/max)*ph;let g='';
  for(let i=0;i<=4;i++){const v=max*i/4;g+=`<line class="gl" x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L-7}" y="${y(v)+4}" text-anchor="end">${brlShort(v)}</text>`}
  const step=Math.max(1,Math.ceil(len/6));for(let i=0;i<=len;i+=step)g+=`<text x="${x(i)}" y="${H-6}" text-anchor="${i===0?'start':'middle'}">${mShort(addM(CUR,i))}</text>`;
  const series=[['min','Só o mínimo','var(--g2)'],['saldo','Menor saldo','var(--g1)'],['juros','Maiores juros','var(--s-in)']];
  for(const [k,,c] of series){const pts=res[k].serie.slice(0,len+1);const on=S.strategy===k;g+=`<path d="M${pts.map((v,i)=>`${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('L')}" fill="none" stroke="${c}" stroke-width="${on?2.6:1.6}" opacity="${on?1:.75}" stroke-linejoin="round" stroke-linecap="round"/>`}
  const bw=pw/len;for(let i=0;i<=len;i++){const tip=`${mLong(addM(CUR,i))}\n`+series.map(([k,n])=>`${n}: ${brl(res[k].serie[i]??0)}`).join('\n');g+=`<g class="col"><rect class="hit" style="cursor:default" x="${x(i)-bw/2}" y="${T}" width="${bw}" height="${ph}" data-tip="${esc(tip)}"/><line class="xh" x1="${x(i)}" x2="${x(i)}" y1="${T}" y2="${T+ph}" pointer-events="none"/></g>`}
  el.innerHTML=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Saldo devedor projetado por estratégia">${g}</svg>`}
function spark(vals,color='currentColor'){if(vals.every(v=>!v))return '';const W=82,H=30,max=Math.max(...vals),min=Math.min(0,...vals),x=i=>2+i*(W-6)/(vals.length-1),y=v=>H-3-((v-min)/((max-min)||1))*(H-8);
  const p=vals.map((v,i)=>`${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('L');
  return `<svg class="spark" viewBox="0 0 ${W} ${H}" aria-hidden="true"><path d="M${p}L${x(vals.length-1)},${H}L${x(0)},${H}Z" fill="${color}" opacity=".16"/><path d="M${p}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linejoin="round"/><circle cx="${x(vals.length-1)}" cy="${y(vals[vals.length-1])}" r="2.6" fill="${color}"/></svg>`}
const last6=fn=>Array.from({length:6},(_,i)=>fn(sums(addM(S.month,i-5))));
function drawCharts(){$$('[data-chart]').forEach(el=>({flow:drawFlow,groups:drawGroups,plan:drawPlan}[el.dataset.chart](el)))}

/* ---------- páginas ---------- */
const kpi=(lab,cents,sub,extra='',feat=false)=>`<div class="kpi glass land ${feat?'feat':''}"><div class="lab">${lab}</div><div class="val" data-count="${cents}">${brl(cents)}</div><div class="sub">${sub}</div>${extra}</div>`;
const hasData=()=>S.tx.length||S.debts.length||S.cards.length;
const allLoaded=()=>S.loaded.tx&&S.loaded.debts&&S.loaded.cards;
const emptyBox=(t,d,btn='')=>`<div class="empty"><b>${t}</b>${d}${btn?`<br>${btn}`:''}</div>`;
function planFor(){const extra=S.cfg.extraCents||0;const r={min:simulate(S.debts,0,'min'),juros:simulate(S.debts,extra,'juros'),saldo:simulate(S.debts,extra,'saldo')};return r}

function pagePainel(){
  const k=S.month,s=sums(k),h=now.getHours(),hi=h<12?'Bom dia':h<18?'Boa tarde':'Boa noite',at=attention(),late=at.filter(a=>a.date<TODAY).length,soon=urgentes(at).length-late,debt=totalDebt(),fut=parcelasFuturas();
  const comp=s.in?Math.round((s.parc+s.div)/s.in*100):null,poup=s.in?Math.round(s.saldo/s.in*100):null;
  const verb=k<CUR?['entraram','saíram']:k===CUR?['entram','saem']:['devem entrar','devem sair'];
  const story=!allLoaded()?'Carregando seus dados…':!hasData()?'Nada cadastrado ainda. Siga os três passos abaixo para o painel começar a trabalhar.':
    `Em ${MES[+k.slice(5)-1]} ${verb[0]} ${brl(s.in)} e ${verb[1]} ${brl(s.out)}. ${s.saldo>=0?`Sobram ${brl(s.saldo)}`:`Faltam ${brl(-s.saldo)}`}.${comp!=null?` Parcelas e dívidas levam ${comp}% da renda do mês.`:''}`;
  const plan=planFor(),best=plan.juros;
  const steps=[['Renda',S.tx.some(t=>t.tipo==='receita'),'Cadastre o que entra: salário, pró-labore e outras receitas.','Lançar receita','new-rec'],['Dívidas e cartões',S.debts.length>0||S.cards.length>0,'Liste cada dívida com saldo e juros, e os cartões com fechamento e vencimento.','Cadastrar dívida','new-debt'],['Gastos',S.tx.some(t=>t.tipo==='despesa'),'Lance as despesas à vista, parceladas ou recorrentes.','Lançar despesa','new-desp']];
  const showSteps=allLoaded()&&steps.some(x=>!x[1]);
  const cats=Object.entries(s.cat).sort((a,b)=>b[1]-a[1]).slice(0,5);
  return `<div class="head land"><div><h1>${hi}, Davi</h1><p>${story}</p><div class="chips">
    ${late?`<span class="chip bad">${ic('alert')}${late} em atraso</span>`:''}${soon?`<span class="chip warn">${ic('clock')}${soon} em 7 dias</span>`:''}${allLoaded()&&hasData()&&!late&&!soon?`<span class="chip good">${ic('check')}Nada vencendo em 7 dias</span>`:''}
    ${S.debts.length?`<span class="chip">${S.debts.filter(d=>d.saldoCents>0).length} dívidas abertas</span>`:''}${S.cards.length?`<span class="chip">${S.cards.length} cartões</span>`:''}</div></div>
    <div class="acts"><button class="btn" data-act="new-debt">${ic('plus')}Dívida</button><button class="btn pri" data-act="new-tx">${ic('plus')}Lançamento</button></div></div>
  ${showSteps?`<section class="card glass land"><div class="cardhead"><div><h2>Comece por aqui</h2><small>O painel está zerado. Cada passo destrava uma parte dele.</small></div></div><div class="steps">${steps.map((x,i)=>`<div class="step ${x[1]?'done':''}"><span class="stepn">Passo ${i+1}${x[1]?' · feito':''}</span><b>${x[0]}</b><p>${x[2]}</p><button class="btn sm ${x[1]?'':'pri'}" data-act="${x[4]}">${x[3]}</button></div>`).join('')}</div></section>`:''}
  <div class="grid g4">
    ${saldoBox()}
    ${kpi('Entradas',s.in,`${brl(s.inPaid)} já recebidos`,spark(last6(x=>x.in),'var(--s-in)'))}
    ${kpi('Saídas',s.out,`${brl(s.outPaid)} já pagos`,spark(last6(x=>x.out),'var(--s-out)'))}
    ${projBox()}
  </div>
  <div class="grid g21">
    <section class="card glass land flexc"><div class="cardhead"><div><h2>Entradas e saídas</h2><small>Clique num mês para abrir. Barras claras são previsão.</small></div><div class="legend"><span><i style="background:var(--s-in)"></i>Entradas</span><span><i style="background:var(--s-out)"></i>Saídas</span></div></div>
      <div class="chart" data-chart="flow"></div>
      <div class="ministats">
        <div class="ms"><small>Parcelas a vencer</small><b>${brl(fut)}</b><span>compras parceladas</span></div>
        <div class="ms"><small>Renda comprometida</small><b>${comp==null?'—':comp+'%'}</b><span>parcelas e dívidas</span></div>
        <div class="ms"><small>Taxa de sobra</small><b>${poup==null?'—':poup+'%'}</b><span>saldo sobre entradas</span></div>
        <div class="ms"><small>Meta: zerar dívidas</small><b>${!S.debts.length?'—':best.never?'Sem prazo':prazo(best.months)}</b><span>${debt?(best.never?'o valor mensal não cobre':`até ${mShort(addM(CUR,best.months))}`):'cadastre as dívidas'}</span></div>
      </div></section>
    <section class="card glass land"><div class="cardhead"><div><h2>Precisa de você</h2><small>Atrasos e tudo que vence até o fim do mês</small></div></div>
      ${s.out?`<div class="ms" style="margin-bottom:8px"><small>Pago em ${MES[+k.slice(5)-1]}</small><b>${brl(s.outPaid)} <span>de ${brl(s.out)}</span></b><div class="prog" style="margin-top:6px"><i style="width:${Math.min(100,s.outPaid/s.out*100)}%"></i></div></div>`:''}
      <div>${at.length?at.map(attItem).join(''):emptyBox('Tudo em dia','Quando algo vencer ou atrasar, aparece aqui com o botão de pagar.')}</div>
      </section>
  </div>
  ${faturasSection()}
  <div class="grid g2">
    <section class="card glass land"><div class="cardhead"><div><h2>Para onde foi</h2><small>${mLong(k)}</small></div><button class="btn sm" data-go="para-onde-vai">Detalhar</button></div>
      ${s.out?groupStack(s)+`<div style="margin-top:8px">${cats.map(([c,v])=>catBar(c,v,cats[0][1],s.out)).join('')}</div>`:emptyBox('Sem gastos neste mês','Lance a primeira despesa para ver o destino do dinheiro.',`<button class="btn sm pri" data-act="new-desp">Lançar despesa</button>`)}</section>
    <section class="card glass land"><div class="cardhead"><div><h2>Saída das dívidas</h2><small>Ordem pelos maiores juros</small></div><button class="btn sm" data-go="dividas">Abrir plano</button></div>
      ${S.debts.length?debtSummary(best):emptyBox('Nenhuma dívida cadastrada','Cadastre saldo, juros e parcela de cada uma para calcular a ordem e o prazo.',`<button class="btn sm pri" data-act="new-debt">Cadastrar dívida</button>`)}</section>
  </div>`}
function saldoAtual(){const b=S.cfg.saldoBase;if(!b)return null;let v=b.valorCents;const lim=addM(CUR,12);
  for(const t of S.tx){const pe=t.pagosEm||{};for(const o of occsOf(t,lim)){if(!o.paid)continue;const ts=o.ts!==undefined?o.ts:pe[o.key];if(!(ts!=null?ts>=b.ts:o.date>b.data))continue;v+=t.tipo==='receita'?o.cents:-o.cents}}
  return v}
function saldoBox(){const a=saldoAtual(),attrs='role="button" tabindex="0" data-act="set-saldo" style="cursor:pointer"';
  if(a==null)return `<div class="kpi glass land feat" ${attrs}><div class="lab">Saldo atual</div><div class="val" style="font-size:19px">Informar saldo</div><div class="sub">Toque e digite quanto tem hoje nas contas</div></div>`;
  const pend=occs(CUR).filter(o=>!o.paid).reduce((x,o)=>x+(tipoOf(o)==='receita'?o.cents:-o.cents),0);
  return `<div class="kpi glass land feat" ${attrs} title="Toque para ajustar"><div class="lab">Saldo atual</div><div class="val" data-count="${a}">${brl(a)}</div><div class="sub">Hoje · toque para ajustar</div></div>`}
function pendente(ate){let v=0;for(let k=CUR;k<=ate;k=addM(k,1))for(const o of occs(k))if(!o.paid)v+=tipoOf(o)==='receita'?o.cents:-o.cents;return v}
function projBox(){const k=S.month,a=saldoAtual(),fim=`Fim de ${MES[+k.slice(5)-1]}`;
  if(k<CUR){const s=sums(k);return kpi('Projetado',s.saldo,`${fim}: só o saldo do mês`)}
  if(a==null){const s=sums(k);return kpi('Projetado',s.saldo,'Saldo do mês. Informe o Saldo atual para projetar a conta')}
  const v=a+pendente(k),neg=v<0;
  return `<div class="kpi glass land"><div class="lab">Projetado</div><div class="val" data-count="${v}" style="${neg?'color:var(--bad)':''}">${brl(v)}</div><div class="sub">${fim}, depois de tudo que falta entrar e sair</div></div>`}
function saldoForm(){const a=saldoAtual();
  openDialog(mHead('Saldo atual')+`<form class="fm" id="sform" novalidate><div class="fld w"><label for="s_v">Quanto você tem hoje, somando as contas</label><input class="inp" id="s_v" inputmode="decimal" value="${a!=null?moneyInput(a):''}" placeholder="0,00" autocomplete="off"><span class="hint">Some o saldo das contas que você usa. Não conte limite de cheque especial nem de cartão. Se estiver negativo, use o sinal de menos.</span></div><p class="fld w hint">Daqui em diante, o app soma o que você marcar como recebido e desconta o que marcar como pago, inclusive faturas. Compra no crédito só sai do saldo quando a fatura é paga.</p><div class="err" id="s_e" hidden></div></form><div class="mf"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" data-act="saldo-save">Salvar saldo</button></div>`);$('#s_v').focus()}
function faturasSection(){const k=S.month;
  if(!S.cards.length)return allLoaded()?`<section class="card glass land"><div class="cardhead"><div><h2>Faturas dos cartões</h2><small>Cadastre seus cartões para acompanhar cada fatura.</small></div><button class="btn sm pri" data-act="new-card">${ic('plus')}Cartão</button></div></section>`:'';
  const dados=S.cards.map(c=>{const L=occs(k).filter(o=>o.tx?.cartaoId===c.id),tot=L.reduce((a,o)=>a+o.cents,0),pend=L.filter(o=>!o.paid).reduce((a,o)=>a+o.cents,0),venc=L[0]?.date||clampDay(k,c.venc),next=occs(addM(k,1)).filter(o=>o.tx?.cartaoId===c.id).reduce((a,o)=>a+o.cents,0);return{c,tot,pend,venc,next}});
  const total=dados.reduce((a,d)=>a+d.pend,0);
  return `<section class="card glass land"><div class="cardhead"><div><h2>Faturas dos cartões</h2><small>${mLong(k)} · ${brl(total)} em aberto</small></div><button class="btn sm" data-go="faturas">Ver faturas</button></div><div class="grid g3">${dados.map(({c,tot,pend,venc,next})=>{const st=!tot?'<span class="chip sm">Sem compras</span>':!pend?'<span class="chip sm good">Paga</span>':venc<TODAY?'<span class="chip sm bad">Atrasada</span>':'<span class="chip sm warn">Em aberto</span>';
    return `<div class="ms"><div class="legend" style="justify-content:space-between;align-items:center"><b style="font-size:14px">${esc(c.nome)}</b>${st}</div><div class="big" style="font-size:22px;margin:6px 0 2px">${brl(tot)}</div><span>Vence ${dBr(venc)}${c.titular?' · '+esc(c.titular):''}</span><br><span>Próxima: ${brl(next)}</span>${pend?`<button class="btn sm pri" style="display:flex;width:100%;margin-top:8px" data-act="ask-fatura" data-card="${c.id}" data-k="${k}">Pagar ${brl(pend)}</button>`:tot?`<button class="btn sm" style="display:flex;width:100%;margin-top:8px" data-act="ask-unpay" data-card="${c.id}" data-k="${k}">Desfazer pagamento</button>`:''}</div>`}).join('')}</div></section>`}
function debtSummary(best){const list=S.debts.filter(d=>d.saldoCents>0).sort((a,b)=>(best.payoff[a.id]||999)-(best.payoff[b.id]||999)||(b.jurosMes||0)-(a.jurosMes||0)).slice(0,5);
  if(!list.length)return emptyBox('Dívidas zeradas','Próxima etapa: reserva de emergência.');
  return list.map((d,i)=>`<div class="item"><span class="tag ${d.situacao==='atrasada'?'bad':''}">${i+1}</span><div class="tx"><b>${esc(d.credor)}</b><small>${d.jurosMes!=null?String(d.jurosMes).replace('.',',')+'% a.m.':'juros não informados'}${best.payoff[d.id]?` · quita em ${mShort(addM(CUR,best.payoff[d.id]))}`:''}</small></div><div class="money">${brl(d.saldoCents)}</div></div>`).join('')}
function attItem(a){if(a.kind==='val'){const t=a.o.tx;return `<div class="item"><span class="tag warn">${ic('clock')}</span><div class="tx"><b>Informar valor: ${esc(t.descricao)}</b><small>${t.tipo==='receita'?'recebe':'vence'} ${dBr(a.o.date)}${a.cents?` · previsão ${brl(a.cents)}`:' · sem previsão'}</small></div><button class="btn sm" data-act="set-val" data-id="${t.id}" data-k="${a.o.key}">Informar</button></div>`}
  const late=a.date<TODAY,when=late?`venceu ${dBr(a.date)}`:a.date===TODAY?'vence hoje':`vence ${dBr(a.date)}`;
  if(a.kind==='fatura')return `<div class="item"><span class="tag ${late?'bad':'warn'}">${ic('cartao')}</span><div class="tx"><b>Fatura ${esc(a.card.nome)} · ${brl(a.cents)}</b><small>Fatura de ${mShort(a.key)} · ${when}</small></div><button class="btn sm" data-act="ask-fatura" data-card="${a.card.id}" data-k="${a.key}">Pagar</button></div>`;
  if(a.kind==='debt'){const d=a.o.debt;return `<div class="item"><span class="tag ${late?'bad':'warn'}">${ic('divida')}</span><div class="tx"><b>${esc(d.credor)} · ${brl(a.cents)}</b><small>Dívida · ${when}</small></div><button class="btn sm" data-act="pay-debt" data-id="${d.id}">Pagar</button></div>`}
  const t=a.o.tx,rec=t.tipo==='receita';return `<div class="item"><span class="tag ${rec?'good':late?'bad':'warn'}">${ic(rec?'up':late?'alert':'clock')}</span><div class="tx"><b>${a.o.parcial==='resto'?'Restante: ':''}${esc(t.descricao)} · ${brl(a.cents)}</b><small>${rec?'previsto '+dBr(a.date):when}${a.o.parcial==='resto'?` · já ${rec?'recebido':'pago'} ${brl(a.o.full-a.cents)} de ${brl(a.o.full)}`:''}</small></div><div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">${a.o.parcial?'':`<button class="btn sm" data-act="parc-pay" data-id="${t.id}" data-k="${a.o.key}">Outro valor</button>${t.cartaoId?'':`<button class="btn sm" data-act="pular" data-id="${t.id}" data-k="${a.o.key}">Pular mês</button>`}`}<button class="btn sm" data-act="mark" data-id="${t.id}" data-k="${a.o.key}">${rec?'Recebi':'Paguei'}</button></div></div>`}
function groupStack(s){const t=s.out||1;return `<div class="stack" role="img" aria-label="Divisão por grupo">${Object.keys(GRUPOS).filter(g=>s.grp[g]).map(g=>`<i style="width:${s.grp[g]/t*100}%;background:${GRUPOS[g].cor}" data-tip="${esc(GRUPOS[g].nome+': '+brl(s.grp[g]))}"></i>`).join('')}</div><div class="legend" style="margin-top:8px">${Object.keys(GRUPOS).map(g=>`<span><i style="background:${GRUPOS[g].cor}"></i>${GRUPOS[g].nome} ${Math.round(s.grp[g]/t*100)}%</span>`).join('')}</div>`}
const catColor=c=>{for(const g in CAT_D)if(CAT_D[g].includes(c))return GRUPOS[g].cor;const x=(S.cfg.cats||[]).find(i=>i.nome===c);return x?GRUPOS[x.grupo]?.cor||'var(--g2)':'var(--g2)'};
function catBar(c,v,max,total,meta=''){return `<button class="bar" data-act="filter-cat" data-c="${esc(c)}"><span class="nm">${esc(c)}</span><span class="vl">${brl(v)}</span><span class="tr"><i style="width:${v/max*100}%;background:${catColor(c)}"></i></span><span class="mt"><span>${Math.round(v/total*100)}% das saídas</span>${meta}</span></button>`}

function txRow(o){const d=o.debt,t=o.tx,rec=tipoOf(o)==='receita';
  const forma=d?'<span class="chip sm warn">Dívida</span>':t.modo==='parcelado'?`<span class="chip sm">Parcela ${o.n}/${o.N}</span>`:t.modo==='recorrente'?(o.variavel?`<span class="chip sm ${o.informado?'':'warn'}">${o.informado?'Variável':'Estimado'}</span> <button class="btn sm" data-act="set-val" data-id="${t.id}" data-k="${o.key}">${o.informado?'Alterar':'Informar'}</button>`:'<span class="chip sm">Recorrente</span>'):'<span class="chip sm">À vista</span>';
  const card=t?.cartaoId&&S.cards.find(c=>c.id===t.cartaoId);
  const pz=o.parcial==='parte'?` <span class="chip sm good">Parte paga</span>`:o.parcial==='resto'?` <span class="chip sm warn">Restante</span>`:o.parcial==='quitado'?(o.prox?` <span class="chip sm">Passado p/ ${mShort(addM(o.key,1))}</span>`:` <span class="chip sm">Valor ajustado</span>`):'';
  const stat=o.parcial==='parte'||o.parcial==='quitado'?`<button class="btn sm" data-act="parc-pay" data-id="${t.id}" data-k="${o.key}">${o.prox&&!o.cents?'Adiado':`${rec?'Recebido':'Pago'} ${o.parcial==='parte'?'em parte':'ajustado'}`}</button>`:d?`<button class="btn sm" data-act="pay-debt" data-id="${d.id}">Pagar</button>`:card?(o.paid?'<span class="chip sm good">Fatura paga</span>':'<span class="chip sm">Na fatura</span>'):`<label class="tog" data-stop="1"><input type="checkbox" data-act="mark-box" data-id="${t.id}" data-k="${o.key}" ${o.paid?'checked':''}><span>${o.paid?(rec?'Recebido':'Pago'):(rec?'A receber':(o.date<TODAY?'Atrasado':'A pagar'))}</span></label>${!o.paid&&!o.parcial?`<span class="lnks"><button class="lnk" data-act="parc-pay" data-id="${t.id}" data-k="${o.key}">Outro valor</button>${t.cartaoId?'':`<button class="lnk" data-act="pular" data-id="${t.id}" data-k="${o.key}">Pular mês</button>`}</span>`:''}`;
  return `<div class="row" ${t?`data-act="edit-tx" data-id="${t.id}" data-k="${o.key}" role="button" tabindex="0"`:''} style="${t?'cursor:pointer':''}"><span class="dt">${dBr(o.date)}</span><div class="ds"><b>${esc(d?d.credor:t.descricao)}${t?.anexos?.length?` <button class="chip sm" style="vertical-align:1px" data-act="ver-anexo" data-id="${t.id}" aria-label="Ver nota fiscal">${ic('clip').replace('class="ic"','class="ic" style="width:12px;height:12px"')}${t.anexos.length>1?t.anexos.length:'Nota'}</button>`:''}</b><small>${esc(d?'Parcela da dívida':(t.categoria||''))}${card?' · '+esc(card.nome):t?.meio&&MEIOS[t.meio]?' · '+MEIOS[t.meio]:''}${t?.fornecedorId&&fornById(t.fornecedorId)?' · '+esc(fornById(t.fornecedorId).nome):''}</small></div><div class="ct">${forma}${pz}</div><div class="money ${rec?'in':''}">${o.variavel&&!o.informado?'≈ ':''}${rec?'+':''}${brl(o.cents)}</div><div class="end">${stat}</div></div>`}
document.addEventListener('click',e=>{const d=document.getElementById('f-meio-d');if(d&&d.open&&!d.contains(e.target))d.open=false});
const meioKey=o=>o.debt?'divida':o.tx.cartaoId?'c:'+o.tx.cartaoId:'m:'+(o.tx.meio==='cartao'?'pix':(o.tx.meio||'pix'));
function meioOpts(){const L=occs(S.month),usados=new Set(L.map(meioKey)),op=Object.entries(MEIOS).filter(([k])=>k!=='cartao').map(([k,n])=>['m:'+k,n]);
  for(const c of S.cards)op.push(['c:'+c.id,`Crédito · ${c.nome}`]);if(usados.has('divida'))op.push(['divida','Parcelas de dívidas']);
  for(const k of S.fMeios)if(!op.some(x=>x[0]===k))op.push([k,k.startsWith('c:')?'Cartão excluído':k]);
  return op.map(([k,n])=>({k,n,qtd:L.filter(o=>meioKey(o)===k).length}))}
function meioResumo(){const f=S.fMeios;if(!f.length)return 'Todas as formas';const op=meioOpts().filter(x=>f.includes(x.k)).map(x=>x.n.replace('Crédito · ',''));return op.length<=2?op.join(', '):`${op.length} formas de pagamento`}
function meioFiltroHtml(){return `<details class="msel ${S.fMeios.length?'on':''}" id="f-meio-d"><summary class="sel" aria-label="Forma de pagamento"><span id="f-meio-s">${esc(meioResumo())}</span></summary><div class="mpop glass" role="group" aria-label="Formas de pagamento">${meioOpts().map(x=>`<label class="mopt"><input type="checkbox" data-meio="${x.k}" ${S.fMeios.includes(x.k)?'checked':''}><span>${esc(x.n)}</span><small>${x.qtd||''}</small></label>`).join('')}<div class="mact"><button class="btn sm" data-act="f-meio-all">Só crédito</button><button class="btn sm" data-act="f-meio-clear">Limpar</button></div></div></details>`}
function txListHtml(){let L=occs(S.month).slice().sort((a,b)=>a.date.localeCompare(b.date));
  if(S.fTipo!=='todos')L=L.filter(o=>tipoOf(o)===S.fTipo);
  if(S.fCat)L=L.filter(o=>(o.debt?'Pagamento de dívida':o.tx.categoria)===S.fCat);
  if(S.fStatus==='abertos')L=L.filter(o=>!o.paid);if(S.fStatus==='pagos')L=L.filter(o=>o.paid);
  if(S.fMeios.length)L=L.filter(o=>S.fMeios.includes(meioKey(o)));
  if(S.fVal.trim()){const q=S.fVal.trim(),exato=/[,.]\d{1,2}$/.test(q),c=parseMoney(q);if(c!=null){const vs=o=>[o.cents,o.full,o.debt?null:o.tx.valorCents].filter(x=>x!=null);L=L.filter(o=>vs(o).some(v=>exato?v===c:Math.floor(v/100)===Math.floor(c/100)))}}
  if(S.fText){const q=S.fText.toLowerCase();L=L.filter(o=>(o.debt?o.debt.credor:(o.tx.descricao+' '+o.tx.categoria)).toLowerCase().includes(q))}
  if(!L.length)return emptyBox(occs(S.month).length?'Nada com esses filtros':'Nenhum lançamento neste mês',occs(S.month).length?'Limpe os filtros para ver tudo.':'Registre uma receita ou despesa à vista, parcelada ou recorrente.',occs(S.month).length?'':`<button class="btn sm pri" data-act="new-tx">Novo lançamento</button>`);
  const ent=L.filter(o=>tipoOf(o)==='receita').reduce((a,o)=>a+o.cents,0),sai=L.filter(o=>tipoOf(o)!=='receita').reduce((a,o)=>a+o.cents,0);
  return `<div class="row hd"><span>Vence</span><span>Descrição</span><span>Forma</span><span class="money" style="font-weight:400">Valor</span><span style="text-align:right">Situação</span></div><div class="rows">${L.map(txRow).join('')}</div><div class="legend" style="justify-content:flex-end;padding:11px 8px 0"><span>Entradas <b>${brl(ent)}</b></span><span>Saídas <b>${brl(sai)}</b></span><span>${L.length} itens</span></div>`}
function pageLanc(){const s=sums(S.month),cats=[...new Set(occs(S.month).map(o=>o.debt?'Pagamento de dívida':o.tx.categoria))].sort();
  return `<div class="head land"><div><h1>Lançamentos</h1><p>${mLong(S.month)}: parcelas e recorrências entram sozinhas em cada mês.</p></div><div class="acts"><button class="btn" data-act="import">${ic('up')}Importar extrato</button><button class="btn" data-act="new-rec">${ic('plus')}Receita</button><button class="btn pri" data-act="new-desp">${ic('plus')}Despesa</button></div></div>
  <div class="grid g3">${kpi('Entradas',s.in,`${brl(s.inPaid)} recebidos`)}${kpi('Saídas',s.out,`${brl(s.outPaid)} pagos`)}${kpi('Saldo',s.saldo,s.saldo>=0?'Sobra':'Falta')}</div>
  <section class="card glass land"><div class="filters"><div class="seg" role="group" aria-label="Tipo">${[['todos','Todos'],['despesa','Despesas'],['receita','Receitas']].map(([v,n])=>`<button class="${S.fTipo===v?'on':''}" data-act="f-tipo" data-v="${v}">${n}</button>`).join('')}</div>
    <select class="sel" id="f-cat" aria-label="Categoria"><option value="">Todas as categorias</option>${cats.map(c=>`<option ${S.fCat===c?'selected':''}>${esc(c)}</option>`).join('')}</select>
    <select class="sel" id="f-status" aria-label="Situação"><option value="">Toda situação</option><option value="abertos" ${S.fStatus==='abertos'?'selected':''}>Em aberto</option><option value="pagos" ${S.fStatus==='pagos'?'selected':''}>Pagos e recebidos</option></select>
    ${meioFiltroHtml()}
    <input class="inp" id="f-text" placeholder="Buscar descrição" value="${esc(S.fText)}" aria-label="Buscar"><input class="inp fval" id="f-val" inputmode="decimal" placeholder="Valor: 0,00" value="${esc(S.fVal)}" aria-label="Buscar por valor" autocomplete="off"></div>
    <div class="scroll"><div id="txlist">${txListHtml()}</div></div></section>`}
function pageOnde(){const k=S.month,s=sums(k),cats=Object.entries(s.cat).sort((a,b)=>b[1]-a[1]);
  const avg=c=>{const v=[1,2,3].map(i=>sums(addM(k,-i)).cat[c]||0);const n=v.filter(Boolean).length;return n?v.reduce((a,b)=>a+b,0)/n:null};
  const tops=occs(k).filter(o=>tipoOf(o)!=='receita').sort((a,b)=>b.cents-a.cents).slice(0,6);
  const finP=s.in?Math.round(s.grp.fin/s.in*100):null;
  const cortar=s.grp.nao+s.grp.fin;
  return `<div class="head land"><div><h1>Para onde vai</h1><p>Valores pelo mês em que a parcela ou fatura vence, que é quando o dinheiro sai de fato.</p></div></div>
  <div class="grid g4">${kpi('Essenciais',s.grp.essencial,s.out?`${Math.round(s.grp.essencial/s.out*100)}% das saídas`:'—')}${kpi('Não essenciais',s.grp.nao,s.out?`${Math.round(s.grp.nao/s.out*100)}% das saídas`:'—')}${kpi('Financeiras',s.grp.fin,finP!=null?`${finP}% da renda`:'juros, tarifas, dívidas')}${kpi('Onde dá para mexer',cortar,'Não essenciais + financeiras')}</div>
  <div class="grid g21">
    <section class="card glass land"><div class="cardhead"><div><h2>Por categoria</h2><small>${mLong(k)}. Clique para ver os lançamentos.</small></div></div>
      ${s.out?groupStack(s)+`<div style="margin-top:8px">${cats.map(([c,v])=>{const a=avg(c);let m='';if(a){const p=Math.round((v-a)/a*100);m=`<span>${p>=0?'+':''}${p}% sobre a média de 3 meses</span>`}return catBar(c,v,cats[0][1],s.out,m)}).join('')}</div>`:emptyBox('Sem despesas neste mês','Lance despesas para ver o ranking.',`<button class="btn sm pri" data-act="new-desp">Lançar despesa</button>`)}</section>
    <div class="grid" style="align-content:start">
      <section class="card glass land"><div class="cardhead"><h2>Maiores saídas</h2></div>${tops.length?tops.map(o=>`<div class="item"><div class="tx"><b>${esc(o.debt?o.debt.credor:o.tx.descricao)}</b><small>${esc(o.debt?'Dívida':o.tx.categoria)}${o.n?` · ${o.n}/${o.N}`:''}</small></div><div class="money">${brl(o.cents)}</div></div>`).join(''):'<p class="sub">Nada ainda.</p>'}</section>
    </div>
  </div>
  <section class="card glass land"><div class="cardhead"><div><h2>Evolução dos gastos</h2><small>Até ${mLong(k)}</small></div><div class="legend">${Object.values(GRUPOS).map(g=>`<span><i style="background:${g.cor}"></i>${g.nome}</span>`).join('')}</div></div><div class="chart" data-chart="groups" style="min-height:220px"></div></section>`}
function phaseOf(){const s=sums(CUR),lateN=attention().filter(a=>a.date<TODAY).length;
  if(!S.debts.length)return{i:0,why:'Cadastre todas as dívidas para calcular a ordem e o prazo.'};
  if(totalDebt()===0)return{i:3,why:'Saldo zerado. Próxima etapa: reserva de emergência.'};
  if(s.saldo<0||lateN)return{i:0,why:s.saldo<0?`O mês atual fecha em ${brl(s.saldo)}. Primeiro é preciso parar de aumentar a dívida.`:`Há ${lateN} ${lateN>1?'contas':'conta'} em atraso. Regularize antes de acelerar.`};
  if(!(S.cfg.extraCents>0))return{i:1,why:`O mês atual sobra ${brl(s.saldo)}. Defina abaixo quanto vai para as dívidas além da parcela.`};
  return{i:2,why:`${brl(S.cfg.extraCents)} por mês acima das parcelas. Mantenha enquanto o saldo do mês permitir.`}}
function pageDividas(){const open=S.debts.filter(d=>d.saldoCents>0),debt=totalDebt(),minM=open.reduce((a,d)=>a+(d.parcelaCents||0),0),juros=open.reduce((a,d)=>a+d.saldoCents*(d.jurosMes||0)/100,0),pago=S.debts.flatMap(d=>d.pagamentos||[]).reduce((a,p)=>a+p.valorCents,0);
  const ph=phaseOf(),names=['Estabilização','Controle','Ataque','Quitação'],desc=['Parar de aumentar','Sobra todo mês','Valor extra na dívida','Dívida zero'];
  const sorted=[...S.debts].sort((a,b)=>(b.saldoCents>0)-(a.saldoCents>0)||(b.jurosMes??-1)-(a.jurosMes??-1));
  const s=sums(CUR);
  return `<div class="head land"><div><h1>Dívidas</h1><p>${esc(ph.why)}</p></div><div class="acts"><button class="btn pri" data-act="new-debt">${ic('plus')}Dívida</button></div></div>
  <div class="phase land">${names.map((n,i)=>`<div class="ph ${i===ph.i?'on':i<ph.i?'ok':''}"><b>${i+1}. ${n}</b>${desc[i]}</div>`).join('')}</div>
  <div class="grid g4">${kpi('Saldo devedor',debt,`${open.length} abertas`)}${kpi('Parcelas por mês',minM,s.in?`${Math.round(minM/s.in*100)}% da renda do mês`:'mínimo a pagar')}${kpi('Juros por mês',Math.round(juros),open.some(d=>d.jurosMes==null)?'há dívida sem taxa informada':'estimativa sobre o saldo atual')}${kpi('Já pago',pago,'pagamentos registrados aqui')}</div>
  <section class="card glass land"><div class="cardhead"><div><h2>Inventário</h2><small>Saldo é o valor que você informou. Atualize quando o banco mudar.</small></div></div>
   ${S.debts.length?sorted.map(d=>{const prog=d.saldoInicial?Math.round((1-d.saldoCents/d.saldoInicial)*100):0;const st=d.saldoCents<=0?'<span class="chip sm good">Quitada</span>':d.situacao==='atrasada'?'<span class="chip sm bad">Atrasada</span>':d.situacao==='negociando'?'<span class="chip sm warn">Negociando</span>':'<span class="chip sm">Em dia</span>';
     return `<div class="debt"><div><b class="t">${esc(d.credor)}</b><small>${esc(d.tipo||'')}${d.titular?' · '+esc(d.titular):''}</small><div class="chips" style="margin-top:5px">${st}${d.negativada?'<span class="chip sm bad">Negativada</span>':''}</div></div><div><small>Saldo</small><span class="n">${brl(d.saldoCents)}</span>${d.saldoInicial&&prog>0?`<div class="prog" style="margin-top:5px"><i style="width:${prog}%"></i></div>`:''}</div><div><small>Juros</small><span class="n">${d.jurosMes!=null?String(d.jurosMes).replace('.',',')+'% a.m.':'Não informado'}</span></div><div><small>Parcela</small><span class="n">${d.parcelaCents?brl(d.parcelaCents):'—'}</span><small>${d.parcelasRestantes!=null?d.parcelasRestantes+' restantes':''}${d.venc?' · dia '+d.venc:''}</small></div><div class="acts"><button class="btn sm" data-act="edit-debt" data-id="${d.id}">Editar</button>${d.saldoCents>0?`<button class="btn sm pri" data-act="pay-debt" data-id="${d.id}">Pagar</button>`:''}</div></div>`}).join(''):emptyBox('Nenhuma dívida cadastrada','Comece pela maior ou pela mais atrasada. Fatura de cartão vencida também entra aqui.',`<button class="btn sm pri" data-act="new-debt">Cadastrar dívida</button>`)}</section>
  ${open.length?`<section class="card glass land"><div class="cardhead"><div><h2>Plano de quitação</h2><small>Paga a parcela de todas e joga o resto em uma dívida por vez. Quando uma acaba, a parcela dela passa para a próxima.</small></div></div>
    <div class="fld" style="margin-bottom:12px"><label for="extra">Extra por mês além das parcelas: <b id="extra-v">${brl(S.cfg.extraCents||0)}</b></label>
      <input type="range" id="extra" min="0" max="${Math.max(500000,S.cfg.extraCents||0)}" step="5000" value="${S.cfg.extraCents||0}">
      <span class="hint">Referência: o saldo do mês atual ${s.saldo>=0?`sobra ${brl(s.saldo)}`:`falta ${brl(-s.saldo)}`}. Não coloque aqui mais do que sobra de verdade.</span></div>
    <div id="plan"></div></section>`:''}`}
function renderPlan(){const box=$('#plan');if(!box)return;const r=planFor();S.planSim=r;
  const pick=S.strategy||(S.strategy='juros'),sel=r[pick];
  const nome={juros:'Maiores juros',saldo:'Menor saldo',min:'Só o mínimo'},noRate=S.debts.filter(d=>d.saldoCents>0&&d.jurosMes==null),noMin=S.debts.filter(d=>d.saldoCents>0&&!d.parcelaCents);
  const card=k=>{const x=r[k];return `<button class="strat ${pick===k?'on':''}" data-act="strat" data-v="${k}"><small>${nome[k]}</small><b>${x.never?'Não quita':prazo(x.months)}</b><small>${x.never?'o valor não vence os juros':`${brl(Math.round(x.juros))} em juros · fim ${mShort(addM(CUR,x.months))}`}</small></button>`};
  const eco=(!r.min.never&&!r.juros.never)?r.min.juros-r.juros.juros:null;
  const rec=r.juros.never?`Com esse valor a dívida não acaba: os juros consomem o pagamento. Aumente o extra ou negocie as taxas.`:r.min.never?`Só com o mínimo a dívida não acaba. Com ${brl(S.cfg.extraCents||0)} de extra, ela termina em ${prazo(r.juros.months)}.`:eco>0?`Atacar os maiores juros economiza ${brl(Math.round(eco))} e ${r.min.months-r.juros.months} meses em relação a pagar só o mínimo.`:'';
  const dif=(!r.juros.never&&!r.saldo.never)?r.saldo.juros-r.juros.juros:0;
  const order=Object.entries(sel.payoff).sort((a,b)=>a[1]-b[1]);
  box.innerHTML=`<div class="grid g3">${card('juros')}${card('saldo')}${card('min')}</div>
   ${rec?`<p style="margin:12px 0 2px"><b>${rec}</b>${dif>100?` Menor saldo custa ${brl(Math.round(dif))} a mais em juros, mas dá vitórias mais cedo.`:''}</p>`:''}
   ${noRate.length?`<p class="banner" style="margin-top:10px">Sem taxa informada: ${noRate.map(d=>esc(d.credor)).join(', ')}. A conta trata como juros zero, então o prazo real é maior.</p>`:''}
   ${noMin.length?`<p class="banner" style="margin-top:10px">Sem parcela informada: ${noMin.map(d=>esc(d.credor)).join(', ')}. Só recebe dinheiro quando sobrar o extra.</p>`:''}
   <div class="cardhead" style="margin:16px 0 6px"><h2>Saldo projetado</h2><div class="legend"><span><i style="background:var(--s-in)"></i>Maiores juros</span><span><i style="background:var(--g1)"></i>Menor saldo</span><span><i style="background:var(--g2)"></i>Só o mínimo</span></div></div>
   <div class="chart" data-chart="plan" style="min-height:220px"></div>
   ${order.length?`<h2 style="margin:14px 0 4px">Ordem de quitação (${nome[pick].toLowerCase()})</h2><div class="chips">${order.map(([id,m],i)=>`<span class="chip">${i+1}. ${esc(S.debts.find(d=>d.id===id)?.credor)} · ${mShort(addM(CUR,m))}</span>`).join('')}</div>`:''}
   <h2 style="margin:16px 0 4px">Mês a mês</h2><div class="scroll"><table><thead><tr><th>Mês</th><th>Quanto em cada dívida</th><th class="num">Total</th><th class="num">Saldo depois</th></tr></thead><tbody>${sel.plano.slice(0,S.planMonths||12).map(p=>`<tr><td style="white-space:nowrap">${mShort(addM(CUR,p.m-1))}</td><td>${Object.entries(p.pays).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]).map(([id,v])=>`${esc(p.nomes[id])} ${brl(Math.round(v))}`).join(' · ')}</td><td class="num">${brl(Math.round(p.total))}</td><td class="num">${brl(Math.round(p.saldo))}</td></tr>`).join('')}</tbody></table></div>
   ${sel.plano.length>(S.planMonths||12)?`<button class="btn sm" data-act="plan-more" style="margin-top:9px">Ver todos os ${sel.plano.length} meses</button>`:''}`;
  $$('[data-chart="plan"]').forEach(drawPlan)}
function pageCartoes(){const k=S.month;
  return `<div class="head land"><div><h1>Cartões</h1><p>Compras no cartão entram na fatura certa pelo dia de fechamento. Fatura antiga em atraso vai em Dívidas, para contar os juros.</p></div><div class="acts"><button class="btn" data-go="faturas">${ic('fatura')}Faturas</button><button class="btn pri" data-act="new-card">${ic('plus')}Cartão</button></div></div>
  ${S.cards.length?`<div class="grid g3">${S.cards.map(c=>{const list=occs(k).filter(o=>o.tx?.cartaoId===c.id),fat=list.reduce((a,o)=>a+o.cents,0),pend=list.filter(o=>!o.paid).reduce((a,o)=>a+o.cents,0);
    let usado=0;for(const t of S.tx){if(t.cartaoId!==c.id)continue;for(const o of occsOf(t,addM(CUR,12)))if(!o.paid&&(t.modo!=='recorrente'||o.key<=addM(CUR,1)))usado+=o.cents}
    const pct=c.limiteCents?Math.round(usado/c.limiteCents*100):0,prox=[1,2,3].map(i=>{const m=addM(k,i);return [m,occs(m).filter(o=>o.tx?.cartaoId===c.id).reduce((a,o)=>a+o.cents,0)]});
    return `<article class="ccard land"><div class="cardhead" style="margin:0"><div><h2>${esc(c.nome)}</h2><small>${esc(c.titular||'')}${c.titular?' · ':''}fecha dia ${c.fecha}, vence dia ${c.venc}</small></div><button class="btn sm" data-act="edit-card" data-id="${c.id}">Editar</button></div>
      <div><small class="sub">Fatura de ${mShort(k)}</small><div class="big" style="font-size:27px">${brl(fat)}</div><small class="sub">${fat?(pend?`${brl(pend)} em aberto`:'Paga'):'Sem compras nesta fatura'}</small></div>
      ${c.limiteCents?`<div><div class="legend" style="justify-content:space-between;margin-bottom:5px"><span>Limite comprometido</span><span>${pct}% de ${brl(c.limiteCents)}</span></div><div class="prog"><i style="width:${Math.min(100,pct)}%;background:${pct>=80?'var(--bad)':pct>=50?'var(--warn)':'var(--good)'}"></i></div></div>`:''}
      <div class="legend" style="justify-content:space-between">${prox.map(([m,v])=>`<span>${mShort(m)}<br><b style="color:var(--fg)">${brl(v)}</b></span>`).join('')}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm" data-act="fat-open" data-card="${c.id}">Ver fatura detalhada</button>${pend?`<button class="btn sm pri" data-act="ask-fatura" data-card="${c.id}" data-k="${k}">Marcar fatura como paga</button>`:''}</div>
    </article>`}).join('')}</div>
    <section class="card glass land"><div class="cardhead"><div><h2>Compras nas faturas de ${mShort(k)}</h2></div></div>${(()=>{const L=occs(k).filter(o=>o.tx?.cartaoId).sort((a,b)=>b.cents-a.cents);return L.length?`<div class="rows">${L.map(txRow).join('')}</div>`:emptyBox('Nenhuma compra neste mês','Lance uma despesa e escolha o cartão como forma de pagamento.',`<button class="btn sm pri" data-act="new-desp">Lançar despesa</button>`)})()}</section>`
  :`<section class="card glass land">${emptyBox('Nenhum cartão cadastrado','Cadastre nome, titular, limite, fechamento e vencimento de cada cartão.',`<button class="btn sm pri" data-act="new-card">Cadastrar cartão</button>`)}</section>`}`}
function pageProx(){const k=S.month,[y,m]=k.split('-').map(Number),firstDow=new Date(y,m-1,1).getDay(),n=dim(k),by={};
  occs(k).forEach(o=>{(by[o.date]=by[o.date]||[]).push(o)});
  let cells='';for(let i=0;i<firstDow;i++)cells+='<div class="day off"></div>';
  for(let d=1;d<=n;d++){const iso=`${k}-${pad(d)}`,L=by[iso]||[],o=L.filter(x=>tipoOf(x)!=='receita').reduce((a,x)=>a+x.cents,0),i=L.filter(x=>tipoOf(x)==='receita').reduce((a,x)=>a+x.cents,0);
    cells+=`<button class="day ${iso===TODAY?'today':''} ${iso===S.day?'sel':''}" data-act="day" data-d="${iso}" ${L.length?`data-tip="${esc(L.map(x=>`${x.debt?x.debt.credor:x.tx.descricao}: ${brl(x.cents)}`).join('\n'))}"`:''} aria-label="Dia ${d}"><b>${d}</b>${i?`<span class="i">+${compact(i)}</span>`:''}${o?`<span class="o">−${compact(o)}</span>`:''}</button>`}
  const dayList=S.day&&S.day.startsWith(k)?(by[S.day]||[]):[];
  const rows=Array.from({length:12},(_,i)=>{const mk=addM(CUR,i);return{mk,...sums(mk)}});let acc=0;
  const ends=[];for(const t of S.tx){if(t.tipo!=='despesa'||t.modo!=='parcelado')continue;const l=occsOf(t,'9999-12');if(!l.length)continue;const u=l[l.length-1];if(u.key>=CUR)ends.push({t,key:u.key,c:u.cents})}ends.sort((a,b)=>a.key.localeCompare(b.key));
  return `<div class="head land"><div><h1>Próximos meses</h1><p>Previsão com o que já está cadastrado. Gastos que você ainda vai fazer não entram.</p></div></div>
  <section class="card glass land"><div class="cardhead"><div><h2>12 meses</h2><small>Clique para abrir o mês. O acumulado parte de zero em ${mShort(CUR)} e não inclui saldo em conta.</small></div></div><div class="scroll"><table><thead><tr><th>Mês</th><th class="num">Entradas</th><th class="num">Fixos</th><th class="num">Parcelas</th><th class="num">Dívidas</th><th class="num">À vista</th><th class="num">Saldo</th><th class="num">Acumulado</th></tr></thead><tbody>${rows.map(r=>{acc+=r.saldo;return `<tr data-act="month" data-k="${r.mk}" style="cursor:pointer${r.mk===k?';background:var(--glass-3)':''}"><td style="white-space:nowrap;font-weight:600">${mShort(r.mk)}</td><td class="num">${brl(r.in)}</td><td class="num">${brl(r.rec)}</td><td class="num">${brl(r.parc)}</td><td class="num">${brl(r.div)}</td><td class="num">${brl(r.avista)}</td><td class="num" style="font-weight:600;color:${r.saldo<0?'var(--bad)':'var(--fg)'}">${brl(r.saldo)}</td><td class="num" style="color:${acc<0?'var(--bad)':'var(--fg2)'}">${brl(acc)}</td></tr>`}).join('')}</tbody></table></div></section>
  <div class="grid g21"><section class="card glass land"><div class="cardhead"><div><h2>${mLong(k)[0].toUpperCase()+mLong(k).slice(1)}</h2><small>Clique num dia para ver o que vence.</small></div></div><div class="cal">${['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'].map(d=>`<div class="dow">${d}</div>`).join('')}${cells}</div>
    ${S.day?`<div style="margin-top:12px"><h2 style="margin-bottom:4px">Dia ${dBr(S.day)}</h2>${dayList.length?`<div class="rows">${dayList.map(txRow).join('')}</div>`:'<p class="sub">Nada neste dia.</p>'}</div>`:''}</section>
    <section class="card glass land"><div class="cardhead"><div><h2>Parcelas que terminam</h2><small>Dinheiro que volta para o orçamento</small></div></div>${ends.length?ends.slice(0,8).map(e=>`<div class="item"><span class="tag good">${ic('check')}</span><div class="tx"><b>${esc(e.t.descricao)}</b><small>última em ${mShort(e.key)}</small></div><div class="money">${brl(e.c)}</div></div>`).join(''):emptyBox('Nenhuma parcela ainda','Compras parceladas aparecem aqui com o mês em que acabam.')}</section></div>`}

/* ---------- moldura e renderização ---------- */
function renderSide(){const debt=totalDebt(),acc=ls.get('fd_accent','menta'),at=attention().filter(a=>a.date<TODAY).length;
  const nav=(id,n,i,b='')=>`<button class="nav ${S.page===id?'on':''}" data-go="${id}" title="${n}">${ic(i)}<span>${n}</span>${b}</button>`;
  $('#side').innerHTML=`<div class="brand"><span class="mark"><svg width="26" height="26" viewBox="150 150 724 724" aria-hidden="true"><path d="M270 226H500A286 286 0 0 1 500 798H270Z" fill="none" stroke="currentColor" stroke-width="84" stroke-linejoin="round"/><g fill="currentColor"><rect x="350" y="330" width="76" height="350" rx="20"/><rect x="456" y="470" width="76" height="210" rx="20"/><rect x="562" y="590" width="76" height="90" rx="20"/></g></svg></span><div><b>Finanças do Davi</b><small>Sair das dívidas</small></div><button class="collapse" data-act="rail" aria-label="Recolher menu">${ic('panel')}</button></div>
   <div class="navlabel">Visão</div>${nav('painel','Painel','painel',at?`<span class="badge">${at}</span>`:'')}${nav('lancamentos','Lançamentos','lista')}${nav('para-onde-vai','Para onde vai','pizza')}
   <div class="navlabel">Plano</div>${nav('dividas','Dívidas','divida')}${nav('cartoes','Cartões','cartao')}${nav('faturas','Faturas','fatura')}${nav('proximos-meses','Próximos meses','cal')}${nav('casamento','Casamento','anel')}${nav('investimentos','Investimentos','invest')}
   <div class="navlabel">Ajustes</div>${nav('categorias','Categorias','tag')}
   <div class="grow"></div>
   <div class="mini"><small>Dívidas totais</small><b>${brl(debt)}</b><small>${S.debts.length?`${S.debts.filter(d=>d.saldoCents>0).length} abertas`:'Nada cadastrado'}</small></div>
   <div class="sidefoot"><div class="swatches" role="group" aria-label="Cor de destaque">${[['menta','#3fc9a0'],['floresta','#17603f'],['oceano','#3f78e0'],['ameixa','#7f5fc4'],['brasa','#e0512f']].map(([n,c])=>`<button class="sw ${acc===n?'on':''}" style="background:${c}" data-act="accent" data-v="${n}" aria-label="${n}" title="${n}"></button>`).join('')}</div>
   <button class="nav" data-act="look" title="Claro ou escuro">${ic('moon')}<span>Claro / escuro</span></button><button class="nav" data-act2="backup" title="Baixar backup">${ic('down')}<span>Baixar backup</span></button><button class="nav" data-act2="zerar" title="Zerar aplicativo" style="color:var(--bad)">${ic('trash')}<span>Zerar aplicativo</span></button><button class="nav" data-act2="sair" title="Sair">${ic('out')}<span>Sair</span></button><small style="color:var(--fg3);font-size:11px;padding:4px 11px">Versão ${APP_VER}</small></div>`;
  $('#bottom').innerHTML=PAGES.filter(p=>!['categorias','faturas','investimentos'].includes(p[0])).map(([id,n,i])=>`<button class="${S.page===id||(id==='cartoes'&&S.page==='faturas')?'on':''}" data-go="${id}">${ic(i)}${({lancamentos:'Extrato','para-onde-vai':'Gastos'})[id]||n.split(' ')[0]}</button>`).join('')}
function topbar(){const at=urgentes(attention()).length,dn=new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
  const nome=PAGES.find(p=>p[0]===S.page)?.[1];
  return `<div class="top glass"><div class="crumb"><b>${nome}</b> · ${dn}</div>
   <div class="monthsw"><button class="iconbtn" data-act="prev" aria-label="Mês anterior">${ic('left')}</button><b>${mLong(S.month).replace(' de ',' ')}</b><button class="iconbtn" data-act="next" aria-label="Próximo mês">${ic('right')}</button></div>
   ${S.month!==CUR?`<button class="btn sm" data-act="today">Hoje</button>`:''}
   <button class="bell" data-go="painel" aria-label="${at} pendências">${ic('bell')}${at?`<span class="badge">${at}</span>`:''}</button>
   <button class="btn pri newbtn" data-act="new-tx">${ic('plus')}Novo</button><button class="iconbtn mobout" data-go="categorias" aria-label="Categorias">${ic('tag')}</button><button class="iconbtn mobout" data-go="investimentos" aria-label="Investimentos">${ic('invest')}</button><div class="avatar" aria-hidden="true">DG</div><button class="iconbtn mobout" data-act="look" aria-label="Claro ou escuro">${ic('moon')}</button><button class="iconbtn mobout" data-act2="backup" aria-label="Baixar backup">${ic('down')}</button><button class="iconbtn mobout" data-act2="zerar" aria-label="Zerar aplicativo" style="color:var(--bad)">${ic('trash')}</button><button class="iconbtn mobout" data-act2="sair" aria-label="Sair">${ic('out')}</button><small class="mobout" style="color:var(--fg3);font-size:11px;align-self:center">v${APP_VER}</small></div>
   
   ${S.unreach?`<div class="banner">${S.dbErr==='permission-denied'?'Sua conta não tem permissão para abrir estes dados.':'Ainda não consegui carregar seus dados.'} <small>(${esc(S.dbErr||'sem resposta do banco')})</small> <button class="btn sm" data-act2="retry">Tentar de novo</button></div>`:''}`}
function render(animate=false){const act=document.activeElement,fid=act&&act.id&&main.contains(act)?act.id:null,caret=fid&&act.selectionStart;
  const y=window.scrollY;
  const page={painel:pagePainel,lancamentos:pageLanc,'para-onde-vai':pageOnde,dividas:pageDividas,cartoes:pageCartoes,'proximos-meses':pageProx,casamento:pageCas,categorias:pageCats,faturas:pageFaturas,investimentos:pageInv}[S.page]||pagePainel;
  renderSide();main.innerHTML=topbar()+page();
  renderPlan();drawCharts();
  if(fid){const el=document.getElementById(fid);if(el){el.focus();try{el.setSelectionRange(caret,caret)}catch{}}}
  if(animate){window.scrollTo(0,0);land()}else window.scrollTo(0,y)}
const motionOK=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches;
function land(){if(!motionOK()||!Element.prototype.animate)return;
  $$('.land',main).forEach((el,i)=>el.animate([{opacity:0,transform:'translateY(22px) scale(.985)'},{opacity:1,transform:'none'}],{duration:760,delay:i*55,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}));
  $$('[data-count]',main).forEach(el=>{const to=+el.dataset.count;if(!to)return;const t0=performance.now(),D=850;(function f(t){const p=Math.min(1,(t-t0)/D),e=1-Math.pow(1-p,4);el.textContent=brl(Math.round(to*e));if(p<1)requestAnimationFrame(f)})(t0)})}
const main=$('#main');
function go(p){S.page=p;S.day=null;S.fornSel=null;if(location.hash.slice(1)!==p)location.hash=p;render(true)}
function setMonth(k){S.month=k;S.day=null;dirty();S.fCat='';render(false);main.querySelectorAll('.kpi').forEach(el=>motionOK()&&el.animate?.([{opacity:.45},{opacity:1}],{duration:320}))}
let toastT;function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,2600)}
function refresh(){dirty();render(false)}

/* ---------- modais ---------- */
function openDialog(html){const old=$('#modal dialog');if(old){old.close();old.remove()}const d=document.createElement('dialog');d.innerHTML=html;$('#modal').appendChild(d);d.addEventListener('cancel',()=>setTimeout(closeDialog));d.addEventListener('click',e=>{if(e.target===d)closeDialog()});d.showModal();return d}
function closeDialog(){const d=$('#modal dialog');if(d){d.close();d.remove()}F=null}
const mHead=t=>`<div class="mh"><h2>${t}</h2><button class="iconbtn" data-act="close" aria-label="Fechar">${ic('x')}</button></div>`;
const seg=(field,opts,val,tone)=>`<div class="seg full ${tone?'tone':''}" role="group">${opts.map(([v,n])=>`<button type="button" class="${val===v?'on':''}" data-seg="${field}" data-v="${v}">${n}</button>`).join('')}</div>`;
let F=null;
function catOptions(tipo,val){if(tipo==='receita'){const L=catsR();if(val&&val!=='__nova'&&!L.includes(val))L.push(val);return L.map(c=>`<option ${c===val?'selected':''}>${esc(c)}</option>`).join('')+`<option value="__nova" ${val==='__nova'?'selected':''}>+ Nova categoria…</option>`}
  const allD=catsAllD();return (val&&val!=='__nova'&&!allD.includes(val)?`<option selected>${esc(val)}</option>`:'')+Object.keys(GRUPOS).map(g=>{return `<optgroup label="${GRUPOS[g].nome}">${catsD(g).map(c=>`<option ${c===val?'selected':''}>${esc(c)}</option>`).join('')}</optgroup>`}).join('')+`<option value="__nova" ${val==='__nova'?'selected':''}>+ Nova categoria…</option>`}
const MAX_ANEXOS=5,MAX_DATA=950000;
function comprimirFoto(file){return new Promise((ok,no)=>{const u=URL.createObjectURL(file),im=new Image();
  im.onerror=()=>{URL.revokeObjectURL(u);no(new Error('leitura'))};
  im.onload=()=>{URL.revokeObjectURL(u);const w0=im.naturalWidth,h0=im.naturalHeight;
    for(const lado of [1800,1500,1200,1000,800])for(const q of [.72,.6,.5]){const r=Math.min(1,lado/Math.max(w0,h0)),c=document.createElement('canvas');c.width=Math.round(w0*r);c.height=Math.round(h0*r);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);const d=c.toDataURL('image/jpeg',q);if(d.length<=MAX_DATA)return ok({dataUrl:d,w:c.width,h:c.height})}
    no(new Error('tamanho'))};im.src=u})}
function anexosForm(){const ex=(F.anexos||[]).filter(a=>!(F.anexosRemovidos||[]).includes(a.id)),nv=F.novosAnexos||[],tot=ex.length+nv.length;
  const vh='style="position:absolute;width:1px;height:1px;opacity:0;overflow:hidden"';
  return `<div class="fld w"><span class="lb">Nota fiscal ou comprovante (opcional)</span>
   ${tot<MAX_ANEXOS?`<div class="acts"><label class="btn sm" style="position:relative;cursor:pointer">Tirar foto<input ${vh} type="file" accept="image/*" capture="environment" data-anexo="1" aria-label="Tirar foto"></label><label class="btn sm" style="position:relative;cursor:pointer">Da galeria<input ${vh} type="file" accept="image/*" multiple data-anexo="1" aria-label="Escolher da galeria"></label></div>`:`<span class="hint">Limite de ${MAX_ANEXOS} fotos por lançamento.</span>`}
   ${F.anexando?'<span class="hint">Preparando a foto…</span>':''}
   ${tot?`<div class="acts" style="margin-top:6px">${ex.map((a,i)=>`<span class="chip">${ic('clip')}Foto ${i+1} salva<button type="button" aria-label="Remover foto salva" data-act="anexo-rm" data-id2="${a.id}" style="margin-left:4px">${ic('x')}</button></span>`).join('')}${nv.map(a=>`<span style="position:relative;display:inline-block"><img src="${a.dataUrl}" alt="Foto anexada" style="width:64px;height:64px;object-fit:cover;border-radius:10px;border:1px solid var(--line);display:block"><button type="button" aria-label="Remover foto" data-act="anexo-rm" data-id2="${a.id}" style="position:absolute;top:-6px;right:-6px;width:24px;height:24px;border-radius:50%;background:var(--modal);border:1px solid var(--line);display:grid;place-items:center">${ic('x')}</button></span>`).join('')}</div>`:''}</div>`}
function verAnexo(aid,n,tot){openDialog(mHead(tot>1?`Foto ${n} de ${tot}`:'Nota fiscal')+`<div id="ax" style="padding:13px 19px 19px;min-height:120px"><p class="hint">Abrindo a foto…</p></div>`);
  store.getAnexo(aid).then(d=>{const b=$('#ax');if(!b)return;b.innerHTML=d?.dataUrl?`<img src="${d.dataUrl}" alt="Nota fiscal anexada" style="width:100%;border-radius:12px;display:block"><p class="hint" style="margin-top:8px">No celular, toque e segure a foto para salvar.</p>`:'<p class="err">Não encontrei essa foto. Confira a internet e tente de novo.</p>'}).catch(e=>{console.warn(e);const b=$('#ax');if(b)b.innerHTML='<p class="err">Não consegui abrir a foto. Confira a internet e tente de novo.</p>'})}
function openTx(tipo,tx){
  F=tx?{...tx,id:tx.id,valor:moneyInput(tx.valorCents),jaPago:tx.modo==='avista'&&tx.pagos?.[firstDate(tx).slice(0,7)]===true,err:'',valorVariavelAntes:tx.valorVariavel===true}:{tipo:tipo||'despesa',descricao:'',modo:'avista',valor:'',valorBase:'total',parcelas:2,parcelaInicial:1,data:TODAY,fim:'',categoria:catDefault(tipo==='receita'),meio:'pix',cartaoId:'',jaPago:true,obs:'',err:'',valorVariavel:false,valorMes:''};
  if(!tx&&F.tipo==='despesa'&&S.page==='faturas'&&S.fatCard&&S.cards.some(c=>c.id===S.fatCard))F.cartaoId=S.fatCard;
  if(F.cartaoId)F.meio='cartao';
  openDialog(`<div id="txf"></div>`);drawTxForm()}
function txPreview(){const vr=F.modo==='recorrente'&&F.valorVariavel;const c=parseMoney(F.valor)||0;if(!c&&!vr)return 'Digite o valor para ver como fica.';
  const tmp={...F,valorCents:c,parcelas:+F.parcelas||1,parcelaInicial:+F.parcelaInicial||1,cartaoId:F.meio==='cartao'?F.cartaoId:'',pagos:{}};const v=F.tipo==='receita'?'entra':'sai';
  if(tmp.parcelaInicial>tmp.parcelas)return 'A parcela inicial não pode ser maior que o total.';
  if(F.tipo==='despesa'&&F.meio==='cartao'&&!F.cartaoId)return 'Escolha o cartão para ver em qual fatura entra.';
  const nc=tmp.cartaoId==='__novo';if(nc&&!(+F.ncFecha>=1&&+F.ncFecha<=31&&+F.ncVenc>=1&&+F.ncVenc<=31))return 'Preencha fechamento e vencimento para ver em qual fatura entra.';
  if(nc)S.cards.push({id:'__novo',nome:F.ncNome||'novo',fecha:+F.ncFecha,venc:+F.ncVenc});
  try{return txPreview2(tmp,c,v,vr)}finally{if(nc)S.cards.pop()}}
function txPreview2(tmp,c,v,vr){
  const start=/^\d{4}-\d{2}-\d{2}$/.test(F.data)?firstDate(tmp):null;if(!start)return 'Escolha a data.';
  const card=tmp.cartaoId&&S.cards.find(x=>x.id===tmp.cartaoId),faturaTxt=card?` na fatura ${esc(card.nome)} de ${mShort(start.slice(0,7))} (vence ${dBr(start)})`:'';
  if(F.modo==='avista')return `${brl(c)} ${v} em ${dBr(start)}${faturaTxt}.`;
  if(vr)return `Valor muda todo mês. ${F.tipo==='receita'?'Entra':'Sai'} todo dia ${start.slice(8,10)} a partir de ${mShort(start.slice(0,7))}${F.fim?`, até ${mShort(F.fim)}`:''}${faturaTxt}. ${c?`Enquanto você não informar o valor do mês, a previsão usa ${brl(c)}.`:'Sem estimativa, a previsão conta zero até você informar o valor do mês.'}`;
  if(F.modo==='recorrente')return `${brl(c)} ${v} todo mês a partir de ${mShort(start.slice(0,7))}${F.fim?`, até ${mShort(F.fim)}`:', sem data para acabar'}${faturaTxt}.`;
  const os=occsOf(tmp,'9999-12'),tot=os.reduce((a,o)=>a+o.cents,0),ult=os[os.length-1];
  return `${os.length}x de ${brl(os[0].cents)}${faturaTxt}, da parcela ${tmp.parcelaInicial} à ${tmp.parcelas}, última em ${mShort(ult.key)}. ${tmp.parcelaInicial>1?'Falta':'Total'}: <b>${brl(tot)}</b>.`}
function drawTxForm(){const box=$('#txf');if(!box)return;const isD=F.tipo==='despesa',lockedDebt=!!F.debtId;
  if(lockedDebt){box.innerHTML=mHead('Pagamento de dívida')+`<div class="fm"><p class="fld w">${esc(F.descricao)}: ${brl(F.valorCents)} em ${dBr(F.data)}. Para corrigir, exclua e registre de novo em Dívidas. Excluir devolve o valor ao saldo da dívida.</p></div><div class="mf"><button class="btn danger" data-act="tx-del">${F.confirmDel?'Confirmar exclusão':'Excluir pagamento'}</button></div>`;return}
  box.innerHTML=mHead(F.id?'Editar lançamento':'Novo lançamento')+`<form id="txform" class="fm" novalidate>
    <div class="fld w">${seg('tipo',[['despesa','Despesa'],['receita','Receita']],F.tipo,true)}</div>
    <div class="fld w"><label for="f_desc">Descrição</label><input class="inp" id="f_desc" data-f="descricao" value="${esc(F.descricao)}" placeholder="${isD?'Ex.: mercado, iPhone, internet':'Ex.: salário, pró-labore'}" autocomplete="off"></div>
    <div class="fld w"><span class="lb">Forma</span>${seg('modo',[['avista','À vista'],['parcelado','Parcelado'],['recorrente','Recorrente']],F.modo)}</div>
    ${F.modo==='parcelado'?`<div class="fld"><label for="f_n">Total de parcelas</label><input class="inp" id="f_n" type="number" min="2" max="240" data-f="parcelas" value="${esc(F.parcelas)}"></div>
      <div class="fld"><label for="f_k">Começa na parcela</label><input class="inp" id="f_k" type="number" min="1" data-f="parcelaInicial" value="${esc(F.parcelaInicial)}"><span class="hint">Já em andamento? Ex.: 14 em 14/18.</span></div>`:''}
    ${F.modo==='recorrente'?`<div class="fld w"><label class="tog"><input type="checkbox" data-f="valorVariavel" ${F.valorVariavel?'checked':''}>O valor muda todo mês</label></div>`:''}
    ${F.modo==='recorrente'&&F.valorVariavel&&!F.id?`<div class="fld w"><label for="f_vm">Valor do primeiro mês (se já souber)</label><input class="inp" id="f_vm" inputmode="decimal" data-f="valorMes" value="${esc(F.valorMes||'')}" placeholder="0,00" autocomplete="off"></div>`:''}
    <div class="fld"><label for="f_val">${F.modo==='recorrente'?(F.valorVariavel?'Estimativa por mês (opcional)':'Valor por mês'):F.modo==='parcelado'?(F.valorBase==='parcela'?'Valor de cada parcela':'Valor total'):'Valor'}</label><input class="inp" id="f_val" inputmode="decimal" data-f="valor" value="${esc(F.valor)}" placeholder="0,00" autocomplete="off">${F.modo==='recorrente'&&F.valorVariavel?'<span class="hint">Use o menor valor que costuma acontecer, para a previsão não enganar.</span>':''}</div>
    ${F.modo==='parcelado'?`<div class="fld"><span class="lb">O valor digitado é</span>${seg('valorBase',[['total','O total'],['parcela','A parcela']],F.valorBase)}</div>`:`<div class="fld"><label for="f_cat0">Categoria</label><select class="sel" id="f_cat0" data-f="categoria">${catOptions(F.tipo,F.categoria)}</select></div>`}
    <div class="fld"><label for="f_dt">${F.meio==='cartao'&&isD?(F.modo==='parcelado'&&+F.parcelaInicial>1?`Data dentro da fatura da parcela ${esc(F.parcelaInicial)}`:'Data da compra'):F.modo==='parcelado'?(+F.parcelaInicial>1?`Vencimento da parcela ${esc(F.parcelaInicial)}`:'Vencimento da 1ª parcela'):F.modo==='recorrente'?'Primeiro vencimento':isD?'Data':'Data do recebimento'}</label><input class="inp" id="f_dt" type="date" data-f="data" value="${esc(F.data)}"></div>
    ${F.modo==='parcelado'?`<div class="fld"><label for="f_cat">Categoria</label><select class="sel" id="f_cat" data-f="categoria">${catOptions(F.tipo,F.categoria)}</select></div>`:F.modo==='recorrente'?`<div class="fld"><label for="f_fim">Termina em (opcional)</label><input class="inp" id="f_fim" type="month" data-f="fim" value="${esc(F.fim||'')}"></div>`:'<div class="fld" aria-hidden="true"></div>'}
    ${F.categoria==='__nova'?`<div class="fld"><label for="f_nc">Nome da categoria</label><input class="inp" id="f_nc" data-f="novaCat" value="${esc(F.novaCat||'')}"></div>${isD?`<div class="fld"><label for="f_ng">Grupo</label><select class="sel" id="f_ng" data-f="novoGrupo">${Object.keys(GRUPOS).map(g=>`<option value="${g}" ${F.novoGrupo===g?'selected':''}>${GRUPOS[g].nome}</option>`).join('')}</select></div>`:'<div></div>'}`:''}
    ${isD?`<div class="fld"><label for="f_meio">Pagamento</label><select class="sel" id="f_meio" data-f="pagamento">${Object.entries(MEIOS).map(([v,n])=>`<option value="${v}" ${F.meio===v?'selected':''}>${n}</option>`).join('')}</select></div>`:''}
    ${isD&&F.meio==='cartao'?`<div class="fld"><label for="f_card">Qual cartão</label><select class="sel" id="f_card" data-f="cartaoId">${F.cartaoId?'':'<option value="" selected>Escolha…</option>'}${S.cards.map(c=>`<option value="${c.id}" ${F.cartaoId===c.id?'selected':''}>${esc(c.nome)}${c.titular?' ('+esc(c.titular)+')':''}</option>`).join('')}<option value="__novo" ${F.cartaoId==='__novo'?'selected':''}>+ Cadastrar novo cartão</option></select></div>`:''}
    ${isD&&F.meio==='cartao'&&F.cartaoId==='__novo'?`<div class="fld"><label for="n_nome">Nome do cartão</label><input class="inp" id="n_nome" data-f="ncNome" value="${esc(F.ncNome||'')}" placeholder="Ex.: Nubank" autocomplete="off"></div><div class="fld"><label for="n_tit">Titular</label><input class="inp" id="n_tit" data-f="ncTitular" value="${esc(F.ncTitular||'')}" autocomplete="off"></div><div class="fld"><label for="n_fec">Dia do fechamento</label><input class="inp" id="n_fec" type="number" min="1" max="31" data-f="ncFecha" value="${esc(F.ncFecha||'')}"></div><div class="fld"><label for="n_ven">Dia do vencimento</label><input class="inp" id="n_ven" type="number" min="1" max="31" data-f="ncVenc" value="${esc(F.ncVenc||'')}"></div><div class="fld w"><label for="n_lim">Limite (opcional)</label><input class="inp" id="n_lim" inputmode="decimal" data-f="ncLimite" value="${esc(F.ncLimite||'')}" placeholder="0,00" autocomplete="off"></div>`:''}
    ${F.meio!=='cartao'||!isD?`<div class="fld" style="justify-content:flex-end">${F.modo==='avista'||!F.id?`<label class="tog"><input type="checkbox" data-f="jaPago" ${F.jaPago?'checked':''}>${isD?'Já paguei':'Já recebi'}${F.modo!=='avista'?' a primeira':''}</label>`:''}</div>`:''}
    ${(()=>{const ot=F.id&&S.tx.find(x=>x.id===F.id);return (ot?.excl?.length&&ot.modo!=='avista'?`<div class="fld w"><span class="hint">Meses apagados: ${ot.excl.map(k=>`<b>${mShort(k)}</b> <button type="button" class="lnk" style="display:inline;margin:0 8px 0 2px" data-act="excl-undo" data-id="${ot.id}" data-k="${k}">desfazer</button>`).join('')}</span></div>`:'')+(ot?.ate&&ot.modo==='parcelado'?`<div class="fld w"><span class="hint">Parcelas excluídas depois de <b>${mShort(ot.ate)}</b> <button type="button" class="lnk" style="display:inline;margin:0 0 0 6px" data-act="ate-undo" data-id="${ot.id}">desfazer</button></span></div>`:'')+(ot?.pulos?.length&&!ot.cartaoId?`<div class="fld w"><span class="hint">Meses pulados: ${ot.pulos.map(k=>`<b>${mShort(k)}</b> <button type="button" class="lnk" style="display:inline;margin:0 8px 0 2px" data-act="pulo-undo" data-id="${ot.id}" data-k="${k}">desfazer</button>`).join('')}</span></div>`:'')})()}
    ${isD?fornCampo():''}
    ${anexosForm()}
    <div class="prev" id="txprev">${txPreview()}</div>
    ${F.err?`<div class="err">${esc(F.err)}</div>`:''}</form>
   <div class="mf">${F.id?`<button class="btn danger sp" data-act="tx-del">${F.confirmDel?(F.modo==='avista'?'Confirmar exclusão':'Apaga todas as parcelas e meses. Confirmar'):'Excluir'}</button>`:''}<button class="btn" data-act="close">Cancelar</button>${F.id?'':'<button class="btn" data-act="tx-save-new">Salvar e <span class="lgt">cadastrar </span>novo</button>'}<button class="btn pri" data-act="tx-save">Salvar</button></div>`;}
async function saveTx(again){const vrS=F.modo==='recorrente'&&F.valorVariavel===true;const c=parseMoney(F.valor)||(vrS?0:null);let err='';
  if(!F.descricao.trim())err='Dê um nome ao lançamento.';else if(!vrS&&(!c||c<=0))err='Digite um valor maior que zero.';else if(!/^\d{4}-\d{2}-\d{2}$/.test(F.data))err='Escolha uma data válida.';
  else if(F.modo==='parcelado'&&(+F.parcelas<2||+F.parcelaInicial<1||+F.parcelaInicial>+F.parcelas))err='Confira o número de parcelas.';
  else if(F.categoria==='__nova'&&!(F.novaCat||'').trim())err='Dê um nome à categoria nova.';
  else if(F.tipo==='despesa'&&F.meio==='cartao'&&!F.cartaoId)err='Escolha o cartão.';
  else if(F.tipo==='despesa'&&F.meio==='cartao'&&F.cartaoId==='__novo'&&(!(F.ncNome||'').trim()||!(+F.ncFecha>=1&&+F.ncFecha<=31)||!(+F.ncVenc>=1&&+F.ncVenc<=31)))err='Preencha nome, fechamento e vencimento do cartão (dias de 1 a 31).';
  if(err){F.err=err;drawTxForm();return}
  if(F.tipo==='despesa'&&F.meio==='cartao'&&F.cartaoId==='__novo'){const cid=uid(),cd={nome:F.ncNome.trim(),titular:(F.ncTitular||'').trim(),limiteCents:parseMoney(F.ncLimite)||0,fecha:+F.ncFecha,venc:+F.ncVenc};S.cards=[...S.cards,{id:cid,...cd}];dirty();F.cartaoId=cid;await write(()=>store.put('cards',cid,cd))}
  let cat=F.categoria,grupo=null;
  if(cat==='__nova'){const nome=F.novaCat.trim(),igual=x=>x.toLowerCase()===nome.toLowerCase(),rec=F.tipo==='receita',custom=(S.cfg.cats||[]).filter(c=>rec?c.grupo==='receita':c.grupo!=='receita'),jaCustom=custom.find(c=>igual(c.nome));
    let padrao=null,gp=null;if(rec)padrao=CAT_R.find(igual);else for(const g in CAT_D){const x=CAT_D[g].find(igual);if(x){padrao=x;gp=g}}
    if(padrao){cat=padrao;grupo=rec?null:gp}else if(jaCustom){cat=jaCustom.nome;grupo=rec?null:jaCustom.grupo}
    else{cat=nome;grupo=rec?'receita':(F.novoGrupo||'nao');const cats=[...(S.cfg.cats||[]),{nome:cat,grupo}];await write(()=>store.cfg(clean({...S.cfg,cats})))}}
  else if(F.tipo==='despesa'){const ex=(S.cfg.cats||[]).find(x=>x.nome===cat);grupo=ex?ex.grupo:null;if(!grupo)for(const g in CAT_D)if(CAT_D[g].includes(cat))grupo=g}
  const useCard=F.tipo==='despesa'&&F.meio==='cartao'&&F.cartaoId;
  const doc={tipo:F.tipo,descricao:F.descricao.trim(),modo:F.modo,valorCents:c,valorBase:F.modo==='parcelado'?F.valorBase:'total',data:F.data,categoria:cat,grupo,meio:F.tipo==='despesa'?F.meio:'pix',cartaoId:useCard?F.cartaoId:'',pagos:{...(F.pagos||{})},pagosEm:{...(F.pagosEm||{})},criadoEm:F.criadoEm||Date.now()};
  if(F.modo==='parcelado'){doc.parcelas=+F.parcelas;doc.parcelaInicial=+F.parcelaInicial}
  if(F.modo==='recorrente'&&F.fim)doc.fim=F.fim;
  if(F.tipo==='despesa'&&F.fornecedorId)doc.fornecedorId=F.fornecedorId;
  if(F.id){const old=S.tx.find(t=>t.id===F.id);if(old?.parciais)doc.parciais=old.parciais;if(old?.pulos?.length&&F.modo!=='avista')doc.pulos=old.pulos;if(old?.ate&&F.modo==='parcelado')doc.ate=old.ate;if(old?.excl?.length&&F.modo!=='avista')doc.excl=old.excl}
  const fk=firstDate(doc).slice(0,7);
  if(vrS){doc.valorVariavel=true;doc.valores={...(F.valores||{})};
    if(F.id&&!F.valorVariavelAntes){const old=S.tx.find(t=>t.id===F.id);if(old)for(const k in (old.pagos||{}))if(old.pagos[k]===true&&doc.valores[k]==null)doc.valores[k]=old.valorCents}
    const vm=parseMoney(F.valorMes);if(!F.id&&vm!=null)doc.valores[fk]=vm}
  else if(F.valores)doc.valores=F.valores;
  if(!useCard&&(F.modo==='avista'||!F.id)){if(F.jaPago){if(!(F.pagos||{})[fk])doc.pagosEm[fk]=Date.now();doc.pagos[fk]=true}else delete doc.pagos[fk]}
  const id=F.id||uid(),go2=fk,novos=F.novosAnexos||[],remov=F.anexosRemovidos||[];
  doc.anexos=[...(F.anexos||[]).filter(a=>!remov.includes(a.id)),...novos.map(a=>({id:a.id,w:a.w,h:a.h,criadoEm:Date.now()}))];
  closeDialog();if(novos.length)toast('Salvando a foto…');
  let fotosOk=true;for(const a of novos){try{const w=Promise.resolve(store.putAnexo(a.id,{dataUrl:a.dataUrl,txId:id,criadoEm:Date.now()}));if(navigator.onLine)await w;else w.catch(e=>console.warn(e))}catch(e){console.warn(e);fotosOk=false;doc.anexos=doc.anexos.filter(x=>x.id!==a.id)}}
  await write(()=>store.put('tx',id,clean(doc)),fotosOk?'Lançamento salvo':'Lançamento salvo, mas a foto não foi. Tente anexar de novo.');
  for(const r of remov)write(()=>store.delAnexo(r));
  if(S.page==='lancamentos'&&go2!==S.month&&!F?.id){S.month=go2;dirty();render(false)}
  if(again)openTxNext(doc)}
function openTxNext(d){openTx(d.tipo);Object.assign(F,{data:d.data,categoria:d.categoria,meio:d.meio||'pix',cartaoId:d.cartaoId||'',jaPago:F.jaPago});if(F.cartaoId)F.meio='cartao';drawTxForm();setTimeout(()=>$('#txf [data-f=descricao]')?.focus(),50)}
function valForm(t,key){const cur=t.valores?.[key];
  openDialog(mHead('Valor de '+mLong(key))+`<form class="fm" id="valform" novalidate><p class="fld w">${esc(t.descricao)}</p><div class="fld w"><label for="v_c">${t.tipo==='receita'?'Quanto vai receber':'Quanto vai pagar'}</label><input class="inp" id="v_c" inputmode="decimal" value="${cur!=null?moneyInput(cur):''}" placeholder="0,00" autocomplete="off"><span class="hint">Vale só para este mês. Os próximos continuam na estimativa de ${brl(t.valorCents||0)}.</span></div><div class="err" id="v_e" hidden></div></form>
  <div class="mf"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" data-act="val-save" data-id="${t.id}" data-k="${key}">Salvar</button></div>`);$('#v_c').focus()}
function debtForm(d){const v=d||{};
  openDialog(mHead(d?'Editar dívida':'Nova dívida')+`<form id="debtform" class="fm" novalidate>
   <div class="fld"><label for="d_cred">Credor</label><input class="inp" id="d_cred" name="credor" value="${esc(v.credor||'')}" placeholder="Ex.: banco, loja, pessoa"></div>
   <div class="fld"><label for="d_tipo">Tipo</label><select class="sel" id="d_tipo" name="tipo">${['Fatura de cartão','Rotativo','Empréstimo','Cheque especial','Financiamento','Acordo','Pessoa física','Outro'].map(t=>`<option ${v.tipo===t?'selected':''}>${t}</option>`).join('')}</select></div>
   <div class="fld"><label for="d_tit">Titular</label><input class="inp" id="d_tit" name="titular" value="${esc(v.titular||'')}" placeholder="Em nome de quem"></div>
   <div class="fld"><label for="d_saldo">Saldo atual</label><input class="inp" id="d_saldo" name="saldo" inputmode="decimal" value="${moneyInput(v.saldoCents)}" placeholder="0,00"></div>
   <div class="fld"><label for="d_jur">Juros ao mês (%)</label><input class="inp" id="d_jur" name="juros" inputmode="decimal" value="${v.jurosMes!=null?String(v.jurosMes).replace('.',','):''}" placeholder="Veja na fatura ou contrato"><span class="hint">Em branco = não sei ainda.</span></div>
   <div class="fld"><label for="d_par">Parcela ou mínimo por mês</label><input class="inp" id="d_par" name="parcela" inputmode="decimal" value="${moneyInput(v.parcelaCents)}" placeholder="0,00"></div>
   <div class="fld"><label for="d_rest">Parcelas restantes</label><input class="inp" id="d_rest" name="restantes" type="number" min="0" value="${v.parcelasRestantes??''}"></div>
   <div class="fld"><label for="d_ven">Dia do vencimento</label><input class="inp" id="d_ven" name="venc" type="number" min="1" max="31" value="${v.venc??''}"></div>
   <div class="fld"><label for="d_sit">Situação</label><select class="sel" id="d_sit" name="situacao">${[['em-dia','Em dia'],['atrasada','Atrasada'],['negociando','Negociando']].map(([a,b])=>`<option value="${a}" ${v.situacao===a?'selected':''}>${b}</option>`).join('')}</select></div>
   <div class="fld" style="justify-content:flex-end"><label class="tog"><input type="checkbox" name="negativada" ${v.negativada?'checked':''}>Negativada</label></div>
   <div class="fld w"><label for="d_obs">Observação</label><input class="inp" id="d_obs" name="obs" value="${esc(v.obs||'')}" placeholder="Desconto oferecido, acordo, quem cobra…"></div>
   <div class="err" id="d_err" hidden></div></form>
   <div class="mf">${d?`<button class="btn danger sp" data-act="debt-del" data-id="${d.id}">Excluir</button>`:''}<button class="btn" data-act="close">Cancelar</button><button class="btn pri" data-act="debt-save" data-id="${d?.id||''}">Salvar</button></div>`)}
async function saveDebt(id){const f=$('#debtform'),g=n=>f.elements[n].value.trim(),old=id&&S.debts.find(d=>d.id===id);const saldo=parseMoney(g('saldo')),par=parseMoney(g('parcela'));let jur=g('juros')?parseFloat(g('juros').replace(',','.')):null;
  const fail=m=>{const e=$('#d_err');e.textContent=m;e.hidden=false};
  if(!g('credor'))return fail('Informe o credor.');if(saldo==null)return fail('Informe o saldo atual, mesmo que aproximado.');if(jur!=null&&(isNaN(jur)||jur<0||jur>100))return fail('Juros: digite o percentual ao mês, entre 0 e 100.');
  const doc={credor:g('credor'),tipo:g('tipo'),titular:g('titular'),saldoCents:saldo,jurosMes:jur,parcelaCents:par||0,parcelasRestantes:g('restantes')===''?null:+g('restantes'),venc:g('venc')===''?null:+g('venc'),situacao:g('situacao'),negativada:f.elements.negativada.checked,obs:g('obs'),saldoInicial:old?Math.max(old.saldoInicial||0,saldo):saldo,pagamentos:old?.pagamentos||[],criadoEm:old?.criadoEm||Date.now()};
  closeDialog();await write(()=>store.put('debts',id||uid(),clean(doc)),'Dívida salva')}
function payDebtForm(d){const val=Math.min(d.parcelaCents||d.saldoCents,d.saldoCents);
  openDialog(mHead('Pagar '+esc(d.credor))+`<form class="fm" id="payform" novalidate><div class="fld"><label for="p_v">Valor pago</label><input class="inp" id="p_v" inputmode="decimal" value="${moneyInput(val)}"></div><div class="fld"><label for="p_d">Data</label><input class="inp" id="p_d" type="date" value="${TODAY}"></div>
    <div class="fld w"><label for="p_s">Saldo depois do pagamento</label><input class="inp" id="p_s" inputmode="decimal" value="${moneyInput(d.saldoCents-val)}"><span class="hint">Com juros, o banco pode mostrar outro número. Se puder, use o saldo do app dele.</span></div><div class="err" id="p_e" hidden></div></form>
    <div class="mf"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" data-act="pay-save" data-id="${d.id}">Registrar pagamento</button></div>`);
  $('#p_v').addEventListener('input',e=>{const c=parseMoney(e.target.value);if(c!=null)$('#p_s').value=moneyInput(Math.max(0,d.saldoCents-c))})}
function cardForm(c){const v=c||{};
  openDialog(mHead(c?'Editar cartão':'Novo cartão')+`<form id="cardform" class="fm" novalidate><div class="fld"><label for="c_n">Nome</label><input class="inp" id="c_n" name="nome" value="${esc(v.nome||'')}" placeholder="Ex.: Nubank, Inter"></div><div class="fld"><label for="c_t">Titular</label><input class="inp" id="c_t" name="titular" value="${esc(v.titular||'')}"></div>
    <div class="fld"><label for="c_l">Limite</label><input class="inp" id="c_l" name="limite" inputmode="decimal" value="${moneyInput(v.limiteCents)}" placeholder="0,00"></div><div class="fld"></div>
    <div class="fld"><label for="c_f">Dia do fechamento</label><input class="inp" id="c_f" name="fecha" type="number" min="1" max="31" value="${v.fecha??''}"></div><div class="fld"><label for="c_v">Dia do vencimento</label><input class="inp" id="c_v" name="venc" type="number" min="1" max="31" value="${v.venc??''}"></div><div class="err" id="c_e" hidden></div></form>
    <div class="mf">${c?`<button class="btn danger sp" data-act="card-del" data-id="${c.id}">Excluir</button>`:''}<button class="btn" data-act="close">Cancelar</button><button class="btn pri" data-act="card-save" data-id="${c?.id||''}">Salvar</button></div>`)}
function faturaAsk(cardId,key){const c=S.cards.find(x=>x.id===cardId),val=occs(key).filter(o=>o.tx?.cartaoId===cardId&&!o.paid).reduce((a,o)=>a+o.cents,0);
  openDialog(mHead('Fatura '+esc(c?.nome||''))+`<div class="fm"><p class="fld w">Marcar como paga toda a fatura de ${mShort(key)}: <b>${brl(val)}</b>?</p><p class="fld w hint">Pagou só uma parte? O restante vira rotativo: cadastre esse valor em Dívidas com os juros da fatura.</p></div><div class="mf"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" data-act="fatura-ok" data-card="${cardId}" data-k="${key}">Paguei a fatura inteira</button></div>`)}

function unpayAsk(cardId,key){const c=S.cards.find(x=>x.id===cardId),L=occs(key).filter(o=>o.tx?.cartaoId===cardId&&o.paid),val=L.reduce((a,o)=>a+o.cents,0);
  openDialog(mHead('Fatura '+esc(c?.nome||''))+`<div class="fm"><p class="fld w">Desfazer o pagamento da fatura de ${mShort(key)}: <b>${brl(val)}</b>?</p><p class="fld w hint">A fatura volta a ficar em aberto e o valor volta para o Saldo atual. As compras não são apagadas.</p></div><div class="mf"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" data-act="unpay-ok" data-card="${cardId}" data-k="${key}">Desfazer pagamento</button></div>`)}
async function unpayFatura(cardId,key){const list=occs(key).filter(o=>o.tx?.cartaoId===cardId&&o.paid);for(const o of list){await write(()=>store.patch('tx',o.tx.id,{pagos:{[key]:false}}))}toast('Pagamento da fatura desfeito')}
/* ---------- faturas detalhadas ---------- */
function fatPeriodo(c,k){const closeK=c.venc>c.fecha?k:addM(k,-1),fim=clampDay(closeK,c.fecha),ini=clampDay(addM(closeK,-1),c.fecha);return{ini,fim:addDays(fim,-1),fecha:fim}}
function fatDados(c,k){const L=occs(k).filter(o=>o.tx?.cartaoId===c.id),tot=L.reduce((a,o)=>a+o.cents,0),pend=L.filter(o=>!o.paid).reduce((a,o)=>a+o.cents,0);return{L,tot,pend,pago:tot-pend,venc:L[0]?.date||clampDay(k,c.venc)}}
function pageFaturas(){const k=S.month;
  if(!S.cards.length)return `<div class="head land"><div><h1>Faturas</h1><p>Detalhe de cada fatura: compras, parcelas e assinaturas.</p></div></div><section class="card glass land">${emptyBox('Nenhum cartão cadastrado','Cadastre seus cartões para ver as faturas.',`<button class="btn sm pri" data-act="new-card">Cadastrar cartão</button>`)}</section>`;
  if(!S.fatCard||!S.cards.some(c=>c.id===S.fatCard))S.fatCard=(S.cards.find(c=>fatDados(c,k).pend>0)||S.cards[0]).id;
  const c=S.cards.find(x=>x.id===S.fatCard),D=fatDados(c,k),P=fatPeriodo(c,k);
  const st=!D.tot?'<span class="chip sm">Sem compras</span>':!D.pend?'<span class="chip sm good">Paga</span>':D.venc<TODAY?'<span class="chip sm bad">Atrasada</span>':P.fecha>TODAY?'<span class="chip sm">Aberta · ainda recebe compras</span>':'<span class="chip sm warn">Fechada · a pagar</span>';
  const tabs=S.cards.map(x=>{const d=fatDados(x,k);return `<button class="fattab ${x.id===c.id?'on':''}" data-act="fat-card" data-id="${x.id}"><b>${esc(x.nome)}</b><span>${brl(d.tot)}</span></button>`}).join('');
  const tipos=[['avista','À vista'],['parcelado','Parcelas'],['recorrente','Assinaturas / fixas']].map(([m,n])=>{const v=D.L.filter(o=>o.tx.modo===m).reduce((a,o)=>a+o.cents,0);return v?`<span>${n}<br><b>${brl(v)}</b></span>`:''}).join('');
  const cats={};for(const o of D.L)cats[o.tx.categoria||'Outros']=(cats[o.tx.categoria||'Outros']||0)+o.cents;const cl=Object.entries(cats).sort((a,b)=>b[1]-a[1]);
  const rows=[...D.L].sort((a,b)=>(a.tx.data||'').localeCompare(b.tx.data||'')||b.cents-a.cents).map(o=>{const t=o.tx,qd=t.modo==='recorrente'?`Mensal · dia ${t.data.slice(8,10)}`:`${dBr(t.data)}/${t.data.slice(2,4)}`;
    return `<button class="frow" data-act="edit-tx" data-id="${t.id}"><span class="fd">${qd}</span><span class="fn"><b>${esc(t.descricao)}</b><small>${esc(t.categoria||'')}${o.n?` · parcela ${o.n}/${o.N}`:''}${t.modo==='parcelado'&&o.n<o.N?` · faltam ${o.N-o.n}`:''}</small></span><b class="fv">${brl(o.cents)}</b></button>`}).join('');
  const prox=[1,2,3,4,5,6].map(i=>{const m=addM(k,i),L=occs(m).filter(o=>o.tx?.cartaoId===c.id);return[m,L.reduce((a,o)=>a+o.cents,0),L.filter(o=>o.tx.modo==='parcelado').reduce((a,o)=>a+o.cents,0)]});
  return `<div class="head land"><div><h1>Faturas</h1><p>Fatura de ${mLong(k)} de cada cartão. Use as setas do mês no topo para ver outras faturas.</p></div><div class="acts"><button class="btn" data-go="cartoes">Cartões</button><button class="btn pri" data-act="new-desp">${ic('plus')}Compra no ${esc(c.nome)}</button></div></div>
  <div class="fattabs">${tabs}</div>
  <section class="card glass land"><div class="cardhead"><div><h2>${esc(c.nome)}</h2><small>${esc(c.titular||'')}${c.titular?' · ':''}fecha dia ${c.fecha}, vence dia ${c.venc}</small></div>${st}</div>
   <div class="fattop"><div><small class="sub">Total da fatura</small><div class="big" style="font-size:30px">${brl(D.tot)}</div><small class="sub">${D.tot?(D.pend?`${brl(D.pend)} em aberto${D.pago?` · ${brl(D.pago)} pago`:''}`:'Paga'):'Nenhuma compra nesta fatura'}</small></div>
   <div class="fatmeta"><span>Compras de<br><b>${dBr(P.ini)} a ${dBr(P.fim)}</b></span><span>Fechamento<br><b>${dBr(P.fecha)}</b></span><span>Vencimento<br><b>${dBr(D.venc)}</b></span></div></div>
   ${tipos?`<div class="legend fatsplit">${tipos}</div>`:''}
   ${D.pend?`<button class="btn pri" style="width:100%;margin-top:12px" data-act="ask-fatura" data-card="${c.id}" data-k="${k}">Marcar fatura como paga · ${brl(D.pend)}</button>`:D.tot?`<button class="btn" style="width:100%;margin-top:12px" data-act="ask-unpay" data-card="${c.id}" data-k="${k}">Desfazer pagamento</button>`:''}</section>
  <div class="grid g2">
  <section class="card glass land"><div class="cardhead"><div><h2>Lançamentos</h2><small>${D.L.length} ${D.L.length===1?'item':'itens'} · toque para editar</small></div></div>${rows?`<div class="frows">${rows}</div>`:emptyBox('Sem compras nesta fatura','Lance uma despesa e escolha este cartão como forma de pagamento.')}</section>
  <div>
  <section class="card glass land"><div class="cardhead"><div><h2>Por categoria</h2></div></div>${cl.length?cl.map(([n,v])=>`<div class="bar"><span class="nm">${esc(n)}</span><span class="vl">${brl(v)}</span><span class="tr"><i style="width:${v/cl[0][1]*100}%;background:${catColor(n)}"></i></span><span class="mt"><span>${Math.round(v/D.tot*100)}% da fatura</span></span></div>`).join(''):'<p class="hint">Nada nesta fatura.</p>'}</section>
  <section class="card glass land"><div class="cardhead"><div><h2>Próximas faturas</h2><small>O que já está lançado neste cartão</small></div></div>${prox.map(([m,v,pa])=>`<div class="item"><div class="tx"><b>${mLong(m)}</b><small>${pa?`${brl(pa)} em parcelas já compradas`:'sem parcelas'}</small></div><div class="money">${brl(v)}</div></div>`).join('')}</section>
  </div></div>`}
/* ---------- casamento: parcelamento flexível ---------- */
const CAS_SUG={inicio:'2026-10',parcelas:12,dia:20,participantes:[{nome:'Tiago',mensalCents:100000},{nome:'Davi',mensalCents:155000},{nome:'Eduardo',mensalCents:255000}]};
const casCfg=()=>S.cfg.casamento&&S.cfg.casamento.participantes?.length?S.cfg.casamento:null;
function casVencs(c){const out=[];for(let i=0;i<c.parcelas;i++){const k=addM(c.inicio,i);out.push(`${k}-${pad(Math.min(c.dia,dim(k)))}`)}return out}
function casCalc(c,pays,hoje){const V=casVencs(c),venc=V.filter(d=>d<=hoje).length,fut=c.parcelas-venc;
  const rows=c.participantes.map(p=>{const L=pays.filter(x=>x.participanteId===p.id).sort((a,b)=>b.data.localeCompare(a.data)||(b.criadoEm||0)-(a.criadoEm||0)),pago=L.reduce((a,x)=>a+(x.valorCents||0),0),total=p.mensalCents*c.parcelas,esperado=p.mensalCents*venc,rest=Math.max(0,total-pago);
    return{p,L,pago,total,esperado,bal:pago-esperado,rest,exc:Math.max(0,pago-total),pct:total?Math.min(100,pago/total*100):0,sug:rest>0&&fut>0?Math.ceil(rest/fut):0,encerrado:rest>0&&fut===0}});
  const sm=f=>rows.reduce((a,r)=>a+r[f],0),total=sm('total'),pago=sm('pago');
  const tot={p:{nome:'Total geral'},pago,total,esperado:sm('esperado'),bal:sm('bal'),rest:sm('rest'),exc:sm('exc'),pct:total?Math.min(100,pago/total*100):0,sug:sm('sug'),encerrado:rows.some(r=>r.encerrado)};
  return{V,venc,fut,rows,tot}}
const casBal=b=>b===0?'<span class="chip sm">Em dia</span>':b<0?`<span class="chip sm bad">Devendo ${brl(-b)}</span>`:`<span class="chip sm good">Adiantado ${brl(b)}</span>`;
const casRest=r=>r.rest>0?brl(r.rest):`Quitado${r.exc?` <span>· excedente ${brl(r.exc)}</span>`:''}`;
const casSug=(r,fut)=>r.encerrado?`<span style="color:var(--bad);font-size:13px;display:block;white-space:normal">Prazo encerrado – saldo pendente ${brl(r.rest)}</span>`:r.rest<=0?'—':`${brl(r.sug)}<span style="display:block">por mês · ${fut} ${fut===1?'mês':'meses'}</span>`;
function casCard(r,fut,tot){return `<article class="ccard land${tot?' castot':''}"><div class="cardhead" style="margin:0"><div><h2>${esc(r.p.nome)}</h2><small>${tot?'Soma dos participantes':`${brl(r.p.mensalCents)}/mês · total ${brl(r.total)}`}</small></div>${tot?'':`<button class="btn sm" data-act="cas-pay" data-p="${r.p.id}">${ic('plus')}Pagamento</button>`}</div>
  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">${casBal(r.bal)}<small class="sub">${Math.floor(r.pct)}% quitado</small></div>
  <div class="prog"><i style="width:${r.pct}%"></i></div>
  <div class="grid g2" style="gap:8px"><div class="ms"><small>Pago</small><b>${brl(r.pago)}</b></div><div class="ms"><small>Esperado até hoje</small><b>${brl(r.esperado)}</b></div><div class="ms"><small>Saldo restante</small><b>${casRest(r)}</b></div><div class="ms"><small>Parcela sugerida</small><b>${casSug(r,fut)}</b></div></div></article>`}
function pageCasFin(){const c=casCfg();
  if(!c)return `<div class="head land"><div><h1>Casamento</h1><p>Parcelamento flexível dividido entre participantes. Cada um paga quanto e quando puder; o que importa é quitar o total até o prazo.</p></div></div>${casTabs()}<section class="card glass land">${emptyBox('Parcelamento ainda não configurado','Defina o mês inicial, a quantidade de parcelas, o dia de vencimento e quanto cada participante deve por mês.',`<button class="btn sm pri" data-act="cas-cfg">Configurar parcelamento</button>`)}</section>`;
  const R=casCalc(c,S.cas||[],TODAY),fim=addM(c.inicio,c.parcelas-1);
  const meses=R.V.map((d,i)=>{const k=d.slice(0,7),ate=`${k}-${pad(dim(k))}`,fut=d>TODAY;
    return `<tr class="${fut?'fut':''}"><th>${mShort(k)}<small>${fut?'previsto':'vencido'}</small></th>${R.rows.map(r=>{const esp=r.p.mensalCents*(i+1),pg=fut&&k>CUR?null:r.L.filter(x=>x.data<=ate).reduce((a,x)=>a+x.valorCents,0),cls=pg==null?'':pg>=esp?'ok':fut?'':'neg';
      return `<td class="${cls}"><b>${pg==null?'—':brl(pg)}</b><small>de ${brl(esp)}</small></td>`}).join('')}</tr>`}).join('');
  return `<div class="head land"><div><h1>Casamento</h1><p>${mShort(c.inicio)} a ${mShort(fim)} · vence dia ${c.dia} · ${R.venc} de ${c.parcelas} parcelas vencidas</p></div><div class="acts"><button class="btn" data-act="cas-cfg">Configurar</button><button class="btn pri" data-act="cas-pay">${ic('plus')}Registrar pagamento</button></div></div>${casTabs()}
  <div class="grid g3">${R.rows.map(r=>casCard(r,R.fut)).join('')}</div>
  ${casCard(R.tot,R.fut,true)}
  <section class="card glass land"><div class="cardhead"><div><h2>Mês a mês</h2><small>Pago acumulado até o fim de cada mês × esperado acumulado</small></div></div><div class="castab"><table><thead><tr><th>Mês</th>${R.rows.map(r=>`<th>${esc(r.p.nome)}</th>`).join('')}</tr></thead><tbody>${meses}</tbody></table></div></section>
  <section class="card glass land"><div class="cardhead"><div><h2>Extrato por participante</h2><small>Toque num pagamento para editar ou excluir</small></div></div>
  ${R.rows.map(r=>`<details class="casx" ${r.L.length?'open':''}><summary><b>${esc(r.p.nome)}</b><span>${r.L.length} ${r.L.length===1?'pagamento':'pagamentos'} · ${brl(r.pago)}</span></summary>${r.L.length?r.L.map(x=>`<button class="casp" data-act="cas-pay-edit" data-id="${x.id}"><span>${dBr(x.data)}/${x.data.slice(2,4)}</span><span>${esc(x.obs||'')}</span><b>${brl(x.valorCents)}</b></button>`).join(''):`<p class="hint" style="padding:6px 2px">Nenhum pagamento registrado.</p>`}</details>`).join('')}</section>`}
function casPayForm(pay,pre){const c=casCfg();if(!c){casCfgForm();return}const v=pay||{participanteId:pre||c.participantes[0].id,data:TODAY};
  openDialog(mHead(pay?'Editar pagamento':'Registrar pagamento')+`<form id="casform" class="fm" novalidate><div class="fld w"><label for="cp_p">Participante</label><select class="inp" id="cp_p">${c.participantes.map(p=>`<option value="${p.id}" ${p.id===v.participanteId?'selected':''}>${esc(p.nome)}</option>`).join('')}</select></div>
    <div class="fld"><label for="cp_d">Data</label><input class="inp" id="cp_d" type="date" value="${v.data}"></div><div class="fld"><label for="cp_v">Valor</label><input class="inp" id="cp_v" inputmode="decimal" value="${moneyInput(v.valorCents)}" placeholder="0,00"></div>
    <div class="fld w"><label for="cp_o">Observação (opcional)</label><input class="inp" id="cp_o" value="${esc(v.obs||'')}" placeholder="Ex.: Pix, adiantou dezembro"></div><div class="err" id="cp_e" hidden></div></form>
    <div class="mf">${pay?`<button class="btn danger sp" data-act="cas-pay-del" data-id="${pay.id}">Excluir</button>`:''}<button class="btn" data-act="close">Cancelar</button><button class="btn pri" data-act="cas-pay-save" data-id="${pay?.id||''}">Salvar</button></div>`)}
function casPRow(p){return `<div class="casrow" data-pid="${p.id||''}"><input class="inp" name="nome" value="${esc(p.nome||'')}" placeholder="Nome" aria-label="Nome do participante"><input class="inp" name="mensal" inputmode="decimal" value="${moneyInput(p.mensalCents)}" placeholder="Valor por mês" aria-label="Valor mensal"><button type="button" class="iconbtn" data-act="casp-rm" aria-label="Remover participante">${ic('x')}</button></div>`}
function casCfgForm(){const c=casCfg()||CAS_SUG;
  openDialog(mHead('Configurar parcelamento')+`<form id="cascfg" class="fm" novalidate><div class="fld"><label for="cc_i">Primeiro vencimento (mês)</label><input class="inp" id="cc_i" type="month" value="${c.inicio}"></div><div class="fld"><label for="cc_n">Quantidade de parcelas</label><input class="inp" id="cc_n" type="number" min="1" max="120" value="${c.parcelas}"></div>
    <div class="fld"><label for="cc_d">Dia do vencimento</label><input class="inp" id="cc_d" type="number" min="1" max="31" value="${c.dia}"></div><div class="fld"></div>
    <div class="fld w"><label>Participantes e valor de referência por mês</label><div id="cc_ps">${c.participantes.map(casPRow).join('')}</div><button type="button" class="btn sm" data-act="casp-add" style="margin-top:6px">${ic('plus')}Participante</button><span class="hint" id="cc_t"></span></div><div class="err" id="cc_e" hidden></div></form>
    <div class="mf"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" data-act="cas-cfg-save">Salvar</button></div>`);casTotHint()}
function casTotHint(){const n=+($('#cc_n')?.value)||0,t=[...document.querySelectorAll('#cc_ps .casrow')].reduce((a,r)=>a+(parseMoney(r.querySelector('[name=mensal]').value)||0),0),h=$('#cc_t');if(h)h.textContent=`Total geral: ${brl(t*n)} (${brl(t)}/mês × ${n})`}
function casCfgSave(){const er=$('#cc_e'),fail=m=>{er.textContent=m;er.hidden=false};
  const inicio=$('#cc_i').value,parcelas=+$('#cc_n').value,dia=+$('#cc_d').value;
  if(!/^\d{4}-\d{2}$/.test(inicio))return fail('Escolha o mês do primeiro vencimento.');
  if(!(parcelas>=1&&parcelas<=120))return fail('Quantidade de parcelas entre 1 e 120.');
  if(!(dia>=1&&dia<=31))return fail('Dia do vencimento entre 1 e 31.');
  const ps=[];for(const r of document.querySelectorAll('#cc_ps .casrow')){const nome=r.querySelector('[name=nome]').value.trim(),m=parseMoney(r.querySelector('[name=mensal]').value);if(!nome&&!m)continue;if(!nome||!(m>0))return fail('Cada participante precisa de nome e valor mensal.');ps.push({id:r.dataset.pid||uid(),nome,mensalCents:m})}
  if(!ps.length)return fail('Cadastre pelo menos um participante.');
  const fora=(S.cas||[]).filter(x=>!ps.some(p=>p.id===x.participanteId));if(fora.length){const nm=(casCfg()?.participantes||[]).filter(p=>fora.some(x=>x.participanteId===p.id)).map(p=>p.nome).join(', ');return fail(`${nm||'Um participante removido'} tem pagamentos registrados. Exclua os pagamentos antes de remover.`)}
  closeDialog();write(()=>store.cfg(clean({...S.cfg,casamento:{inicio,parcelas,dia,participantes:ps}})),'Parcelamento salvo')}

/* ---------- pagamento com valor diferente (parcial) ---------- */
function parcForm(t,key){const o=occsOf(t,addM(key,1)).filter(x=>x.key===key),full=o[0]?.full??o[0]?.cents??0,pc=t.parciais?.[key],rec=t.tipo==='receita',vb=rec?'recebeu':'pagou',lbl=t.modo==='parcelado'&&o[0]?.n?` (parcela ${o[0].n}/${o[0].N})`:'';
  openDialog(mHead(rec?'Recebeu outro valor':'Pagou outro valor')+`<form class="fm" id="pform" novalidate><p class="fld w"><b>${esc(t.descricao)}</b>${lbl} · ${mShort(key)}<br><span class="hint">Valor previsto: ${brl(full)} · se não ${vb} nada, digite 0</span></p>
    <div class="fld w"><label for="pp_v">Quanto você ${vb} de fato</label><input class="inp" id="pp_v" inputmode="decimal" value="${pc?moneyInput(pc.c):''}" enterkeyhint="done" placeholder="0,00" autocomplete="off"></div>
    <div class="fld w" role="radiogroup" aria-label="O que fazer com a diferença"><label class="opt"><input type="radio" name="pp_m" value="resto" ${!pc||!pc.quitado?'checked':''}> <span><b>A diferença continua pendente neste mês</b><small>Aparece em "Precisa de você" até ${rec?'receber':'pagar'} o restante</small></span></label>
    <label class="opt"><input type="radio" name="pp_m" value="prox"> <span><b>Passar a diferença para o mês seguinte</b><small>Cria um lançamento à vista em ${mShort(addM(key,1))} com o restante</small></span></label>
    <label class="opt"><input type="radio" name="pp_m" value="quit" ${pc?.quitado?'checked':''}> <span><b>Considerar quitado com esse valor</b><small>Desconto ou acordo: não falta nada</small></span></label></div>
    <div class="err" id="pp_e" hidden></div></form>
    <div class="mf">${pc?`<button class="btn danger sp" data-act="parc-del" data-id="${t.id}" data-k="${key}">Desfazer</button>`:''}<button class="btn" data-act="close">Cancelar</button><button class="btn pri" data-act="parc-save" data-id="${t.id}" data-k="${key}" data-full="${full}">Salvar</button></div>`);$('#pp_v').focus()}
document.addEventListener('submit',e=>{if(e.target.id!=='gate'&&!e.target.closest('#gate'))e.preventDefault()},true);
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='im_v'){e.preventDefault();document.querySelector('[data-act=inv-mov-save]')?.click()}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='ct_n'){e.preventDefault();catAdd()}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='pp_v'){e.preventDefault();document.querySelector('[data-act=parc-save]')?.click()}});
/* ---------- pular para o próximo mês ---------- */
function pularForm(t,key){const o=occsOf(t,addM(key,1)).find(x=>x.key===key);if(!o)return;const nk=addM(key,1),rec=t.tipo==='receita',v=o.full??o.cents,nd=clampDay(nk,+o.date.slice(8,10));
  const op=(val,tit,sub,chk)=>`<label class="opt"><input type="radio" name="pl_m" value="${val}" ${chk?'checked':''}> <span><b>${tit}</b><small>${sub}</small></span></label>`;
  let corpo;
  if(t.modo==='parcelado'){const ult=occsOf(t,addM(key,700)).pop();corpo=op('adiar','Adiar esta e as próximas parcelas',`A parcela ${o.n}/${o.N} passa para ${mShort(nk)} e as seguintes andam 1 mês.${ult?` O parcelamento passa a terminar em ${mShort(addM(ult.key,1))}.`:''}`,true)+op('juntar',`Juntar com a parcela de ${mShort(nk)}`,`${mShort(nk)} fica com 2 parcelas (${brl(v)} a mais). O fim não muda.`)}
  else if(t.modo==='recorrente')corpo=op('passar',`Passar o valor para ${mShort(nk)}`,`${mShort(nk)} fica com ${brl(v)} a mais. Use quando ${rec?'vai receber atrasado':'vai pagar atrasado'}.`,true)+op('pular','Pular só este mês',`Em ${mShort(key)} não ${rec?'entra':'sai'} nada e ${mShort(nk)} continua normal. Use quando ${rec?'não vai receber':'não vai ter esse gasto'} este mês.`);
  else corpo=`<p class="fld w">A data passa de <b>${dBr(o.date)}/${o.date.slice(2,4)}</b> para <b>${dBr(nd)}/${nd.slice(2,4)}</b>.</p><input type="hidden" name="pl_m" value="mover">`;
  openDialog(mHead(`Pular para ${mLong(nk)}`)+`<form class="fm" novalidate><p class="fld w"><span><b>${esc(t.descricao)}</b> · ${brl(v)}</span><br><span class="hint">${rec?'Receita':'Despesa'} de ${mLong(key)}</span></p><div class="fld w" role="radiogroup">${corpo}</div></form>
   <div class="mf"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" data-act="pular-ok" data-id="${t.id}" data-k="${key}">Pular para ${mShort(nk)}</button></div>`)}
async function pularOk(t,key){const m=(document.querySelector('[name=pl_m]:checked')||document.querySelector('[name=pl_m]'))?.value,o=occsOf(t,addM(key,1)).find(x=>x.key===key);if(!o)return closeDialog();
  const nk=addM(key,1),v=o.full??o.cents,nd=clampDay(nk,+o.date.slice(8,10)),ts=Date.now();closeDialog();
  if(m==='mover')return write(()=>store.patch('tx',t.id,{data:nd,pagos:{[key]:false}}),`Movido para ${dBr(nd)}`);
  if(m==='adiar'||m==='pular')return write(()=>store.patch('tx',t.id,{pulos:[...new Set([...(t.pulos||[]),key])].sort(),pagos:{[key]:false}}),m==='adiar'?`Parcelas adiadas a partir de ${mShort(nk)}`:`${mShort(key)} pulado`);
  await write(()=>store.patch('tx',t.id,{parciais:{[key]:{c:0,ts,quitado:true,prox:true}},pagos:{[key]:true},pagosEm:{[key]:ts}}));
  await write(()=>store.put('tx',uid(),clean({tipo:t.tipo,descricao:`Adiado de ${mShort(key)}: ${t.descricao}`,fornecedorId:t.fornecedorId,modo:'avista',valorCents:v,valorBase:'total',data:nd,categoria:t.categoria,grupo:t.grupo??null,meio:t.meio||'pix',cartaoId:'',pagos:{},pagosEm:{},criadoEm:ts})),`${brl(v)} passado para ${mShort(nk)}`)}
function delFutForm(t,k){const all=occsOf(t,addM(k,700)),antes=all.filter(o=>o.key<k),depois=all.filter(o=>o.key>=k),este=all.find(o=>o.key===k),rec=t.modo==='recorrente',pg=t.tipo==='receita'?'recebido':'pago';
  const op=(val,tit,sub,chk)=>`<label class="opt"><input type="radio" name="df_m" value="${val}" ${chk?'checked':''}> <span><b>${tit}</b><small>${sub}</small></span></label>`;
  let corpo=este?op('este',`Apagar só este (${mShort(k)})`,`${este.n?`Remove só a parcela ${este.n}/${este.N}`:`Remove só o lançamento de ${mShort(k)}`}. Os outros meses continuam iguais.`,true):'';
  if(antes.length)corpo+=op('fut','Apagar este e os próximos',`Mantém ${antes.length===1?'o mês anterior':`os ${antes.length} meses anteriores`}. ${rec?`A recorrência termina em ${mShort(addM(k,-1))}.`:`Remove ${depois.length===1?'1 parcela':`${depois.length} parcelas`} (${mShort(k)}${depois.length>1?` a ${mShort(depois[depois.length-1].key)}`:''}).`}`,!este);
  corpo+=op('tudo','Apagar todos',`Apaga o lançamento inteiro${antes.length?`, inclusive ${antes.length===1?'o mês anterior':`os ${antes.length} meses anteriores`}${antes.some(o=>o.paid)?` (há meses já ${pg}s)`:''}`:''}. Não dá para desfazer.`,!este&&!antes.length);
  openDialog(mHead('Apagar lançamento')+`<form class="fm" novalidate><p class="fld w"><span><b>${esc(t.descricao)}</b> · ${rec?'Recorrente':`Parcelado em ${t.parcelas}x`}</span></p><div class="fld w" role="radiogroup">${corpo}</div></form>
   <div class="mf"><button class="btn" data-act="close">Cancelar</button><button class="btn danger" data-act="del-fut-ok" data-id="${t.id}" data-k="${k}">Apagar</button></div>`)}
async function parcSave(t,key,full){const c=parseMoney($('#pp_v').value),m=(document.querySelector('[name=pp_m]:checked')||{}).value||'resto',er=$('#pp_e');
  if(c==null||c<0){er.textContent='Digite o valor (pode ser 0).';er.hidden=false;return}
  if(c===0&&m==='resto'){closeDialog();await write(()=>store.patch('tx',t.id,{parciais:{[key]:null},pagos:{[key]:false}}),'Nada pago: o valor todo continua pendente');return}
  if(c>0&&c>=full&&m!=='quit'){closeDialog();await write(()=>store.patch('tx',t.id,{parciais:{[key]:null},pagos:{[key]:true},pagosEm:{[key]:Date.now()}}),t.tipo==='receita'?'Marcado como recebido':'Marcado como pago');return}
  const ts=Date.now();closeDialog();
  if(m==='prox'){const nk=addM(key,1),d=clampDay(nk,+(occsOf(t,addM(key,1)).find(x=>x.key===key)?.date||t.data).slice(8,10)),dif=full-c;
    await write(()=>store.patch('tx',t.id,{parciais:{[key]:{c,ts,quitado:true,prox:true}},pagos:{[key]:true},pagosEm:{[key]:ts}}));
    await write(()=>store.put('tx',uid(),clean({tipo:t.tipo,descricao:`Restante de ${mShort(key)}: ${t.descricao}`,fornecedorId:t.fornecedorId,modo:'avista',valorCents:dif,valorBase:'total',data:d,categoria:t.categoria,grupo:t.grupo??null,meio:t.meio||'pix',cartaoId:'',pagos:{},pagosEm:{},criadoEm:ts})),`Diferença de ${brl(dif)} passada para ${mShort(nk)}`);return}
  await write(()=>store.patch('tx',t.id,{parciais:{[key]:{c,ts,quitado:m==='quit'}},...(m==='quit'?{pagos:{[key]:true},pagosEm:{[key]:ts}}:{pagos:{[key]:false}})}),m==='quit'?'Salvo com o valor ajustado':`Salvo: falta ${brl(full-c)}`)}
/* ---------- categorias ---------- */
const catOff=()=>new Set(S.cfg.catsOff||[]);
function catsD(g){const off=catOff();return [...new Set([...CAT_D[g],...(S.cfg.cats||[]).filter(c=>c.grupo===g).map(c=>c.nome)])].filter(c=>!off.has('d:'+c))}
function catsR(){const off=catOff();return [...new Set([...CAT_R,...(S.cfg.cats||[]).filter(c=>c.grupo==='receita').map(c=>c.nome)])].filter(c=>!off.has('r:'+c))}
const catsAllD=()=>Object.keys(GRUPOS).flatMap(g=>catsD(g));
const catUso=(nome,rec)=>S.tx.filter(t=>t.categoria===nome&&(t.tipo==='receita')===rec).length;
const catDefault=rec=>rec?(catsR().includes('Salário')?'Salário':catsR()[0]||'Outras receitas'):(catsAllD().includes('Alimentação')?'Alimentação':catsAllD()[0]||'Outros');
function catChip(nome,rec){const n=catUso(nome,rec),padrao=rec?CAT_R.includes(nome):Object.values(CAT_D).flat().includes(nome);
  return `<div class="catrow"><span class="catdot" style="background:${rec?'var(--good)':catColor(nome)}"></span><span class="catn">${esc(nome)}<small>${n?`${n} ${n===1?'lançamento':'lançamentos'}`:'sem uso'}${padrao?'':' · criada por você'}</small></span><button class="iconbtn" data-act="cat-rm" data-n="${esc(nome)}" data-r="${rec?1:0}" aria-label="Excluir ${esc(nome)}" title="Excluir">${ic('trash')}</button></div>`}
function pageCats(){const off=(S.cfg.catsOff||[]).length;
  return `<div class="head land"><div><h1>Categorias</h1><p>Adicione ou exclua as categorias que aparecem ao cadastrar um lançamento. Excluir não apaga lançamentos.</p></div></div>
  <section class="card glass land"><div class="cardhead"><div><h2>Nova categoria</h2></div></div>
   <form class="catadd" id="catform" novalidate><input class="inp" id="ct_n" placeholder="Nome da categoria" autocomplete="off" enterkeyhint="done">
   <select class="sel" id="ct_t"><option value="essencial">Despesa · Essencial</option><option value="nao" selected>Despesa · Não essencial</option><option value="fin">Despesa · Financeira</option><option value="receita">Receita</option></select>
   <button class="btn pri" type="button" data-act="cat-add">${ic('plus')}Adicionar</button></form><div class="err" id="ct_e" hidden></div></section>
  <div class="grid g2">
  <section class="card glass land"><div class="cardhead"><div><h2>Despesas</h2><small>${catsAllD().length} categorias</small></div></div>
   ${Object.keys(GRUPOS).map(g=>`<div class="catgrp"><b>${GRUPOS[g].nome}</b>${catsD(g).map(c=>catChip(c,false)).join('')||'<p class="hint">Nenhuma categoria.</p>'}</div>`).join('')}</section>
  <section class="card glass land"><div class="cardhead"><div><h2>Receitas</h2><small>${catsR().length} categorias</small></div></div>
   <div class="catgrp">${catsR().map(c=>catChip(c,true)).join('')||'<p class="hint">Nenhuma categoria.</p>'}</div></section></div>
  ${off?`<p class="hint" style="text-align:center;margin-top:10px">${off} ${off===1?'categoria padrão excluída':'categorias padrão excluídas'} · <button class="lnk" style="display:inline;margin:0" data-act="cat-restore">Restaurar padrões</button></p>`:''}`}
async function catAdd(){const nome=($('#ct_n').value||'').trim().replace(/\s+/g,' '),g=$('#ct_t').value,rec=g==='receita',er=$('#ct_e');
  const fail=m=>{er.textContent=m;er.hidden=false;$('#ct_n').focus()};
  if(!nome)return fail('Digite o nome da categoria.');if(nome.length>40)return fail('Use um nome com até 40 letras.');
  const igual=x=>x.toLowerCase()===nome.toLowerCase(),ativa=(rec?catsR():catsAllD()).find(igual);
  if(ativa)return fail(`"${ativa}" já existe em ${rec?'Receitas':'Despesas'}.`);
  const pref=rec?'r:':'d:',padrao=rec?CAT_R.find(igual):Object.values(CAT_D).flat().find(igual),custom=(S.cfg.cats||[]).find(c=>igual(c.nome)&&(c.grupo==='receita')===rec);
  const offL=S.cfg.catsOff||[];let cfg;
  if(padrao||custom){const nm=padrao||custom.nome;cfg={...S.cfg,catsOff:offL.filter(x=>x!==pref+nm)};if(!padrao&&!rec&&custom.grupo!==g)cfg.cats=(S.cfg.cats||[]).map(c=>c===custom?{...c,grupo:g}:c)}
  else cfg={...S.cfg,cats:[...(S.cfg.cats||[]),{nome,grupo:g}]};
  await write(()=>store.cfg(clean(cfg)),`Categoria "${padrao||custom?.nome||nome}" adicionada`)}
function catRmForm(nome,rec){const n=catUso(nome,rec),outras=(rec?catsR():catsAllD()).filter(c=>c!==nome);
  if(!outras.length){toast('Mantenha pelo menos uma categoria.');return}
  openDialog(mHead('Excluir categoria')+`<form class="fm" id="catrm" novalidate><p class="fld w"><span><b>${esc(nome)}</b> · ${rec?'Receita':'Despesa'}</span><br><span class="hint">Ela deixa de aparecer ao cadastrar lançamentos.</span></p>
   ${n?`<div class="fld w" role="radiogroup" aria-label="O que fazer com os lançamentos"><label class="opt"><input type="radio" name="cr_m" value="manter" checked> <span><b>${n===1?'Manter o lançamento como está':`Manter os ${n} lançamentos como estão`}</b><small>${n===1?'Continua':'Continuam'} com "${esc(nome)}" nos relatórios</small></span></label>
   <label class="opt"><input type="radio" name="cr_m" value="mover"> <span><b>Mover para outra categoria</b><small><select class="sel" id="cr_d" style="margin-top:6px">${rec?outras.map(c=>`<option>${esc(c)}</option>`).join(''):Object.keys(GRUPOS).map(g=>`<optgroup label="${GRUPOS[g].nome}">${catsD(g).filter(c=>c!==nome).map(c=>`<option>${esc(c)}</option>`).join('')}</optgroup>`).join('')}</select></small></span></label></div>`:'<p class="fld w hint">Nenhum lançamento usa esta categoria.</p>'}
   </form><div class="mf"><button class="btn" data-act="close">Cancelar</button><button class="btn danger" data-act="cat-rm-ok" data-n="${esc(nome)}" data-r="${rec?1:0}">Excluir categoria</button></div>`);
  $('#cr_d')?.addEventListener('change',()=>{const r=document.querySelector('[name=cr_m][value=mover]');if(r)r.checked=true})}
async function catRm(nome,rec){const mover=document.querySelector('[name=cr_m]:checked')?.value==='mover',dest=mover?$('#cr_d')?.value:null;closeDialog();
  if(mover&&dest){let g=null;if(!rec){for(const k in GRUPOS)if(catsD(k).includes(dest))g=k}
    const L=S.tx.filter(t=>t.categoria===nome&&(t.tipo==='receita')===rec);await write(()=>Promise.all(L.map(t=>store.patch('tx',t.id,rec?{categoria:dest}:{categoria:dest,grupo:g}))))}
  const pref=rec?'r:':'d:',padrao=rec?CAT_R.includes(nome):Object.values(CAT_D).flat().includes(nome);
  const cfg={...S.cfg,cats:(S.cfg.cats||[]).filter(c=>!(c.nome===nome&&(c.grupo==='receita')===rec))};
  if(padrao)cfg.catsOff=[...new Set([...(S.cfg.catsOff||[]),pref+nome])];
  await write(()=>store.cfg(clean(cfg)),mover&&dest?`Categoria excluída · lançamentos movidos para ${dest}`:'Categoria excluída')}
/* ---------- investimentos ---------- */
const INV_TIPOS=['Conta remunerada / caixinha','CDB','Tesouro Selic','Tesouro IPCA+','Tesouro Prefixado','LCI / LCA','Fundo de renda fixa','Fundo multimercado','Ações','FII','ETF','Previdência','Cripto','Internacional','Outro'];
const INV_LIQ={diaria:'Diária (resgate a qualquer hora)',venc:'No vencimento',dias:'Em alguns dias (D+N)',variavel:'Bolsa (vende a preço de mercado)'};
const INV_RISCO={'Conta remunerada / caixinha':1,'CDB':1,'Tesouro Selic':1,'LCI / LCA':1,'Fundo de renda fixa':1,'Tesouro IPCA+':2,'Tesouro Prefixado':2,'Previdência':2,'Fundo multimercado':2,'Ações':3,'FII':3,'ETF':3,'Cripto':3,'Internacional':3,'Outro':2};
function invCalc(v,ate){let saldo=0,ap=0,rs=0,rend=0;const M=[...(v.movs||[])].filter(m=>!ate||m.data<=ate).sort((a,b)=>a.data.localeCompare(b.data)||(a.ts||0)-(b.ts||0));
  for(const m of M){if(m.tipo==='aporte'){saldo+=m.valorCents;ap+=m.valorCents}else if(m.tipo==='resgate'){saldo-=m.valorCents;rs+=m.valorCents}else if(m.tipo==='saldo'){rend+=m.valorCents-saldo;saldo=m.valorCents}}
  return{saldo,ap,rs,liq:ap-rs,rend,ult:M.filter(m=>m.tipo==='saldo').pop()?.data||null,M}}
function invEssencial(){const ks=[0,1,2].map(i=>addM(S.month,-i)),v=ks.map(k=>sums(k).grp.essencial).filter(x=>x>0);return v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length):0}
function pageInv(){const L=S.inv||[],C=L.map(v=>({v,...invCalc(v)})),tot=C.reduce((a,x)=>a+x.saldo,0),rend=C.reduce((a,x)=>a+x.rend,0),res=C.filter(x=>x.v.reserva).reduce((a,x)=>a+x.saldo,0);
  const mesAp=L.flatMap(v=>(v.movs||[]).filter(m=>m.data.slice(0,7)===S.month)).reduce((a,m)=>a+(m.tipo==='aporte'?m.valorCents:m.tipo==='resgate'?-m.valorCents:0),0);
  const ess=invEssencial(),meses=ess?res/ess:0,m3=ess*3,m6=ess*6;
  const head=`<div class="head land"><div><h1>Investimentos</h1><p>Reserva de emergência e aplicações. O saldo de cada investimento é o que você aplicou, menos os resgates, mais o rendimento que você atualiza.</p></div><div class="acts"><button class="btn pri" data-act="inv-new">${ic('plus')}Investimento</button></div></div>`;
  if(!L.length)return head+`<section class="card glass land">${emptyBox('Nenhum investimento cadastrado','Comece pela reserva de emergência: cadastre onde ela está guardada (caixinha, CDB de liquidez diária ou Tesouro Selic) e o valor de hoje.',`<button class="btn sm pri" data-act="inv-new">Cadastrar investimento</button>`)}</section>`;
  const tipos={};for(const x of C)tipos[x.v.tipo]=(tipos[x.v.tipo]||0)+x.saldo;const tl=Object.entries(tipos).filter(e=>e[1]>0).sort((a,b)=>b[1]-a[1]);
  const risco=[1,2,3].map(r=>C.filter(x=>(INV_RISCO[x.v.tipo]||2)===r).reduce((a,x)=>a+x.saldo,0));
  const resCard=`<section class="card glass land"><div class="cardhead"><div><h2>Reserva de emergência</h2><small>${ess?`Custo essencial médio: ${brl(ess)}/mês (seus lançamentos essenciais)`:'Lance suas despesas essenciais para calcular a meta'}</small></div>${ess?`<span class="chip sm ${meses>=6?'good':meses>=3?'':'warn'}">${meses.toFixed(1).replace('.',',')} ${meses>=0.95&&meses<1.05?'mês':'meses'} cobertos</span>`:''}</div>
   <div class="big" style="font-size:28px">${brl(res)}</div>
   ${ess?`<div class="tr invtr"><i style="width:${Math.min(100,res/m6*100)}%"></i><b style="left:50%"></b></div><div class="invmk"><span></span><span style="text-align:center">Mínima · 3 meses<br><b>${brl(m3)}</b></span><span style="text-align:right">Ideal · 6 meses<br><b>${brl(m6)}</b></span></div>
   <p class="hint" style="margin-top:8px">${res>=m6?'Reserva ideal atingida. O que passar disso pode ir para objetivos de prazo maior.':`Faltam <b>${brl(Math.max(0,(res<m3?m3:m6)-res))}</b> para a reserva ${res<m3?'mínima':'ideal'}.`}</p>`:''}
   ${C.some(x=>x.v.reserva&&x.v.liquidez!=='diaria')?'<p class="hint" style="color:var(--bad)">Atenção: parte da reserva está em aplicação sem liquidez diária. Reserva precisa poder ser resgatada no mesmo dia.</p>':''}
   ${!C.some(x=>x.v.reserva)?'<p class="hint">Nenhum investimento marcado como reserva. Edite um investimento e marque "Faz parte da reserva de emergência".</p>':''}</section>`;
  const cards=C.sort((a,b)=>b.saldo-a.saldo).map(x=>{const v=x.v,pct=x.liq>0?x.rend/x.liq*100:0;return `<article class="card glass land invc"><div class="cardhead"><div><h2>${esc(v.nome)}</h2><small>${esc(v.tipo)}${v.instituicao?` · ${esc(v.instituicao)}`:''} · liquidez ${(INV_LIQ[v.liquidez]||'').split(' (')[0].toLowerCase()}${v.vencimento?` · vence ${dBr(v.vencimento)}/${v.vencimento.slice(2,4)}`:''}</small></div>${v.reserva?'<span class="chip sm good">Reserva</span>':''}</div>
    <div class="invnums"><span>Saldo<br><b class="big" style="font-size:22px">${brl(x.saldo)}</b></span><span>Aplicado (líquido)<br><b>${brl(x.liq)}</b></span><span>Rendimento<br><b style="color:${x.rend<0?'var(--bad)':'var(--good)'}">${x.rend<0?'−':'+'}${brl(Math.abs(x.rend))}${x.liq>0?` (${pct.toFixed(1).replace('.',',')}%)`:''}</b></span></div>
    <small class="sub">${x.ult?`Saldo atualizado em ${dBr(x.ult)}/${x.ult.slice(2,4)}`:'Saldo nunca atualizado: o rendimento aparece quando você informar o saldo do banco'}</small>
    <div class="invbtns"><button class="btn sm pri" data-act="inv-mov" data-id="${v.id}" data-t="aporte">Aporte</button><button class="btn sm" data-act="inv-mov" data-id="${v.id}" data-t="resgate">Resgate</button><button class="btn sm" data-act="inv-mov" data-id="${v.id}" data-t="saldo">Atualizar saldo</button><button class="btn sm" data-act="inv-hist" data-id="${v.id}">Histórico (${x.M.length})</button><button class="btn sm" data-act="inv-edit" data-id="${v.id}">Editar</button></div></article>`}).join('');
  return head+`<div class="grid g4">${kpi('Total investido',tot,`${L.length} ${L.length===1?'investimento':'investimentos'}`,'',true)}${kpi('Reserva de emergência',res,ess?`${meses.toFixed(1).replace('.',',')} meses de essenciais`:'meta: 6 meses de essenciais')}${kpi('Rendimento acumulado',rend,'desde o cadastro')}${kpi(`Aportes em ${mShort(S.month)}`,mesAp,mesAp<0?'resgatou mais do que aplicou':'aportes menos resgates')}</div>
  <div class="grid g2">${resCard}<section class="card glass land"><div class="cardhead"><div><h2>Onde está o dinheiro</h2><small>Por tipo e por nível de risco</small></div></div>
   ${tl.map(([n,v])=>`<div class="bar"><span class="nm">${esc(n)}</span><span class="vl">${brl(v)}</span><span class="tr"><i style="width:${v/tl[0][1]*100}%;background:${catColor(n)}"></i></span><span class="mt"><span>${Math.round(v/tot*100)}% do total</span></span></div>`).join('')||'<p class="hint">Sem saldo.</p>'}
   ${tot?`<div class="legend fatsplit"><span>Baixo risco<br><b>${Math.round(risco[0]/tot*100)}%</b></span><span>Médio<br><b>${Math.round(risco[1]/tot*100)}%</b></span><span>Alto (bolsa, cripto)<br><b>${Math.round(risco[2]/tot*100)}%</b></span></div>`:''}</section></div>
  <div class="grid g2">${cards}</div>`}
function invForm(v){const n=!v;v=v||{tipo:'Conta remunerada / caixinha',liquidez:'diaria',reserva:!(S.inv||[]).some(x=>x.reserva)};
  openDialog(mHead(n?'Novo investimento':'Editar investimento')+`<form class="fm" id="invform" novalidate>
   <div class="fld w"><label for="iv_n">Nome</label><input class="inp" id="iv_n" value="${esc(v.nome||'')}" placeholder="Ex.: Caixinha Nubank, CDB Inter 110%"></div>
   <div class="fld"><label for="iv_t">Tipo</label><select class="inp" id="iv_t">${INV_TIPOS.map(t=>`<option ${t===v.tipo?'selected':''}>${t}</option>`).join('')}</select></div>
   <div class="fld"><label for="iv_i">Instituição</label><input class="inp" id="iv_i" value="${esc(v.instituicao||'')}" placeholder="Ex.: Nubank, Inter, XP"></div>
   <div class="fld"><label for="iv_l">Liquidez</label><select class="inp" id="iv_l">${Object.entries(INV_LIQ).map(([k,t])=>`<option value="${k}" ${k===v.liquidez?'selected':''}>${t}</option>`).join('')}</select></div>
   <div class="fld"><label for="iv_v">Vencimento (opcional)</label><input class="inp" id="iv_v" type="date" value="${v.vencimento||''}"></div>
   <div class="fld w"><label class="tog"><input type="checkbox" id="iv_r" ${v.reserva?'checked':''}>Faz parte da reserva de emergência</label></div>
   ${n?`<div class="fld"><label for="iv_s">Valor de hoje</label><input class="inp" id="iv_s" inputmode="decimal" placeholder="0,00"></div><div class="fld"><label for="iv_d">Data</label><input class="inp" id="iv_d" type="date" value="${TODAY}"></div><p class="fld w hint">O valor de hoje entra como primeiro aporte. Depois use Aporte, Resgate e Atualizar saldo.</p>`:''}
   <div class="err" id="iv_e" hidden></div></form>
   <div class="mf">${n?'':`<button class="btn" data-act="inv-del" data-id="${v.id}" style="color:var(--bad)">Excluir</button>`}<button class="btn" data-act="close">Cancelar</button><button class="btn pri" data-act="inv-save" data-id="${v.id||''}">Salvar</button></div>`)}
async function invSave(id){const er=$('#iv_e'),nome=$('#iv_n').value.trim(),fail=m=>{er.textContent=m;er.hidden=false};if(!nome)return fail('Digite o nome do investimento.');
  const base={nome,tipo:$('#iv_t').value,instituicao:$('#iv_i').value.trim(),liquidez:$('#iv_l').value,vencimento:$('#iv_v').value||'',reserva:$('#iv_r').checked};
  if(id){closeDialog();return write(()=>store.patch('inv',id,clean(base)),'Investimento salvo')}
  const val=parseMoney($('#iv_s').value),d=$('#iv_d').value;if(val==null||val<0)return fail('Digite o valor de hoje (pode ser 0).');if(!/^\d{4}-\d{2}-\d{2}$/.test(d))return fail('Escolha a data.');
  closeDialog();await write(()=>store.put('inv',uid(),clean({...base,movs:val>0?[{id:uid(),data:d,tipo:'aporte',valorCents:val,obs:'Saldo inicial',ts:Date.now()}]:[],criadoEm:Date.now()})),'Investimento cadastrado')}
const INV_MT={aporte:'Aporte',resgate:'Resgate',saldo:'Atualizar saldo'};
function invMovForm(id,t,mid){const v=(S.inv||[]).find(x=>x.id===id);if(!v)return;const m=mid&&(v.movs||[]).find(x=>x.id===mid),c=invCalc(v),tp=m?.tipo||t;
  openDialog(mHead(`${m?'Editar · ':''}${INV_MT[tp]} · ${esc(v.nome)}`)+`<form class="fm" id="ivmform" novalidate>
   ${tp==='saldo'?`<p class="fld w hint">Abra o app do banco e digite o saldo bruto que aparece hoje. A diferença para o saldo atual (${brl(c.saldo)}) vira rendimento.</p>`:''}
   ${tp==='resgate'?`<p class="fld w hint">Saldo disponível: ${brl(c.saldo)}.${v.reserva?' Resgate da reserva deve ser só para emergência de verdade.':''}</p>`:''}
   <div class="fld"><label for="im_v">${tp==='saldo'?'Saldo no banco hoje':'Valor'}</label><input class="inp" id="im_v" inputmode="decimal" enterkeyhint="done" value="${m?moneyInput(m.valorCents):''}" placeholder="0,00"></div>
   <div class="fld"><label for="im_d">Data</label><input class="inp" id="im_d" type="date" value="${m?.data||TODAY}"></div>
   <div class="fld w"><label for="im_o">Observação (opcional)</label><input class="inp" id="im_o" value="${esc(m?.obs||'')}"></div><div class="err" id="im_e" hidden></div></form>
   <div class="mf">${m?`<button class="btn" data-act="inv-mov-del" data-id="${id}" data-m="${m.id}" style="color:var(--bad)">Excluir</button>`:''}<button class="btn" data-act="close">Cancelar</button><button class="btn pri" data-act="inv-mov-save" data-id="${id}" data-t="${tp}" data-m="${m?.id||''}">Salvar</button></div>`);
  setTimeout(()=>$('#im_v')?.focus(),50)}
async function invMovSave(id,t,mid){const v=(S.inv||[]).find(x=>x.id===id),er=$('#im_e'),val=parseMoney($('#im_v').value),d=$('#im_d').value,fail=m=>{er.textContent=m;er.hidden=false};
  if(val==null||val<0||(t!=='saldo'&&val===0))return fail(t==='saldo'?'Digite o saldo (pode ser 0).':'Digite um valor maior que zero.');if(!/^\d{4}-\d{2}-\d{2}$/.test(d))return fail('Escolha a data.');
  const outras=(v.movs||[]).filter(m=>m.id!==mid);if(t==='resgate'){const c=invCalc({movs:outras},d);if(val>c.saldo)return fail(`Resgate maior que o saldo em ${dBr(d)} (${brl(c.saldo)}). Se o saldo cresceu, use primeiro "Atualizar saldo".`)}
  const old=(v.movs||[]).find(m=>m.id===mid),mov={id:mid||uid(),data:d,tipo:t,valorCents:val,obs:$('#im_o').value.trim(),ts:old?.ts||Date.now()};
  closeDialog();await write(()=>store.patch('inv',id,{movs:clean([...outras,mov])}),t==='saldo'?'Saldo atualizado':`${INV_MT[t]} registrado`)}
function invHist(id){const v=(S.inv||[]).find(x=>x.id===id);if(!v)return;const c=invCalc(v);let s=0;const rows=c.M.map(m=>{const ant=s;s=m.tipo==='aporte'?s+m.valorCents:m.tipo==='resgate'?s-m.valorCents:m.valorCents;
   const det=m.tipo==='saldo'?`${s-ant<0?'−':'+'}${brl(Math.abs(s-ant))} de rendimento`:m.obs||'';return `<button class="frow" data-act="inv-mov-edit" data-id="${id}" data-m="${m.id}"><span class="fd">${dBr(m.data)}/${m.data.slice(2,4)}</span><span class="fn"><b>${INV_MT[m.tipo].replace('Atualizar saldo','Saldo atualizado')} · ${brl(m.valorCents)}</b><small>${esc(det)}${m.tipo==='saldo'&&m.obs?` · ${esc(m.obs)}`:''}</small></span><b class="fv">${brl(s)}</b></button>`}).reverse().join('');
  openDialog(mHead(`Histórico · ${esc(v.nome)}`)+`<div class="fm"><p class="fld w hint">Toque numa linha para corrigir ou excluir. A coluna da direita é o saldo depois de cada movimento.</p><div class="fld w frows">${rows||'<p class="hint">Nenhum movimento.</p>'}</div></div><div class="mf"><button class="btn" data-act="close">Fechar</button></div>`)}
/* ---------- importar extrato ---------- */
let IMP=null,IMP_T='';
const IMP_RULES=[
  [/d[ií]zimo/i,'Dízimo','essencial','despesa'],
  [/resgate/i,'Resgate de investimento','receita','receita'],
  [/^\s*investimento/i,'Investimento','nao'],
  [/sal[aá]rio/i,'Salário'],
  [/fatura/i,'Fatura de cartão','fin'],
  [/ifood|rappi|delivery/i,'Delivery'],
  [/a[cç]a[ií]|madero|mc ?donald|pizza|subway|burg(u)?er|restaurante|lanchonete|padaria/i,'Restaurantes'],
  [/guanabara|prezunic|mundial|supermarket|mercado|amig[aã]o|swift|chocolate|hortifruti|assa[ií]/i,'Mercado','essencial'],
  [/alimenta/i,'Alimentação'],
  [/gasolina|combust|uber|99 ?pop|estacionamento|ped[aá]gio/i,'Transporte'],
  [/farm[aá]cia|drogaria|m[eé]dico|exame/i,'Saúde'],
  [/casamento/i,'Casamento',null,null,'Ajuda Casamento'],
  [/\biof\b/i,'IOF'],
  [/juros|multa/i,'Juros e multas'],
  [/roupa|vestido|t[eê]nis/i,'Roupas','essencial'],
  [/telefone|celular/i,'Compras'],
  [/lazer|poker|cadeira|cinema|show/i,'Lazer'],
  [/barbeiro|c[ií]lios|sal[aã]o|unha|manicure/i,'Cuidados pessoais','nao']];
function impCat(desc,tipo){for(const [re,c,g,force,crec] of IMP_RULES){if(!re.test(desc))continue;if(force&&force!==tipo)continue;
    if(tipo==='receita'){if(crec)return{cat:crec,grupo:'receita'};if(g==='receita'||c==='Salário')return{cat:c,grupo:'receita'};continue}
    if(g==='receita')continue;return{cat:c,grupo:g||null}}
  return tipo==='receita'?{cat:'Outras receitas',grupo:'receita'}:{cat:'Outros',grupo:'nao'}}
function impGrupo(cat,fallback){const ex=(S.cfg.cats||[]).find(x=>x.nome===cat&&x.grupo!=='receita');if(ex)return ex.grupo;for(const g in CAT_D)if(CAT_D[g].includes(cat))return g;return fallback||'nao'}
function impDate(s){const m=String(s||'').trim().match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?$/);if(!m)return null;let y=m[3]?+m[3]:+CUR.slice(0,4);if(y<100)y+=2000;const d=`${y}-${pad(+m[2])}-${pad(+m[1])}`;return isNaN(Date.parse(d))?null:d}
const impNorm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/\s+/g,' ').trim();
function impParse(txt){const out=[],bad=[];
  txt.split(/\r?\n/).forEach((l,n)=>{if(!l.trim())return;let p=l.split('\t');if(p.length<3)p=l.split(/\s*[;|]\s*/);p=p.map(x=>x.trim());
    const desc=p[0],c=parseMoney(p[1]),data=impDate(p[2]);if(!desc||c==null||!c||!data){bad.push(n+1);return}
    const forma=impNorm(p[3]),tipoTx=impNorm(p[4]),pago=/^s/.test(impNorm(p[5]));
    let meio='pix',cartaoId='';if(/credito|cartao/.test(forma)){meio='cartao';const nm=[...S.cards].sort((a,b)=>b.nome.length-a.nome.length).find(k=>forma.includes(impNorm(k.nome)));cartaoId=nm?nm.id:''}
    else if(/debito/.test(forma))meio='debito';else if(/dinheiro/.test(forma))meio='dinheiro';else if(/boleto/.test(forma))meio='boleto';
    let modo='avista',parcelaInicial=null,parcelas=null;const pm=tipoTx.match(/parcel\w*\s*(\d+)\s*\/\s*(\d+)/);if(pm){modo='parcelado';parcelaInicial=+pm[1];parcelas=+pm[2]}else if(/recorr/.test(tipoTx))modo='recorrente';
    const r={n:n+1,desc,cents:Math.abs(c),data,meio,cartaoId,modo,parcelaInicial,parcelas,pago:meio==='cartao'?false:pago,tipo:c<0?'despesa':'receita',on:true,catIn:(p[6]||'').trim()};
    const forced=IMP_RULES.find(x=>x[3]&&x[0].test(desc));if(forced)r.tipo=forced[3];
    out.push(r)});
  // pares que se anulam (mesma data, mesmo nome, valores opostos)
  out.forEach((r,i)=>{if(r.par!=null)return;const j=out.findIndex((x,k)=>k!==i&&x.par==null&&x.data===r.data&&x.cents===r.cents&&x.tipo!==r.tipo&&impNorm(x.desc)===impNorm(r.desc));if(j>=0){r.par=j;out[j].par=i}});
  out.forEach(r=>{const k=impCat(r.desc,r.tipo);r.cat=k.cat;r.grupo=k.grupo;if(r.catIn){const all=r.tipo==='receita'?[...CAT_R,...(S.cfg.cats||[]).filter(c=>c.grupo==='receita').map(c=>c.nome)]:[...Object.values(CAT_D).flat(),...(S.cfg.cats||[]).filter(c=>c.grupo!=='receita').map(c=>c.nome)];const hit=all.find(x=>impNorm(x)===impNorm(r.catIn));r.cat=hit||r.catIn;if(!hit)r.grupo=r.tipo==='receita'?'receita':(k.cat===r.catIn?k.grupo:null)||'nao'}});
  impMatchAll(out);return{rows:out,bad}}
function impFaturaTot(cardId,key){return occs(key).filter(o=>o.tx?.cartaoId===cardId)}
const impWords=s=>impNorm(s).split(/[^a-z0-9]+/).filter(w=>w.length>=4);
function impMatchAll(rows){const cand=[];
  rows.forEach((r,ri)=>{r.acao='novo';r.alvo=null;r.on=r.par==null;if(r.par!=null){r.acao='anula';return}
    const k=r.data.slice(0,7);
    if(r.tipo==='despesa'&&/fatura/i.test(r.desc)){for(const kk of [k,addM(k,1),addM(k,-1)])for(const c of S.cards){const L=impFaturaTot(c.id,kk),tot=L.reduce((a,o)=>a+o.cents,0);if(tot&&Math.abs(tot-r.cents)<=1&&!r.alvo){r.alvo={card:c.id,key:kk,nome:c.nome};if(L.every(o=>o.paid)){r.acao='ja';r.on=false}else r.acao='payfat'}}if(r.alvo)return}
    if(r.meio==='cartao')return;const W=impWords(r.desc);
    for(const kk of [k,addM(k,-1),addM(k,1)])for(const o of occs(kk)){if(o.debt||!o.tx||o.tx.cartaoId||o.tx.tipo!==r.tipo)continue;
      const dd=Math.abs((Date.parse(o.date)-Date.parse(r.data))/864e5),dv=Math.abs(o.cents-r.cents),sim=impWords(o.tx.descricao).some(w=>W.includes(w));
      const vari=o.variavel&&sim;if(dd>(vari?10:5)||(!vari&&(dv>10||(dv>0&&!sim))))continue;cand.push({ri,o,sc:(sim?0:1000)+(vari?0:dv*10)+dd})}});
  cand.sort((a,b)=>a.sc-b.sc);const used=new Set();
  for(const c of cand){const r=rows[c.ri],id=c.o.tx.id+'|'+c.o.key;if(r.alvo||used.has(id))continue;used.add(id);
    r.alvo={id:c.o.tx.id,key:c.o.key,cents:c.o.cents,desc:c.o.tx.descricao};if(c.o.paid&&c.o.cents===r.cents){r.acao='ja';r.on=false}else r.acao='pagar'}}
function impForm(){IMP=null;openDialog(mHead('Importar extrato')+`<div class="fm"><div class="fld w"><label for="imp_t">Cole as linhas do extrato</label><textarea id="imp_t" rows="9" style="width:100%;font:13px ui-monospace,monospace;padding:10px;border-radius:12px;border:1px solid var(--line);background:var(--glass-2);color:var(--fg)" placeholder="Mercado	-217,02	09/11/2026	Pix	À vista	Sim"></textarea><span class="hint">Uma linha por lançamento: Descrição · Valor (negativo = saída) · Data · Forma · Tipo · Pago? · Categoria (opcional) Pode copiar direto da planilha (colunas separadas por tab) ou separar com ; ou |.</span><span class="hint" id="imp_e" hidden style="color:var(--bad)"></span></div></div><div class="mf"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" data-act="imp-parse">Ver prévia</button></div>`)}
const IMP_LAB={novo:['Novo',''],pagar:['Já no app · marcar pago','warn'],payfat:['Fatura no app · marcar paga','warn'],ja:['Já no app e pago','good'],anula:['Se anula com outra linha','']};
function impCatSel(r,i){if(r.acao!=='novo')return '';const opts=r.tipo==='receita'?[...new Set([...catsR(),r.cat])]:[...new Set([...catsAllD(),r.cat])];
  return `<select data-imp-cat="${i}" style="margin-left:auto;max-width:170px;font-size:12px;padding:3px 6px;border-radius:8px;border:1px solid var(--line);background:var(--glass-2);color:var(--fg)" ${r.acao!=='novo'?'disabled':''}>${opts.sort((a,b)=>a.localeCompare(b,'pt')).map(c=>`<option ${c===r.cat?'selected':''}>${esc(c)}</option>`).join('')}</select>`}
function impPreview(){const R=IMP.rows,sel=R.filter(r=>r.on),nn=sel.filter(r=>r.acao==='novo'),inn=sel.filter(r=>r.tipo==='receita').reduce((a,r)=>a+r.cents,0),out=sel.filter(r=>r.tipo==='despesa').reduce((a,r)=>a+r.cents,0);
  const d=$('#modal dialog');if(d)d.style.width='min(760px,calc(100vw - 24px))';
  const body=R.map((r,i)=>{const [lab,tone]=IMP_LAB[r.acao];const alvo=r.acao==='pagar'?` ${esc(r.alvo.desc)}${r.alvo.cents!==r.cents?': '+brl(r.alvo.cents)+' → '+brl(r.cents):''}`:r.acao==='payfat'||(r.acao==='ja'&&r.alvo?.card)?` ${esc(r.alvo.nome)}`:'';
    return `<div class="impr" style="${r.on?'':'opacity:.5'}"><input type="checkbox" data-act="imp-tog" data-i="${i}" ${r.on?'checked':''} aria-label="Importar linha ${r.n}"><div class="impd"><b>${esc(r.desc)}</b><small>${dBr(r.data)} · ${MEIOS[r.meio]}${r.cartaoId?' '+esc(S.cards.find(c=>c.id===r.cartaoId)?.nome||''):''}${r.modo==='parcelado'?` · ${r.parcelaInicial}/${r.parcelas}`:r.modo==='recorrente'?' · recorrente':''}</small></div><button class="btn sm impv" data-act="imp-flip" data-i="${i}" title="Trocar entrada/saída" style="color:${r.tipo==='receita'?'var(--good)':'var(--bad)'}">${r.tipo==='receita'?'+':'−'}${brl(r.cents)}</button><div class="impm"><span class="chip sm ${tone}">${lab}</span><small>${alvo}</small>${impCatSel(r,i)}</div></div>`}).join('');
  d.innerHTML=mHead('Prévia da importação')+`<div style="padding:10px 19px 4px;font-size:14px;line-height:1.45">${sel.length} de ${R.length} linhas marcadas: <b>${nn.length} novos</b> e ${sel.length-nn.length} que já estão no app (só marca como pago).<br>Entradas <b style="color:var(--good)">${brl(inn)}</b> · Saídas <b style="color:var(--bad)">${brl(out)}</b>${IMP.bad.length?`<br><span style="color:var(--bad)">Linhas ignoradas por erro de formato: ${IMP.bad.join(', ')}.</span>`:''}<div class="hint" style="margin-top:6px">Toque no valor para trocar entrada/saída. Desmarque o que não quer importar. "Já no app e pago" e "Se anula" vêm desmarcados.</div></div><div style="padding:0 19px 8px">${body}</div><div class="mf" style="position:sticky;bottom:0;background:var(--modal)"><button class="btn" data-act="import">Voltar</button><button class="btn pri" data-act="imp-go" ${sel.length?'':'disabled'}>Importar ${sel.length} linhas</button></div>`}
const impTs=d=>{const [y,m,dd]=d.split('-').map(Number);return new Date(y,m-1,dd,12).getTime()};
async function impRun(){const sel=IMP.rows.filter(r=>r.on);closeDialog();toast('Importando…');let n=0,p=0;
  const novos=[];for(const r of sel)if(r.acao==='novo'&&!CAT_R.includes(r.cat)&&!Object.values(CAT_D).flat().includes(r.cat)&&!(S.cfg.cats||[]).some(c=>c.nome===r.cat&&(r.tipo==='receita')===(c.grupo==='receita'))&&!novos.some(c=>c.nome===r.cat))novos.push({nome:r.cat,grupo:r.tipo==='receita'?'receita':(r.grupo||'nao')});
  if(novos.length)await write(()=>store.cfg(clean({...S.cfg,cats:[...(S.cfg.cats||[]),...novos]})));
  for(const r of sel){const ts=impTs(r.data);
    if(r.acao==='novo'){const grupo=r.tipo==='receita'?null:impGrupo(r.cat,r.grupo);
      const doc={tipo:r.tipo,descricao:r.desc,modo:r.modo,valorCents:r.cents,valorBase:r.modo==='parcelado'?'parcela':'total',data:r.data,categoria:r.cat,grupo,meio:r.tipo==='despesa'?r.meio:'pix',cartaoId:r.tipo==='despesa'?r.cartaoId:'',pagos:{},pagosEm:{},criadoEm:Date.now(),importado:true};
      if(r.modo==='parcelado'){doc.parcelas=r.parcelas;doc.parcelaInicial=r.parcelaInicial}
      if(r.pago&&!doc.cartaoId){const key=occsOf({...doc,id:'x'},CUR)[0]?.key||r.data.slice(0,7);doc.pagos[key]=true;doc.pagosEm[key]=ts}
      await write(()=>store.put('tx',uid(),clean(doc)));n++}
    else if(r.acao==='pagar'){const t=S.tx.find(x=>x.id===r.alvo.id);if(!t)continue;const k=r.alvo.key,ch={pagos:{[k]:true},pagosEm:{[k]:ts}};
      if(r.alvo.cents!==r.cents){if(t.modo==='avista')ch.valorCents=r.cents;else if(t.modo==='recorrente'&&t.valorVariavel)ch.valores={[k]:r.cents}}
      await write(()=>store.patch('tx',t.id,ch));p++}
    else if(r.acao==='payfat'){for(const o of impFaturaTot(r.alvo.card,r.alvo.key).filter(o=>!o.paid))await write(()=>store.patch('tx',o.tx.id,{pagos:{[r.alvo.key]:true},pagosEm:{[r.alvo.key]:ts}}));p++}}
  IMP=null;toast(`${n} lançamentos importados${p?`, ${p} marcados como pagos`:''}`)}

/* ---------- eventos ---------- */
document.addEventListener('click',async e=>{
  const go_=e.target.closest('[data-go]');if(go_){go(go_.dataset.go);return}
  const sg=e.target.closest('[data-seg]');if(sg&&F){syncF();F[sg.dataset.seg]=sg.dataset.v;if(sg.dataset.seg==='tipo'){F.categoria=F.tipo==='receita'?'Salário':'Alimentação'}F.err='';drawTxForm();return}
  if(e.target.closest('[data-stop]')&&e.target.tagName!=='INPUT')return;
  const a=e.target.closest('[data-act]');if(!a)return;const act=a.dataset.act,id=a.dataset.id;
  const tx=id&&S.tx.find(t=>t.id===id),debt=id&&S.debts.find(d=>d.id===id),card=id&&S.cards.find(c=>c.id===id);
  switch(act){
    case 'rail':$('#app').classList.toggle('rail');ls.set('fd_rail',$('#app').classList.contains('rail'));setTimeout(drawCharts,480);break;
    case 'prev':setMonth(addM(S.month,-1));break;case 'next':setMonth(addM(S.month,1));break;case 'today':setMonth(CUR);break;
    case 'month':setMonth(a.dataset.k);break;
    case 'look':{const cur=getComputedStyle(document.documentElement).colorScheme.includes('light')?'light':'dark',nx=cur==='light'?'dark':'light';document.documentElement.dataset.theme=nx;ls.set('fd_look',nx);drawCharts();break}
    case 'accent':document.documentElement.dataset.accent=a.dataset.v;ls.set('fd_accent',a.dataset.v);renderSide();break;
    case 'new-tx':openTx('despesa');break;case 'new-desp':openTx('despesa');break;case 'new-rec':openTx('receita');break;
    case 'edit-tx':if(e.target.closest('label,input'))return;if(tx){openTx(tx.tipo,tx);F.fromKey=a.dataset.k||S.month}break;
    case 'close':closeDialog();break;
    case 'tx-save':syncF();saveTx();break;
    case 'tx-del':if(!F)break;if(F.modo!=='avista'){const t=S.tx.find(x=>x.id===F.id);if(t){const k=F.fromKey||S.month;closeDialog();delFutForm(t,k)}break}if(!F.confirmDel){syncF();F.confirmDel=true;drawTxForm();break}{const t=S.tx.find(x=>x.id===F.id);closeDialog();if(t)deleteTx(t)}break;
    case 'ver-anexo':if(tx?.anexos?.length){const L=tx.anexos;if(L.length===1)verAnexo(L[0].id,1,1);else openDialog(mHead('Fotos anexadas')+`<div class="mf" style="justify-content:flex-start;padding-top:14px">${L.map((x,i)=>`<button class="btn sm" data-act="ver-um" data-a="${x.id}" data-n="${i+1}" data-t="${L.length}">Foto ${i+1}</button>`).join('')}</div>`)}break;
    case 'ver-um':verAnexo(a.dataset.a,+a.dataset.n,+a.dataset.t);break;
    case 'anexo-rm':{if(!F)break;syncF();const i=a.dataset.id2;if((F.novosAnexos||[]).some(x=>x.id===i))F.novosAnexos=F.novosAnexos.filter(x=>x.id!==i);else F.anexosRemovidos=[...(F.anexosRemovidos||[]),i];drawTxForm();break}
    case 'cas-cfg':casCfgForm();break;
    case 'inv-new':invForm();break;case 'inv-edit':invForm((S.inv||[]).find(x=>x.id===id));break;case 'inv-save':invSave(id);break;
    case 'inv-del':if(a.dataset.sure){const i=id;closeDialog();write(()=>store.del('inv',i),'Investimento excluído')}else{a.dataset.sure='1';a.textContent='Confirmar: apaga o histórico'}break;
    case 'inv-mov':invMovForm(id,a.dataset.t);break;case 'inv-mov-edit':invMovForm(id,null,a.dataset.m);break;case 'inv-mov-save':invMovSave(id,a.dataset.t,a.dataset.m);break;case 'inv-hist':invHist(id);break;
    case 'inv-mov-del':if(a.dataset.sure){const v=(S.inv||[]).find(x=>x.id===id);closeDialog();write(()=>store.patch('inv',id,{movs:clean((v.movs||[]).filter(m=>m.id!==a.dataset.m))}),'Movimento excluído')}else{a.dataset.sure='1';a.textContent='Confirmar exclusão'}break;
    case 'fat-card':S.fatCard=a.dataset.id;render(false);break;case 'fat-open':S.fatCard=a.dataset.card;go('faturas');break;
    case 'cat-add':catAdd();break;case 'cat-rm':catRmForm(a.dataset.n,a.dataset.r==='1');break;case 'cat-rm-ok':catRm(a.dataset.n,a.dataset.r==='1');break;
    case 'cat-restore':write(()=>store.cfg(clean({...S.cfg,catsOff:[]})),'Categorias padrão restauradas');break;
    case 'tx-save-new':syncF();saveTx(true);break;
    case 'cas-cfg-save':casCfgSave();break;
    case 'casp-add':{$('#cc_ps').insertAdjacentHTML('beforeend',casPRow({}));casTotHint();break}
    case 'casp-rm':{a.closest('.casrow').remove();casTotHint();break}
    case 'cas-pay':casPayForm(null,a.dataset.p);break;
    case 'cas-pay-edit':{const x=(S.cas||[]).find(y=>y.id===id);if(x)casPayForm(x);break}
    case 'cas-pay-save':{const er=$('#cp_e'),pid=$('#cp_p').value,d=$('#cp_d').value,v=parseMoney($('#cp_v').value),o=$('#cp_o').value.trim();if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||!(v>0)){er.textContent='Preencha a data e um valor maior que zero.';er.hidden=false;break}const old=(S.cas||[]).find(y=>y.id===id),i=id||uid();closeDialog();write(()=>store.put('cas',i,clean({participanteId:pid,data:d,valorCents:v,obs:o,criadoEm:old?.criadoEm||Date.now()})),'Pagamento salvo');break}
    case 'cas-pay-del':if(a.dataset.sure){const i=id;closeDialog();write(()=>store.del('cas',i),'Pagamento excluído')}else{a.dataset.sure='1';a.textContent='Confirmar exclusão'}break;
    case 'set-saldo':saldoForm();break;
    case 'saldo-save':{const c=parseMoney($('#s_v').value);if(c==null){const er=$('#s_e');er.textContent='Digite o valor, mesmo que seja 0.';er.hidden=false;break}closeDialog();write(()=>store.cfg(clean({...S.cfg,saldoBase:{valorCents:c,data:TODAY,ts:Date.now()}})),'Saldo salvo');break}
    case 'set-val':if(tx)valForm(tx,a.dataset.k);break;
    case 'val-save':{const c=parseMoney($('#v_c').value);if(c==null||c<0){const er=$('#v_e');er.textContent='Digite o valor.';er.hidden=false;break}const k=a.dataset.k;closeDialog();write(()=>store.patch('tx',id,{valores:{[k]:c}}),'Valor salvo');break}
    case 'mark':if(tx)togglePaid(tx,a.dataset.k,true);break;
    case 'parc-pay':e.stopPropagation();if(tx)parcForm(tx,a.dataset.k);break;
    case 'del-fut-ok':{const m=(document.querySelector('[name=df_m]:checked')||{}).value,k=a.dataset.k;closeDialog();if(!tx)break;if(m==='tudo'){deleteTx(tx);break}if(m==='este'){write(()=>store.patch('tx',id,{excl:[...new Set([...(tx.excl||[]),k])].sort(),pagos:{[k]:false}}),`${mShort(k)} apagado`);break}write(()=>store.patch('tx',id,tx.modo==='recorrente'?{fim:addM(k,-1)}:{ate:addM(k,-1)}),`Excluído de ${mShort(k)} em diante`)}break;
    case 'excl-undo':{const k=a.dataset.k;if(tx){closeDialog();write(()=>store.patch('tx',id,{excl:(tx.excl||[]).filter(x=>x!==k)}),`${mShort(k)} restaurado`)}}break;
    case 'ate-undo':if(tx){closeDialog();write(()=>store.patch('tx',id,{ate:null}),'Parcelas restauradas')}break;
    case 'pular':e.stopPropagation();if(tx)pularForm(tx,a.dataset.k);break;case 'pular-ok':if(tx)pularOk(tx,a.dataset.k);break;
    case 'pulo-undo':{const k=a.dataset.k;if(tx){closeDialog();write(()=>store.patch('tx',id,{pulos:(tx.pulos||[]).filter(x=>x!==k)}),`${mShort(k)} voltou ao normal`)}}break;
    case 'parc-save':if(tx)parcSave(tx,a.dataset.k,+a.dataset.full);break;
    case 'parc-del':{const k=a.dataset.k;closeDialog();if(tx)write(()=>store.patch('tx',id,{parciais:{[k]:null},pagos:{[k]:false}}),'Pagamento parcial desfeito');break}
    case 'mark-box':e.stopPropagation();if(tx)togglePaid(tx,a.dataset.k,a.checked);break;
    case 'f-meio-clear':S.fMeios=[];render(false);break;case 'f-meio-all':S.fMeios=meioOpts().filter(x=>x.k.startsWith('c:')).map(x=>x.k);render(false);setTimeout(()=>{const d=$('#f-meio-d');if(d)d.open=true},0);break;
    case 'f-tipo':S.fTipo=a.dataset.v;render(false);break;
    case 'filter-cat':S.fCat=a.dataset.c;S.fTipo='todos';go('lancamentos');break;
    case 'new-debt':debtForm();break;case 'edit-debt':if(debt)debtForm(debt);break;
    case 'debt-save':saveDebt(id);break;
    case 'debt-del':if(a.dataset.sure){const i=id;closeDialog();write(()=>store.del('debts',i),'Dívida excluída')}else{a.dataset.sure='1';a.textContent='Confirmar exclusão'}break;
    case 'pay-debt':if(debt)payDebtForm(debt);break;
    case 'pay-save':{const v=parseMoney($('#p_v').value),dt=$('#p_d').value,sal=parseMoney($('#p_s').value);if(!v||v<=0||!dt||sal==null){const er=$('#p_e');er.textContent='Confira valor, data e saldo.';er.hidden=false;break}closeDialog();saveDebtPayment(debt,v,dt,sal);break}
    case 'strat':S.strategy=a.dataset.v;S.planMonths=null;renderPlan();break;
    case 'plan-more':S.planMonths=9999;renderPlan();break;
    case 'new-card':cardForm();break;case 'edit-card':if(card)cardForm(card);break;
    case 'card-save':{const f=$('#cardform'),g=n=>f.elements[n].value.trim(),fe=+g('fecha'),ve=+g('venc'),er=$('#c_e');if(!g('nome')||!(fe>=1&&fe<=31)||!(ve>=1&&ve<=31)){er.textContent='Preencha nome, fechamento e vencimento (dias de 1 a 31).';er.hidden=false;break}const d={nome:g('nome'),titular:g('titular'),limiteCents:parseMoney(g('limite'))||0,fecha:fe,venc:ve};const i=id||uid();closeDialog();write(()=>store.put('cards',i,d),'Cartão salvo');break}
    case 'card-del':if(a.dataset.sure){const i=id;closeDialog();write(()=>store.del('cards',i),'Cartão excluído')}else{a.dataset.sure='1';a.textContent='Compras voltam para a data original. Confirmar'}break;
    case 'ask-fatura':faturaAsk(a.dataset.card,a.dataset.k);break;
    case 'import':impForm();if(IMP_T)$('#imp_t').value=IMP_T;break;
    case 'imp-parse':{const t=$('#imp_t').value;IMP_T=t;const r=impParse(t);if(!r.rows.length){const er=$('#imp_e');er.textContent='Não reconheci nenhuma linha. Confira o formato.';er.hidden=false;break}IMP=r;impPreview();break}
    case 'imp-tog':IMP.rows[+a.dataset.i].on=a.checked;impPreview();break;
    case 'imp-flip':{const r=IMP.rows[+a.dataset.i];r.tipo=r.tipo==='receita'?'despesa':'receita';const k=impCat(r.desc,r.tipo);r.cat=k.cat;r.grupo=k.grupo;if(r.par!=null){IMP.rows[r.par].par=null;r.par=null}impMatchAll(IMP.rows);impPreview();break}
    case 'imp-go':impRun();break;
    case 'ask-unpay':unpayAsk(a.dataset.card,a.dataset.k);break;
    case 'unpay-ok':{const c=a.dataset.card,k=a.dataset.k;closeDialog();unpayFatura(c,k);break}
    case 'fatura-ok':{const c=a.dataset.card,k=a.dataset.k;closeDialog();payFatura(c,k);break}
    case 'day':S.day=a.dataset.d;render(false);break;
  }});
document.addEventListener('input',e=>{if(e.target.closest('#cascfg'))casTotHint()});
document.addEventListener('change',e=>{const c=e.target.closest('[data-imp-cat]');if(c&&IMP){const r=IMP.rows[+c.dataset.impCat];r.cat=c.value;r.grupo=null}});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[role=button][data-act]')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
function syncF(){if(!F)return;$$('#txf [data-f]').forEach(el=>applyField(el))}
function applyField(el){const f=el.dataset.f;if(el.type==='checkbox')F[f]=el.checked;else if(f==='pagamento'){F.meio=el.value;if(el.value==='cartao'){if(!F.cartaoId)F.cartaoId=S.cards.length===1?S.cards[0].id:(S.cards.length?'':'__novo')}else F.cartaoId=''}else F[f]=el.value}
document.addEventListener('input',e=>{
  if(e.target.dataset?.f&&F){applyField(e.target);const p=$('#txprev');if(p)p.innerHTML=txPreview();return}
  if(e.target.id==='f-text'){S.fText=e.target.value;$('#txlist').innerHTML=txListHtml();return}
  if(e.target.id==='f-val'){S.fVal=e.target.value;$('#txlist').innerHTML=txListHtml();return}
  if(e.target.id==='extra'){const v=+e.target.value;S.cfg={...S.cfg,extraCents:v};$('#extra-v').textContent=brl(v);renderPlan()}});
document.addEventListener('change',async e=>{
  if(e.target.dataset?.anexo&&F){const files=[...e.target.files];e.target.value='';if(!files.length)return;syncF();const usados=(F.anexos||[]).filter(a=>!(F.anexosRemovidos||[]).includes(a.id)).length+(F.novosAnexos||[]).length;const livres=MAX_ANEXOS-usados;F.anexando=true;drawTxForm();let erro=false;
    for(const f of files.slice(0,livres)){try{const r=await comprimirFoto(f);if(!F)return;F.novosAnexos=[...(F.novosAnexos||[]),{id:uid(),...r}]}catch(er){console.warn(er);erro=true}}
    if(!F)return;F.anexando=false;F.err=erro?'Não consegui ler uma das fotos. Tente outra.':files.length>livres?`Limite de ${MAX_ANEXOS} fotos por lançamento.`:'';drawTxForm();return}
  if(e.target.dataset?.f&&F&&e.target.tagName==='SELECT'){applyField(e.target);drawTxForm();return}
  if(e.target.id==='f-cat'){S.fCat=e.target.value;$('#txlist').innerHTML=txListHtml()}
  if(e.target.dataset?.meio!==undefined&&e.target.closest('#f-meio-d')){const k=e.target.dataset.meio;S.fMeios=e.target.checked?[...new Set([...S.fMeios,k])]:S.fMeios.filter(x=>x!==k);$('#f-meio-s').textContent=meioResumo();$('#f-meio-d').classList.toggle('on',S.fMeios.length>0);$('#txlist').innerHTML=txListHtml();return}
  if(e.target.id==='f-status'){S.fStatus=e.target.value;$('#txlist').innerHTML=txListHtml()}
  if(e.target.id==='extra'){write(()=>store.cfg(clean(S.cfg)))}
  if(e.target.dataset?.f==='data'&&F){if(!F.id)F.jaPago=F.data<=TODAY;drawTxForm()}
  if(e.target.dataset?.f==='valorVariavel'&&F){drawTxForm()}
  if(e.target.dataset?.f==='parcelaInicial'&&F){drawTxForm()}});
const tip=$('#tip');
document.addEventListener('mousemove',e=>{const t=e.target.closest?.('[data-tip]');if(!t){tip.style.opacity=0;return}tip.textContent=t.dataset.tip;tip.style.opacity=1;const w=tip.offsetWidth,h=tip.offsetHeight;tip.style.transform=`translate(${Math.max(8,Math.min(innerWidth-w-8,e.clientX+14))}px,${Math.max(8,e.clientY-h-10)}px)`});
let rz;new ResizeObserver(()=>{clearTimeout(rz);rz=setTimeout(drawCharts,120)}).observe(main);
addEventListener('hashchange',()=>{const p=location.hash.slice(1);if(PAGES.some(x=>x[0]===p)&&p!==S.page)go(p)});

/* ---------- início ---------- */

const F_=window.FB;
const fbApp=F_.initializeApp({apiKey:"AIzaSyAOvEFd4HlNHpaliH8PJF4Y-vW5rY_o4Pk",authDomain:"financas-do-davi.firebaseapp.com",projectId:"financas-do-davi",storageBucket:"financas-do-davi.firebasestorage.app",messagingSenderId:"290327965365",appId:"1:290327965365:web:7d22f8387102fbefd358fc"});
const auth=F_.getAuth(fbApp);
let fsdb;try{fsdb=F_.initializeFirestore(fbApp,{experimentalForceLongPolling:true,localCache:F_.persistentLocalCache({tabManager:F_.persistentSingleTabManager({forceOwnership:true})})})}catch(e){console.warn(e);fsdb=F_.initializeFirestore(fbApp,{experimentalForceLongPolling:true})}
const gate=$('#gate'),appEl=$('#app');let gMode='entrar',gMsg='',gErr='',gBusy=false;
const AUTH_ERR={'auth/invalid-credential':'E-mail ou senha incorretos.','auth/wrong-password':'E-mail ou senha incorretos.','auth/user-not-found':'E-mail ou senha incorretos.','auth/invalid-email':'Esse e-mail não é válido.','auth/weak-password':'Use uma senha com pelo menos 6 caracteres.','auth/email-already-in-use':'Já existe conta com esse e-mail. Use Entrar.','auth/too-many-requests':'Muitas tentativas. Espere alguns minutos.','auth/network-request-failed':'Sem conexão. Confira a internet.','auth/admin-restricted-operation':'Novos cadastros estão desativados neste app.','auth/operation-not-allowed':'Novos cadastros estão desativados neste app.'};
const authErr=e=>AUTH_ERR[e?.code]||'Não deu certo. Tente de novo.';
const LOGO=`<svg width="30" height="30" viewBox="150 150 724 724" aria-hidden="true"><path d="M270 226H500A286 286 0 0 1 500 798H270Z" fill="none" stroke="currentColor" stroke-width="84" stroke-linejoin="round"/><g fill="currentColor"><rect x="350" y="330" width="76" height="350" rx="20"/><rect x="456" y="470" width="76" height="210" rx="20"/><rect x="562" y="590" width="76" height="90" rx="20"/></g></svg>`;
function showGate(on){gate.hidden=!on;appEl.hidden=on;$('#bottom').hidden=on;$('.fab').hidden=on}
function drawGate(){const u=auth.currentUser;
  const head=`<div class="gbrand"><span class="mark">${LOGO}</span><div><b>Finanças do Davi</b><small>Sair das dívidas</small></div></div>`;
  if(u&&!u.emailVerified){gate.innerHTML=`<div class="gcard glass">${head}<h1>Confirme seu e-mail</h1><p>Enviamos um link para <b>${esc(u.email)}</b>. Abra o e-mail, confirme e volte aqui. Veja também o spam.</p>${gMsg?`<p class="gok">${esc(gMsg)}</p>`:''}${gErr?`<p class="err">${esc(gErr)}</p>`:''}<button class="btn pri" data-g="verif" ${gBusy?'disabled':''}>Já confirmei</button><div class="glinks"><button data-g="resend">Reenviar e-mail</button><button data-g="sair">Usar outra conta</button></div></div>`;return}
  const t={entrar:['Entrar','Entre com seu e-mail e senha.','Entrar'],criar:['Primeiro acesso','Crie sua senha. Depois você confirma pelo e-mail.','Criar conta'],esqueci:['Recuperar senha','Enviamos um link para criar uma senha nova.','Enviar link']}[gMode];
  gate.innerHTML=`<form class="gcard glass" id="gform" novalidate>${head}<h1>${t[0]}</h1><p>${t[1]}</p>
   <div class="fld"><label for="g_em">E-mail</label><input class="inp" id="g_em" type="email" autocomplete="username" inputmode="email" autocapitalize="off" required></div>
   ${gMode!=='esqueci'?`<div class="fld"><label for="g_pw">Senha</label><input class="inp" id="g_pw" type="password" autocomplete="${gMode==='criar'?'new-password':'current-password'}" required></div>`:''}
   ${gMsg?`<p class="gok">${esc(gMsg)}</p>`:''}${gErr?`<p class="err">${esc(gErr)}</p>`:''}
   <button class="btn pri" type="submit" ${gBusy?'disabled':''}>${gBusy?'Aguarde…':t[2]}</button>
   <div class="glinks">${gMode!=='entrar'?'<button type="button" data-g="m-entrar">Já tenho senha</button>':'<button type="button" data-g="m-criar">Primeiro acesso</button>'}${gMode!=='esqueci'?'<button type="button" data-g="m-esqueci">Esqueci a senha</button>':''}</div></form>`}
gate.addEventListener('submit',async e=>{e.preventDefault();const em=$('#g_em').value.trim(),pw=$('#g_pw')?.value||'';gErr='';gMsg='';gBusy=true;drawGate();$('#g_em').value=em;if($('#g_pw'))$('#g_pw').value=pw;
  try{if(gMode==='entrar')await F_.signInWithEmailAndPassword(auth,em,pw);
    else if(gMode==='criar'){const c=await F_.createUserWithEmailAndPassword(auth,em,pw);await F_.sendEmailVerification(c.user);gMsg='E-mail de confirmação enviado.'}
    else{await F_.sendPasswordResetEmail(auth,em);gMode='entrar';gMsg='Se o e-mail tiver conta, o link foi enviado.'}
  }catch(er){console.warn(er);gErr=authErr(er)}
  gBusy=false;if(!auth.currentUser||!auth.currentUser.emailVerified)drawGate()});
gate.addEventListener('click',async e=>{const b=e.target.closest('[data-g]');if(!b)return;const g=b.dataset.g;gErr='';gMsg='';
  if(g.startsWith('m-')){gMode=g.slice(2);drawGate();return}
  if(g==='sair'){await F_.signOut(auth);return}
  if(g==='resend'){try{await F_.sendEmailVerification(auth.currentUser);gMsg='E-mail reenviado.'}catch(er){gErr=authErr(er)}drawGate();return}
  if(g==='verif'){gBusy=true;drawGate();try{await auth.currentUser.reload();if(auth.currentUser.emailVerified){await auth.currentUser.getIdToken(true);gBusy=false;enter(auth.currentUser);return}gErr='Ainda não apareceu como confirmado. Abra o link do e-mail e tente de novo.'}catch(er){gErr=authErr(er)}gBusy=false;drawGate()}});
let entered=false,retried=false,curUser=null;
function subscribe(){
  store=fireStore(fsdb,curUser.uid);clearTimeout(unreachTimer);
  unreachTimer=setTimeout(()=>{if(!allLoaded()){S.unreach=true;render(false)}},15000);
  for(const k of Object.keys(COLS))store.watch(k,(rows)=>{S[k]=rows;S.loaded[k]=true;if(allLoaded()){clearTimeout(unreachTimer);S.unreach=false;S.dbErr=null}refresh()});
  store.watchCfg(c=>{const cur=S.cfg.extraCents;S.cfg=c||{};const f=$('#extra');if(f&&document.activeElement===f)S.cfg.extraCents=cur;refresh()})}
async function resubscribe(){store?.stop();store=null;try{if(navigator.onLine)await curUser.getIdToken(true)}catch(e){console.warn(e)}S.dbErr=null;S.unreach=false;render(false);subscribe()}
async function enter(user){if(entered)return;entered=true;curUser=user;retried=false;showGate(false);
  S.loaded={tx:false,debts:false,cards:false,cas:false,inv:false};S.tx=[];S.debts=[];S.cards=[];S.cas=[];S.inv=[];S.cfg={};S.dbErr=null;S.unreach=false;
  render(true);try{if(navigator.onLine)await user.getIdToken(true)}catch(e){console.warn(e)}
  if(entered)subscribe()}
document.addEventListener('click',e=>{const a=e.target.closest('[data-act2]');if(!a)return;
  if(a.dataset.act2==='retry'){retried=false;resubscribe()}
  if(a.dataset.act2==='sair'){clearTimeout(unreachTimer);store?.stop();store=null;entered=false;F_.signOut(auth)}
  if(a.dataset.act2==='zerar'){const n=S.tx.length,k=S.cards.length,dv=S.debts.length,cp=(S.cas||[]).length,ni=(S.inv||[]).length;openDialog(mHead('Zerar aplicativo')+`<div class="fm"><p class="fld w" style="color:var(--bad);font-weight:600">Isto apaga tudo, de forma permanente: ${n} lançamentos, ${k} cartões, ${dv} dívidas, ${cp} pagamentos do casamento, ${ni} investimentos, ${(S.forn||[]).length} fornecedores com contratos e comprovantes, fotos de notas, categorias criadas e o Saldo atual. Não tem como desfazer.</p><p class="fld w"><button class="btn" data-act2="backup" type="button">${ic('down')}Baixar backup antes</button></p><div class="fld w"><label for="z_c">Para confirmar, digite ZERAR</label><input id="z_c" autocomplete="off" autocapitalize="characters" placeholder="ZERAR"></div></div><div class="mf"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" data-act2="zerar-ok" style="background:var(--bad);border-color:var(--bad)">Zerar tudo</button></div>`)}
  if(a.dataset.act2==='zerar-ok'){const v=($('#z_c')?.value||'').trim().toUpperCase();if(v!=='ZERAR'){toast('Digite ZERAR para confirmar');$('#z_c')?.focus();return}a.disabled=true;a.textContent='Apagando…';store.wipe().then(()=>{closeDialog();toast('Aplicativo zerado')}).catch(e=>{console.warn(e);a.disabled=false;a.textContent='Zerar tudo';toast('Não consegui apagar tudo. Confira a conexão e tente de novo.')})}
  if(a.dataset.act2==='backup'){const blob=new Blob([JSON.stringify({exportadoEm:new Date().toISOString(),lancamentos:S.tx,dividas:S.debts,cartoes:S.cards,casamentoPagamentos:S.cas,investimentos:S.inv,fornecedores:S.forn,config:S.cfg},null,2)],{type:'application/json'});const u=URL.createObjectURL(blob),l=document.createElement('a');l.href=u;l.download=`financas-davi-backup-${TODAY}.json`;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);toast('Backup gerado')}});
(function boot(){
  const look=ls.get('fd_look',null);if(look)document.documentElement.dataset.theme=look;
  document.documentElement.dataset.accent=ls.get('fd_accent','menta');
  if(ls.get('fd_rail',false))$('#app').classList.add('rail');
  const h=location.hash.slice(1);if(PAGES.some(x=>x[0]===h))S.page=h;
  if('serviceWorker' in navigator){let recarregou=false;const tinha=!!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!tinha||recarregou)return;recarregou=true;location.reload()});
    navigator.serviceWorker.register('sw.js?v=22',{updateViaCache:'none'}).then(r=>{const up=()=>r.update().catch(()=>{});document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')up()});setInterval(up,30*60*1000)}).catch(e=>console.warn(e))}
  F_.onAuthStateChanged(auth,u=>{if(u&&u.emailVerified){enter(u)}else{entered=false;showGate(true);drawGate()}});
})();
