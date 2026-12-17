// ===== Coca de brioix =====
(function(){
const nf=(n,d)=>(isFinite(n)?n:0).toLocaleString("ca-ES",{maximumFractionDigits:d,minimumFractionDigits:0});
const hf=h=>{if(!isFinite(h))return "—";const H=Math.floor(h+1e-6),M=Math.round((h-H)*60/5)*5;return M===60?`${H+1} h`:H?`${H} h${M?" "+String(M).padStart(2,"0")+" min":""}`:`${M} min`;};
const RT=[[0,.02],[4,.06],[8,.12],[12,.22],[16,.37],[20,.6],[22,.74],[24,.9],[25,1],[27,1.2],[30,1.45],[32,1.55],[35,1.5],[40,1.1]];
function rate(T){if(T<=RT[0][0])return RT[0][1];for(let i=1;i<RT.length;i++)if(T<=RT[i][0]){const [a,ra]=RT[i-1],[b,rb]=RT[i];return ra+(rb-ra)*(T-a)/(b-a);}return RT[RT.length-1][1];}
const YT={fresc:[1,"fresc"],instant:[3,"sec instantani"],actiu:[2,"sec actiu"]};
const TRAY={a:[30,20],b:[35,25],c:[40,30],d:[45,35]};
// prefermentats: líquid (llet) per kg de farina del prefermentat, factor de llevat, defectes
const PF={none:"Sense prefermentat",esponja:"Esponja (1 h, amb llet)",poolish:"Poolish de llet (una nit)",biga:"Biga (una nit, més ferma)"};
const PFL={esponja:.7,poolish:1,biga:.55};
const PFY={esponja:1,poolish:1,biga:2};
const PFDEF={esponja:{pfPct:25,pfH:1,pfT:26},poolish:{pfPct:25,pfH:12,pfT:18},biga:{pfPct:30,pfH:16,pfT:18}};
const pfNom=s=>PF[s.p.pf].split(" (")[0];
const pfArt={esponja:"l'esponja",poolish:"el poolish",biga:"la biga"};

const ING=[
 ["farina","fa","Farina de força","","Triticum aestivum","W 300–350: sosté el greix i el sucre","g",100,100,1,100,"S",{}],
 ["llet","li","Llet sencera","","","Molla tendra i crosta daurada","g",0,45,1,25,"S",{mant:1,dol:.5}],
 ["aigua","li","Aigua","","","Molla més lleugera que amb llet","g",0,30,1,0,"C",{}],
 ["nata","li","Nata per muntar (35%)","","","Molla encara més tendra; compta com a greix","g",0,20,1,10,"S",{mant:2}],
 ["sal","li","Sal fina","","","Equilibra el dolç; no la posis en contacte amb el llevat","g",1.2,2.2,.1,1.8,"S",{}],
 ["llevat","li","Llevat de forner","","Saccharomyces cerevisiae","Dosi en llevat fresc; es converteix al tipus triat","g",.5,6,.1,3.5,"S",{}],
 ["ou","gr","Ou sencer batut","","","Volum i estructura","g",0,60,1,35,"S",{ou:3},"lin",["ou","ous",50]],
 ["rovell","gr","Rovell d'ou","","","Color i molla fina, més tendra que amb ou sencer","g",0,20,1,8,"S",{ou:3,mant:1},"lin",["rovell","rovells",18]],
 ["mantega","gr","Mantega","","","La clau de la flonjor: s'afegeix al final, freda però mal·leable","g",10,60,1,35,"S",{mant:4}],
 ["sucre","gr","Sucre","","","Dolçor; per sobre del 15% alenteix el llevat","g",5,25,.5,16,"S",{dol:3}],
 ["mel","gr","Mel","","","Humitat i aroma, la molla dura més tendra","g",0,8,.5,4,"S",{dol:2,arom:1}],
 ["lletpols","gr","Llet en pols","","","Més flonjor i color sense afegir aigua","g",0,6,.5,4,"S",{mant:1,dol:.5}],
 ["llimona","ar","Ratlladura de llimona","","Citrus × limon","Cítric fresc, clàssic de les coques","g",0,1.5,.1,.6,"C",{arom:3}],
 ["taronja","ar","Ratlladura de taronja","","Citrus × sinensis","Cítric dolç","g",0,2,.1,.8,"C",{arom:3}],
 ["azahar","ar","Aigua de flor de taronger","","Citrus × aurantium","Floral intens: poca quantitat","g",0,3,.25,1,"S",{arom:4}],
 ["vainilla","ar","Extracte de vainilla","","Vanilla planifolia","Dolçor aromàtica","g",0,2,.1,.6,"S",{arom:2,dol:.5}],
 ["anis","ar","Anís dolç (licor)","","Pimpinella anisum","Aroma de coca de Sant Joan","g",0,5,.5,2,"S",{esp:3}],
 ["canyella","ar","Canyella mòlta","","Cinnamomum verum","Càlid; frena una mica el llevat","g",0,1,.05,.3,"S",{esp:3}],
 ["cardamom","ar","Cardamom mòlt","","Elettaria cardamomum","Fresc i especiat, estil nòrdic","g",0,.8,.05,.3,"S",{esp:3,arom:1}],
 ["sucrecob","co","Sucre per sobre","","","Crosta cruixent caramel·litzada","g",0,15,.5,8,"S",{cru:3,dol:1}],
 ["perlat","co","Sucre perlat","","","Grans que no es fonen al forn","g",0,15,.5,6,"B",{cru:4,dol:1}],
 ["pinyons","co","Pinyons","","Pinus pinea","El clàssic de la coca catalana","g",0,15,.5,8,"S",{cru:3,arom:1}],
 ["ametlla","co","Ametlla laminada","","Prunus dulcis","Torrada i cruixent","g",0,15,.5,8,"S",{cru:3}],
 ["crema","co","Crema pastissera","","","Per sobre en línies o per farcir","g",0,60,1,30,"C",{dol:2,ou:1}],
 ["cabell","co","Cabell d'àngel","","Cucurbita ficifolia","Farcit tradicional, molt dolç","g",0,60,1,30,"S",{dol:3}],
 ["fruita","co","Fruita confitada","","","Per a coca de Sant Joan","g",0,30,1,15,"S",{dol:2,arom:1}],
 ["pintar","co","Ou per pintar","","","Brillantor; 1 ou batut amb un raig de llet","g",0,10,1,5,"S",{}]
];
const FAM={fa:"Farina",li:"Líquids, sal i llevat",gr:"Ou, mantega i sucre",ar:"Aromes",co:"Coberta i farcit"};
const FAMORD=["fa","li","gr","ar","co"];
const P0=(id,s)=>s.doses[id]||0;
const hyd=s=>P0("aigua",s)+.87*P0("llet",s)+.6*P0("nata",s)+.75*P0("ou",s)+.5*P0("rovell",s)+.16*P0("mantega",s)+.17*P0("mel",s)+.5*P0("anis",s)+.9*P0("azahar",s);
const fat=s=>P0("mantega",s)*.82+P0("nata",s)*.35+P0("rovell",s)*.3+P0("ou",s)*.1;
const COB=["sucrecob","perlat","pinyons","ametlla","crema","cabell","fruita","pintar"];
const doughSum=s=>{let t=0;for(const id in s.doses){if(COB.includes(id)||id==="llevat")continue;t+=s.doses[id];}return t+P0("llevat",s)/YT[s.p.yt][0];};

function model(s){
  const pf=s.p.pf||"none";
  const y=P0("llevat",s)+(pf==="poolish"?s.p.pfPct/100*1.5:pf==="biga"?s.p.pfPct/100*1.2:0);
  const E=1+Math.max(0,P0("sucre",s)+P0("mel",s)-5)*.04+P0("mantega",s)*.01+(P0("ou",s)+P0("rovell",s))*.003+P0("canyella",s)*.3;
  const FULL=3*Math.pow(y/2,-.6)*E;const share=.42;const ra=rate(s.p.Ta);const o={y,E,FULL,share,ra};
  if(!s.p.cold){o.bulk=share*FULL/ra;o.proof=(1-share)*FULL/rate(s.p.Tp);o.total=o.bulk+o.proof;}
  else{const H=s.p.fH,cool=Math.min(4,H),Tf=s.p.Tf;const p1=s.p.pre*ra/FULL;const p2=(cool*rate((s.p.Ta+Tf)/2)+Math.max(0,H-cool)*rate(Tf))/FULL;
    o.pre=s.p.pre;o.p=p1+p2;o.over=o.p>share+.15;o.under=o.p<share-.1;o.after=o.p<share?(share-o.p)*FULL/ra:0;
    o.proof=(1-share)*FULL/rate(s.p.Tp)+.75;o.total=o.pre+H+o.after+o.proof;}
  if(pf==="esponja"){const k=Math.max(.6,1-.12*s.p.pfH*rate(s.p.pfT));if(o.bulk!=null){o.total-=o.bulk*(1-k);o.bulk*=k;}else if(o.after){o.total-=o.after*(1-k);o.after*=k;}}
  else if(pf!=="none"){const yp=1.5*Math.pow(s.p.pfH*rate(s.p.pfT)/2.04,-1/.6)*PFY[pf];o.pfYraw=yp;o.pfY=Math.min(2,Math.max(.02,yp));}
  return o;
}
// horari: amb hora d'inici i d'enfornar es calculen el llevat i les hores de nevera
function fitSchedule(s,avail){
  const pf=s.p.pf&&s.p.pf!=="none",tS=Math.max(pf?s.p.pfH:0,s.p.tz?.75:0),A=avail-tS-.5;
  const out={avail,A,tS,status:"ok"};
  if(!(avail>0)){out.status="invalid";return out;}
  const cl=(y,patch)=>({n:s.n,doses:Object.assign({},s.doses,{llevat:y}),p:Object.assign({},s.p,patch)});
  const bis=(f,tgt,lo,hi)=>{for(let i=0;i<45;i++){const m=(lo+hi)/2;if(f(m)>tgt)lo=m;else hi=m;}return (lo+hi)/2;};
  const warm=y=>model(cl(y,{cold:false})).total;
  // amb nevera: les hores mínimes perquè el bloc estigui fet en sortir (mai menys de 4 h)
  const coldF=y=>{let lo=0,hi=96;for(let i=0;i<40;i++){const m=(lo+hi)/2,o=model(cl(y,{cold:true,fH:m}));if(o.p>=o.share)hi=m;else lo=m;}const fH=Math.max(4,hi);return {fH,total:model(cl(y,{cold:true,fH})).total};};
  const cold=u=>coldF(u).total,YMIN=.5,YMAX=6;let y;
  // nevera si hi ha temps i no cal passar del 4,5 % de llevat; si no, un sol dia
  const coldOK=A>=6&&cold(YMAX)<=A;
  out.mode=coldOK&&(A>=10||bis(cold,A,YMIN,YMAX)<=4.5)?"cold":"warm";
  if(A<=0){out.status="curt";y=YMAX;s.p.cold=false;}
  else if(out.mode==="warm"){
    if(warm(YMAX)>A){y=YMAX;out.status="curt";}else if(warm(YMIN)<A){y=YMIN;out.status="llarg";}else y=bis(warm,A,YMIN,YMAX);
    y=Math.round(y*10)/10;s.p.cold=false;s.p.tgt=Math.min(10,Math.max(2,A));
  }else{
    if(cold(YMIN)<A){y=YMIN;out.status="llarg";}else y=bis(cold,A,YMIN,YMAX);
    y=Math.round(y*10)/10;
    const tot=h=>model(cl(y,{cold:true,fH:h})).total;let lo=0,hi=120;for(let i=0;i<45;i++){const m=(lo+hi)/2;if(tot(m)>A)hi=m;else lo=m;}
    s.p.cold=true;s.p.fH=(lo+hi)/2;
  }
  s.doses.llevat=y;
  const o=model(s);out.y=y;out.bake=tS+.5+o.total;out.dev=out.bake-avail;out.o=o;
  return out;
}
function solve(s){
  const o=model(s);let FULLb;
  if(s.p.cold){const H=s.p.fH,cool=Math.min(4,H),Tf=s.p.Tf;FULLb=(s.p.pre*o.ra+cool*rate((s.p.Ta+Tf)/2)+Math.max(0,H-cool)*rate(Tf))/o.share/o.E;}
  else FULLb=s.p.tgt/(o.share/o.ra+(1-o.share)/rate(s.p.Tp))/o.E;
  let y=2*Math.pow(FULLb/3,-1/.6);let m="Llevat ajustat a l'horari";
  if(y<.5){y=.5;m="Horari molt llarg: llevat al mínim raonable";}if(y>6){y=6;m="Ni amb el màxim de llevat s'arriba a temps";}
  s.doses.llevat=Math.round(y*10)/10;return m;
}

// la safata mana: en canviar safata, gruix o nombre de coques, la farina s'ajusta perquè hi càpiga
function fitFlour(s){const [w,l]=TRAY[s.p.tray];const dens={f:.55,m:.75,g:.95}[s.p.thick];const sum=doughSum(s);
  const f=w*l*dens*s.p.pcs/(sum/100);s.n=Math.min(3000,Math.max(200,Math.round(f/10)*10));}
const clockAt=(s,h)=>{const d=new Date(s.start);d.setTime(d.getTime()+h*36e5);return d;};
const hhmm=d=>d.toLocaleTimeString("ca-ES",{hour:"2-digit",minute:"2-digit"});
const R={
  name:"Coca de brioix",lotTitle:"La pastada",calcTitle:"Massa, safata i temps",mixTitle:"Fórmula (% forner)",
  measure:{label:"Farina",unit:"g",min:200,max:3000,step:50,def:600,k:.01,base:500,
    hint:(s,C)=>`Massa ≈ <b class="num">${nf(C.dough,0)} g</b> · ${s.p.pcs} ${s.p.pcs>1?"coques":"coca"} de ≈ <b class="num">${nf(C.dough/s.p.pcs,0)} g</b>`},
  pct:true,perLabel:"% forner",totLabel:"Grams",
  fam:FAM,famOrd:FAMORD,ing:ING.map(a=>a[0]),req:["farina","sal","llevat","mantega","sucre"],derived:s=>s.end&&s.fit&&s.fit.status!=="invalid"?["farina","llevat"]:["farina"],derive:s=>{s.doses.farina=100;},noLevel:["fa","li"],famMax:{ar:3,co:4},
  amount:(x,v,s,K)=>x.id==="llevat"?v*K/YT[s.p.yt][0]:v*K,
  fmtTot:(x,a,s)=>{if(x.id==="llevat")return `${nf(a,1)} g <span class="eqh">${YT[s.p.yt][1]}</span>`;let t=a<10?nf(a,1)+" g":nf(Math.round(a),0)+" g";if(x.eq){const n=Math.max(.5,Math.round(a/x.eq[2]*2)/2);t+=` <span class="eqh">(≈${nf(n,1)} ${n===1?x.eq[0]:x.eq[1]})</span>`;}return t;},
  per:(x,v)=>x.id==="llevat"?`${nf(v,1)} % fresc`:nf(v,v<1?2:v<10?1:0)+" %",
  params:[
    {id:"pcs",label:"Nombre de coques",type:"number",min:1,max:8,step:1,def:2,noCustom:true,rerender:true,onSet:fitFlour},
    {id:"tray",label:"Safata",type:"select",def:"b",opts:[["a","30 × 20 cm"],["b","35 × 25 cm"],["c","40 × 30 cm (de forn)"],["d","45 × 35 cm"]],noCustom:true,onSet:fitFlour,hint:"La safata, el gruix i el nombre de coques fixen la farina: es recalcula tota la recepta."},
    {id:"thick",label:"Gruix de la coca",type:"select",def:"m",opts:[["f","Fina (cruixent)"],["m","Mitjana"],["g","Gruixuda (molt flonja)"]],onSet:fitFlour},
    {id:"tz",label:"Tangzhong amb llet (més flonja i dura més tendra)",type:"check",def:true,sec:"Flonjor"},
    {id:"pf",label:"Prefermentat",type:"select",def:"none",sec:"Prefermentat",opts:Object.entries(PF),onSet:(s,v)=>{if(PFDEF[v])Object.assign(s.p,PFDEF[v]);},
      hint:"L'esponja és ràpida i fa la massa més forta; el poolish i la biga es fan la nit abans i donen més gust i una molla que dura més tendra."},
    {id:"pfPct",label:"Farina al prefermentat",type:"range",min:10,max:40,step:5,def:25,fmt:v=>v+" %",show:s=>s.p.pf!=="none"},
    {id:"pfH",label:"Hores de prefermentat",type:"range",min:.5,max:24,step:.5,def:12,fmt:hf,show:s=>s.p.pf!=="none"},
    {id:"pfT",label:"Temperatura del prefermentat",type:"range",min:4,max:30,step:1,def:18,fmt:v=>v+" °C",show:s=>s.p.pf!=="none",hint:"Per sota de 8 °C és a la nevera: calen 2–3 vegades més hores."},
    {id:"tzPct",label:"Farina al tangzhong",type:"range",min:3,max:8,step:.5,def:5,fmt:v=>nf(v,1)+" %",show:s=>s.p.tz,hint:"Es cou amb 5 vegades el seu pes de llet fins a 65 °C."},
    {id:"yt",label:"Tipus de llevat",type:"select",def:"fresc",opts:[["fresc","Fresc (pastilla)"],["instant","Sec instantani (÷3)"],["actiu","Sec actiu (÷2)"]],noCustom:true},
    {id:"Ta",label:"Temperatura de la cuina",type:"range",min:16,max:30,step:1,def:22,fmt:v=>v+" °C",group:"tl"},
    {id:"Tp",label:"Temperatura de l'aprest",type:"range",min:20,max:30,step:1,def:26,fmt:v=>v+" °C",group:"tl",hint:"El forn apagat amb un bol d'aigua bullint fa ≈26–28 °C. No passis de 28: la mantega es fon."},
    {id:"cold",label:"Bloc a la nevera (recomanat: es forma millor)",type:"check",def:true,group:"tl",show:s=>!s.end},
    {id:"pre",label:"Bloc a temperatura ambient abans de la nevera",type:"range",min:0,max:2,step:.25,def:.75,fmt:hf,show:s=>s.p.cold,group:"tl"},
    {id:"fH",label:"Hores a la nevera",type:"range",min:6,max:48,step:1,def:12,fmt:v=>v+" h",show:s=>s.p.cold&&!s.end,group:"tl"},
    {id:"Tf",label:"Temperatura de la nevera",type:"range",min:2,max:8,step:1,def:4,fmt:v=>v+" °C",show:s=>s.p.cold,group:"tl"},
    {id:"tgt",label:"Vull que la fermentació duri",type:"range",min:2,max:10,step:.5,def:4,fmt:hf,show:s=>!s.p.cold&&!s.end,group:"tl",noCustom:true}
  ],
  actions:[{id:"solve",label:"Ajusta el llevat a aquest horari",group:"tl",show:s=>!s.end,run:s=>solve(s)},
    {id:"fit",label:"Torna a ajustar la farina a la safata",run:s=>{fitFlour(s);return "Farina ajustada a "+s.n+" g";}}],
  dims:[["mant","Mantegós"],["dol","Dolç"],["ou","Ou"],["arom","Aromàtic"],["esp","Especiat"],["cru","Cruixent"]],dimMax:10,
  flavExtra:(s,C,F)=>{if(s.p.tz)F.mant+=1;},
  calc:s=>{
    const F=s.n,o=model(s),sum=doughSum(s),dough=F*sum/100;const [w,l]=TRAY[s.p.tray];const area=w*l;
    const dens={f:.55,m:.75,g:.95}[s.p.thick];const ideal=area*dens;const per=dough/s.p.pcs;
    const C={m:o,sum,dough,area,ideal,per};const rows=[];
    rows.push(["§","Massa"]);
    rows.push(["Hidratació efectiva",nf(hyd(s),1)+" %",true]);
    rows.push(["Greix sobre farina",nf(fat(s),0)+" %"]);
    rows.push(["Massa total",nf(dough,0)+" g"]);
    rows.push(["Llevat "+YT[s.p.yt][1],nf(P0("llevat",s)*F/100/YT[s.p.yt][0],1)+" g"]);
    rows.push(["§","Safata"]);
    rows.push(["Massa per coca",nf(per,0)+" g",true]);
    rows.push(["Ideal per a aquesta safata",nf(ideal,0)+" g"]);
    rows.push(["Gruix aproximat en cru",nf(per/area/.9*10,0)+" mm"]);
    if(s.p.tz){const tf=F*s.p.tzPct/100;C.tz=[tf,tf*5];rows.push(["§","Tangzhong"]);rows.push(["Farina",nf(tf,0)+" g"]);rows.push(["Llet (de la fórmula)",nf(tf*5,0)+" g",true]);}
    C.pfYg=0;
    if(s.p.pf&&s.p.pf!=="none"){const pff=F*s.p.pfPct/100,liq=pff*PFL[s.p.pf];
      const lletT=F*P0("llet",s)/100-(C.tz?C.tz[1]:0),aiguaT=F*P0("aigua",s)/100;
      const ouT=F*P0("ou",s)/100;
      const ll=Math.min(liq,Math.max(0,lletT)),ai=Math.min(liq-ll,aiguaT),ou=Math.min(liq-ll-ai,ouT),falta=liq-ll-ai-ou;
      const esp=s.p.pf==="esponja",yg=esp?0:pff*o.pfY/100/YT[s.p.yt][0];C.pfYg=yg;C.pf={f:pff,ll,ai,ou,falta,y:yg,esp,yAll:P0("llevat",s)*F/100/YT[s.p.yt][0]};
      rows.push(["§",pfNom(s)]);rows.push(["Farina",nf(pff,0)+" g"]);
      if(ll>0)rows.push(["Llet (de la fórmula)",nf(ll,0)+" g"]);if(ai>0)rows.push(["Aigua (de la fórmula)",nf(ai,0)+" g"]);if(ou>0)rows.push(["Ou batut (de la fórmula)",nf(ou,0)+" g"]);
      if(esp)rows.push([`Tot el llevat ${YT[s.p.yt][1]} de la fórmula`,nf(C.pf.yAll,1)+" g",true]);
      else rows.push([`Llevat ${YT[s.p.yt][1]} (a més del de la massa)`,(yg<.3?nf(yg,2):nf(yg,1))+" g",true]);
      rows.push(["Maduració",`${hf(s.p.pfH)} a ${s.p.pfT} °C`]);}
    rows.push(["§","Temps (estimació)"]);
    if(!s.p.cold){rows.push(["Bloc a "+s.p.Ta+" °C",hf(o.bulk),true]);rows.push(["Aprest a "+s.p.Tp+" °C",hf(o.proof),true]);rows.push(["Total de pastar a forn",hf(o.total)]);}
    else{rows.push(["Bloc abans de la nevera",hf(o.pre)]);rows.push(["Nevera",`${hf(s.p.fH)} a ${s.p.Tf} °C`,!!s.end]);rows.push(["Bloc fet en sortir",nf(Math.min(o.p/o.share,9)*100,0)+" %",o.over||o.under]);
      if(o.after>.1)rows.push(["Bloc que falta, a temperatura ambient",hf(o.after),true]);rows.push(["Aprest a "+s.p.Tp+" °C (massa freda)",hf(o.proof),true]);rows.push(["Total",hf(o.total)]);}
    const Tl=Math.min(30,Math.max(1,3*24-2*s.p.Ta-16));rows.push(["Llet a",nf(Tl,0)+" °C"]);
    const mm=per/area/.9*10;const min=Math.round(12+mm*.6);C.oven={T:185,min,t:`185 °C, ${min}–${min+4} min`};
    rows.push(["Forn",C.oven.t]);
    C.rows=rows;
    C.note=`Model: llevat fresc ${nf(o.y,1)} %; el sucre i la mantega l'alenteixen ×${nf(o.E,2)}. L'aprest acaba quan la massa ha doblat i, en tocar-la, l'empremta torna a pujar a poc a poc.`;
    C.summary=`${nf(dough,0)} g de massa · ${s.p.pcs} × ${nf(per,0)} g en safata ${w}×${l} · mantega ${nf(P0("mantega",s),0)}% · ${s.p.pf&&s.p.pf!=="none"?pfNom(s).toLowerCase()+" "+s.p.pfPct+"% · ":""}${s.p.cold?"bloc en fred "+hf(s.p.fH):"fermentació "+hf(o.total)} · ${C.oven.t}`;
    return C;
  },
  rec:s=>({title:"Farina recomanada",main:"Farina de força W 300–350 (Manitoba o «gran fuerza»)",sub:"12,5–14% de proteïna",why:"Amb un 30–45% de mantega i molt sucre, només un gluten fort fa la xarxa que reté el gas i dona la molla filosa i flonja."}),
  warn:(s,C)=>{
    const w=[];const o=C.m;const fi=s.fit;const h=hyd(s),rh=54+(s.p.tz?s.p.tzPct*1.2:0);
    if(C.pf){if(C.pf.ou>0)w.push(["info",`${pfNom(s)} amb ou: no hi ha prou llet, i per això hi van ${nf(C.pf.ou,0)} g de l'ou batut. Funciona bé en un brioix.`]);if(C.pf.falta>1)w.push(["bad",`${pfNom(s)}: necessita ${nf(C.pf.falta,0)} g més de líquid del que hi ha a la fórmula${s.p.tz?" (el tangzhong ja se'n queda una part)":""}. Puja la llet, baixa el % de prefermentat o treu el tangzhong.`]);
      if(o.pfYraw!=null&&o.pfYraw<.02)w.push(["warn",`${pfNom(s)} massa llarg per a ${s.p.pfT} °C: necessitaria menys llevat del que es pot pesar. Fes-lo a la nevera o escurça les hores.`]);
      if(o.pfYraw!=null&&o.pfYraw>2)w.push(["warn",`${pfNom(s)} massa curt per a ${s.p.pfT} °C: no madurarà. Allarga'l o fes-lo més calent.`]);
      if(s.p.pf==="esponja"&&s.p.pfH>3)w.push(["info","Una esponja de més de 3 h ja és un poolish: tria «Poolish de llet» i el càlcul del llevat serà més precís."]);
      if(s.p.pf!=="esponja"&&s.p.pfT>22&&s.p.pfH>10)w.push(["warn","Una nit a més de 22 °C: la llet es pot agrir. Fes-lo més fresc o a la nevera."]);
      if(s.p.pf!=="esponja"&&s.p.cold)w.push(["info","Prefermentat i nit a la nevera alhora: és molta maduració. Funciona, però la coca serà més àcida; amb un dels dos n'hi ha prou."]);}
    if(h>rh+8)w.push(["warn",`Hidratació efectiva ${nf(h,0)}%: massa molt tova i enganxosa. Per a brioix va bé ${nf(rh-4,0)}–${nf(rh+5,0)}%.`]);
    if(h<rh-6)w.push(["warn",`Hidratació efectiva ${nf(h,0)}%: queda dur i sec. Puja una mica la llet o l'ou.`]);
    if(P0("mantega",s)>50)w.push(["warn","Més del 50% de mantega: cal molt de domini i la massa es greixa. Per a una coca flonja, 30–40% és el punt."]);
    if(P0("mantega",s)<20)w.push(["info","Menys del 20% de mantega: és més un pa de llet que un brioix."]);
    if(P0("sucre",s)+P0("mel",s)>20)w.push(["warn","Més del 20% de sucre: el llevat pateix. Fes servir llevat sec osmotolerant o puja la dosi un 30%."]);
    if(P0("ou",s)+P0("rovell",s)>55)w.push(["warn","Molt ou: gust d'ou i molla gomosa. Substitueix part de l'ou per rovells o llet."]);
    if(P0("ou",s)+P0("rovell",s)<15)w.push(["info","Poc ou: la coca quedarà menys groga i menys aromàtica."]);
    if(s.p.Tp>28)w.push(["bad","Aprest per sobre de 28 °C: la mantega es fon i la massa s'aplana i greixa."]);
    if(s.p.Ta>25&&!s.p.cold)w.push(["warn","Cuina calenta: pasta amb llet de la nevera i, si cal, posa el bol 15 min a la nevera abans d'afegir la mantega."]);
    if(s.p.cold){if(o.over)w.push(["bad",`La massa surt de la nevera passada (${nf(o.p/o.share*100,0)}% del bloc): baixa el llevat o prova «Ajusta el llevat a aquest horari».`]);
      if(o.under)w.push(["info",`En sortir de la nevera duu el ${nf(o.p/o.share*100,0)}% del bloc: no passa res, l'aprest ho compensa (${hf(o.after)} més).`]);}
    else w.push(["info","Sense nevera la massa és tova i enganxosa de formar. Una nit al fred la fa dòcil i més gustosa."]);
    const r=C.per/C.ideal;if(r>1.25)w.push(["warn",`Massa massa gruixuda per a la safata (${nf(C.per,0)} g de ≈${nf(C.ideal,0)}): quedarà crua al mig. Fes més coques o una safata més gran.`]);
    if(r<.75)w.push(["warn",`Poca massa per a la safata (${nf(C.per,0)} g de ≈${nf(C.ideal,0)}): quedarà fina i seca.`]);
    if(P0("crema",s)&&P0("cabell",s))w.push(["info","Crema i cabell d'àngel alhora: molt dolça. Si les combines, baixa el sucre de la massa al 12%."]);
    if(P0("crema",s))w.push(["info","Crema pastissera freda i ben cuita (que bulli 1 min): posa-la amb mànega just abans d'enfornar."]);
    if(P0("pinyons",s))w.push(["info","Remulla els pinyons 10 min en aigua: així no es cremen al forn."]);
    if(P0("sucrecob",s))w.push(["info","El sucre de sobre, mullat amb unes gotes d'aigua o d'anís: fa la crosta cruixent típica."]);
    if(P0("canyella",s)>.5)w.push(["warn","Molta canyella dins la massa frena el llevat. Millor posa-la per sobre."]);
    if(P0("azahar",s)>2)w.push(["warn","La flor de taronger, per sobre del 2%, recorda el sabó."]);
    if(P0("anis",s)&&P0("cardamom",s))w.push(["info","Anís i cardamom competeixen: tria'n un."]);
    if(P0("lletpols",s)>5)w.push(["info","Molta llet en pols enfosqueix molt la crosta: baixa 5 °C el forn."]);
    if(s.start){const o2=C.m,pfx=s.p.pf&&s.p.pf!=="none",t0=Math.max(pfx?s.p.pfH:0,s.p.tz?.75:0)+.5;
      const tf=s.p.cold?t0+s.p.pre+s.p.fH:t0+o2.bulk,d=clockAt(s,tf),hh=d.getHours()+d.getMinutes()/60;
      if(isFinite(hh)&&(hh>=23.5||hh<5.5))w.push(["warn",`Amb aquest horari has de ${s.p.cold?"treure la massa de la nevera i formar la coca":"formar la coca"} a les ${hhmm(d)}, de nit. Si no et va bé, mou l'hora d'inici o la d'enfornar.`]);}
    if(fi&&fi.status==="curt")w.push(["bad",`No hi ha temps: amb el màxim de llevat (6 %) necessites ${hf(fi.bake)} des de l'inici fins al forn i en tens ${hf(fi.avail)}. Enforna més tard o comença abans.`]);
    if(fi&&fi.status==="llarg")w.push(["warn",`Horari massa llarg per a una sola fermentació: amb el mínim de llevat (0,5 %) la massa es passaria. Comença més tard, o fes un poolish o una biga.`]);
    if(fi&&fi.status==="ok"&&fi.y>=4.5)w.push(["info",`Per arribar a l'hora cal molt llevat (${nf(fi.y,1)} %): la coca tindrà gust de llevat. Si pots, comença abans.`]);
    if(fi&&fi.status==="ok"&&fi.y<=.8)w.push(["info",`Amb tan poc llevat (${nf(fi.y,1)} %) cal una balança de precisió (0,1 g) o diluir-lo en aigua; amb un poolish seria més fàcil.`]);
    if(fi&&fi.status==="ok"&&Math.abs(fi.dev)>.17)w.push(["info",`L'arrodoniment del llevat fa que enfornis uns ${Math.round(Math.abs(fi.dev)*60)} min ${fi.dev>0?"més tard":"abans"} de l'hora demanada.`]);
    if(fi&&fi.mode==="warm"&&fi.status==="ok")w.push(["info","Amb menys de 8 h entre l'inici i el forn no val la pena la nevera: es fa en un sol dia i la massa és més tova de formar."]);
    w.push(["info","Afegeix la mantega freda però mal·leable, a daus, quan la massa ja faci vel. La massa no ha de passar de 26 °C."]);
    return w;
  },
  tl:{mode:"h",startLabel:"Comences (dia i hora)",defTime:"18:00",endLabel:"Vull enfornar a (opcional)",endPresets:["07:00","10:00"],fit:fitSchedule,
    fitNote:s=>{const f=s.fit;if(!s.end)return "Posa l'hora d'enfornar i la calculadora tria el llevat i les hores de nevera perquè hi arribis.";
      if(!f||f.status==="invalid")return "L'hora d'enfornar ha de ser posterior a la d'inici.";
      const g=s.n*s.doses.llevat/100/YT[s.p.yt][0];
      return `Calculat per al teu horari: llevat ${nf(s.doses.llevat,1)} % (${g<10?nf(g,1):nf(Math.round(g),0)} g ${YT[s.p.yt][1]})`+(f.mode==="cold"?` i ${hf(s.p.fH)} de nevera a ${s.p.Tf} °C.`:`, sense nevera (bloc i aprest d'una sola tirada).`);}},
  timeline:(s,C)=>{
    const o=C.m;const ev=[];let t=0;
    if(C.pf){const p=C.pf;const liq=[p.ll>0?nf(p.ll,0)+" g de llet":"",p.ai>0?nf(p.ai,0)+" g d'aigua":"",p.ou>0?nf(p.ou,0)+" g d'ou batut":""].filter(Boolean).join(", ");
      ev.push([0,`${pfNom(s)}: barreja ${nf(p.f,0)} g de farina, ${liq} i ${p.esp?"tot el llevat ("+nf(p.yAll,1)+" g)":nf(C.pfYg,C.pfYg<.3?2:1)+" g de llevat"}. Tapa-ho a ${s.p.pfT} °C${p.esp?" fins que faci bombolles i dobli":""}.`]);t=s.p.pfH;}
    if(s.p.tz&&C.tz){ev.push([Math.max(0,t-.75),`Tangzhong: cou ${nf(C.tz[0],0)} g de farina amb ${nf(C.tz[1],0)} g de llet fins que espesseixi (65 °C). Refreda'l tapat.`]);t=Math.max(t,.75);}
    ev.push([t,`${C.pf?"Pasta "+pfArt[s.p.pf]+" amb la resta, ":"Pasta-ho tot "}menys la mantega (llet a ${C.rows.find(r=>r[0]==="Llet a")[1]}), 8–10 min fins que faci vel.`]);
    ev.push([t+.25,"Afegeix la mantega a daus en 3 tandes; pasta fins que la massa sigui llisa, brillant i desenganxi del bol."]);
    const t0=t+.5;
    if(!s.p.cold){const tb=t0+o.bulk;ev.push([tb,"Desgasifica, divideix i estira cada coca a la safata amb paper. Si s'encongeix, deixa-la reposar 10 min i torna-hi."]);
      const te=tb+o.proof;ev.push([te-.5,"Encén el forn a 185 °C. Pinta amb ou i posa-hi la coberta."]);ev.push([te,`Al forn: ${C.oven.t}. Si es daura massa, tapa-la amb paper.`]);ev.push([te+C.oven.min/60,"Treu-la i deixa-la refredar a la safata 10 min."]);}
    else{const tin=t0+s.p.pre;ev.push([tin,"Aplana la massa en un recipient tapat i a la nevera."]);const tout=tin+s.p.fH;
      ev.push([tout,"Treu la massa freda, divideix i estira cada coca a la safata (en fred s'estira fàcil)."]);
      const te=tout+o.after+o.proof;ev.push([Math.max(tout+.25,te-.5),"Encén el forn a 185 °C. Pinta amb ou i posa-hi la coberta."]);ev.push([te,`Al forn: ${C.oven.t}.`]);ev.push([te+C.oven.min/60,"Treu-la i deixa-la refredar 10 min a la safata."]);}
    return {ev,tail:[["Conservació","2–3 dies tapada amb film. Es congela a trossos; descongelada, 3 min al forn."]]};
  },
  shopExtra:(s,C)=>C.pf&&C.pfYg>0?[{h:"Súper",items:[[`Llevat per al prefermentat (${YT[s.p.yt][1]})`,(C.pfYg<.3?nf(C.pfYg,2):nf(C.pfYg,1))+" g"]]}]:[],
  phases:(s,C)=>{
    const F=s.n,g=id=>F*P0(id,s)/100,yt=YT[s.p.yt],NOM=Object.fromEntries(ING.map(a=>[a[0],a[2]]));
    const fq=v=>(v<10?nf(v,1):nf(Math.round(v),0))+" g",ous=v=>v>=25?` (≈${nf(Math.max(.5,Math.round(v/50*2)/2),1)} ${v<75?"ou":"ous"})`:"";
    const yAll=P0("llevat",s)*F/100/yt[0],pf=C.pf,tz=C.tz,out=[];
    let farina=F,llet=g("llet"),aigua=g("aigua"),ou=g("ou");
    if(pf){const it=[["Farina de força",fq(pf.f)]];if(pf.ll>0)it.push(["Llet",fq(pf.ll)]);if(pf.ai>0)it.push(["Aigua",fq(pf.ai)]);if(pf.ou>0)it.push(["Ou batut",fq(pf.ou)]);
      it.push([`Llevat ${yt[1]}`,pf.esp?fq(yAll):(C.pfYg<.3?nf(C.pfYg,2):nf(C.pfYg,1))+" g"]);
      out.push({t:pfNom(s),quan:pf.esp?`${hf(s.p.pfH)} abans de pastar, a ${s.p.pfT} °C`:`La nit abans: ${hf(s.p.pfH)} a ${s.p.pfT} °C`,items:it});
      farina-=pf.f;llet-=pf.ll;aigua-=pf.ai;ou-=pf.ou;}
    if(tz){out.push({t:"Tangzhong",quan:"Cou-ho remenant fins a 65 °C (espesseix) i deixa-ho refredar tapat",items:[["Farina de força",fq(tz[0])],["Llet",fq(tz[1])]]});farina-=tz[0];llet-=tz[1];}
    const m=[];
    if(pf)m.push([`${pfNom(s)} (tot el de la fase 1)`,"✓"]);
    if(tz)m.push([`Tangzhong (tot el de la fase ${pf?2:1})`,"✓"]);
    m.push(["Farina de força",fq(Math.max(0,farina))]);
    if(llet>.5)m.push(["Llet",fq(llet)]);if(aigua>.5)m.push(["Aigua",fq(aigua)]);if(ou>.5)m.push(["Ou batut",fq(ou)+ous(ou)]);
    for(const id of ["rovell","nata","sucre","mel","lletpols","sal","llimona","taronja","azahar","vainilla","anis","canyella","cardamom"])if(P0(id,s)>0)m.push([NOM[id],fq(g(id))]);
    if(!pf||!pf.esp)m.push([`Llevat ${yt[1]}`,fq(yAll)]);
    out.push({t:"Massa",quan:"Pasta-ho tot menys la mantega, 8–10 min, fins que faci vel",items:m});
    out.push({t:"Mantega",quan:"Al final, a daus i en 3 tandes",items:[["Mantega freda però mal·leable",fq(g("mantega"))]]});
    const cb=COB.filter(id=>P0(id,s)>0).map(id=>[NOM[id],fq(g(id))]);
    if(cb.length)out.push({t:"Coberta",quan:"Just abans d'enfornar",items:cb});
    return out;
  },
  loadNote:(s,C)=>`hidratació efectiva ${nf(hyd(s),0)} % · ${nf(C.dough,0)} g`,
  pdfTaste:["Crosta","Molla","Flonjor","Gust"],
  how:["Tots els ingredients freds de la nevera excepte la mantega, que ha de ser freda però que es doblegui sense trencar-se.","Pasta primer sense la mantega fins que la massa faci vel; després incorpora-la a poc a poc. Amb amassadora, velocitat mitjana.","Si la massa es greixa o s'escalfa per sobre de 26 °C, posa-la 15 min a la nevera i continua.","Per estirar-la, unta't les mans amb oli; fes els forats típics amb els dits abans de posar-hi la coberta.","Forn a 185 °C, a mitja alçada. És cuita quan és ben daurada per sota i fa 92 °C a dins."],
  def:"classica",
  profiles:{
    classica:{name:"Clàssica amb sucre i pinyons",desc:"Mantega 35%, nevera 12 h, crosta de sucre",d:{farina:100,llet:30,ou:30,rovell:6,mantega:35,sucre:16,sal:1.8,llevat:3,llimona:.6,sucrecob:8,pinyons:6,pintar:5},p:{cold:true,fH:12,pre:.75}},
    nuvol:{name:"Núvol (extra flonja)",desc:"Tangzhong 6%, nata i llet en pols",d:{farina:100,llet:30,nata:10,ou:25,rovell:8,mantega:30,sucre:15,lletpols:4,sal:1.8,llevat:3.2,vainilla:.6,perlat:6,pintar:5},p:{tz:true,tzPct:6,cold:true,fH:12}},
    crema:{name:"De crema",desc:"Línies de crema pastissera i ametlla",d:{farina:100,llet:30,ou:30,mantega:30,sucre:14,sal:1.8,llevat:3.2,llimona:.6,crema:35,ametlla:6,pintar:5},p:{cold:true,fH:12}},
    santjoan:{name:"Sant Joan",desc:"Anís, fruita confitada i pinyons",d:{farina:100,llet:25,ou:35,mantega:35,sucre:18,sal:1.8,llevat:3.5,llimona:.6,anis:3,crema:20,fruita:15,pinyons:6,sucrecob:6,pintar:5},p:{cold:true,fH:12}},
    poolish:{name:"De poolish (nit abans)",desc:"Poolish de llet 25%, sense nevera: més gust i dura més tendra",d:{farina:100,llet:32,ou:30,rovell:6,mantega:35,sucre:16,sal:1.8,llevat:1.8,llimona:.6,sucrecob:8,pinyons:6,pintar:5},p:{pf:"poolish",pfPct:25,pfH:12,pfT:18,cold:false,tz:false,tgt:4}},
    rapida:{name:"Del mateix dia",desc:"Sense nevera, en ≈4 h",d:{farina:100,llet:30,ou:30,mantega:32,sucre:15,sal:1.8,llevat:4.5,llimona:.6,sucrecob:8,pinyons:6,pintar:5},p:{cold:false,tz:true,tzPct:5,tgt:4}}
  }
};
window.PAGE={key:"coca-brioix",title:"Coca de brioix",titleShort:"COCA DE BRIOIX",where:{S:"Súper",B:"Botiga de pastisseria",C:"De casa"},ing:ING,tabOrd:["coca"],recipes:{coca:R},
  pdf:{INK:[34,28,22],MUT:[91,81,70],ACC:[163,64,26],LN:[226,216,202],BAR:[208,138,60],RED:[168,37,27]}};
})();
