// ===== Torrons: torró de crema i torró de xocolata cruixent =====
(function(){
const nf=(n,d)=>(isFinite(n)?n:0).toLocaleString("ca-ES",{maximumFractionDigits:d,minimumFractionDigits:0});
const ING=[
 // Torró de crema
 ["sucre","ba","Sucre","","","Es pica a sucre glas i es cuina amb els rovells: lliga la massa","g",100,400,10,200,"S",{dol:4}],
 ["rovell","ba","Rovells d'ou","","","Aporten cos i color; amb la cocció queden pasteuritzats","g",40,200,20,100,"S",{dol:1,crem:3},"lin",["rovell","rovells",20]],
 ["ametlla","fs","Ametlla","","Prunus dulcis","La base: el gust del torró","g",100,500,10,250,"S",{fru:4,cru:2}],
 ["avellana","fs","Avellana torrada","","Corylus avellana","Més aroma, una mica més tova","g",0,250,10,0,"S",{fru:3,cru:1}],
 ["pistatxo","fs","Festuc (pistatxo)","","Pistacia vera","Color verd i un punt de sal","g",0,150,10,0,"S",{fru:3}],
 ["aigua","ba","Aigua","","","Per fer l'almívar de la gema","g",0,100,5,0,"S",{}],
 ["llet","ba","Llet","","","Suavitza una mica la massa","g",0,100,5,0,"S",{crem:1}],
 ["canyella","ar","Canyella en pols","","Cinnamomum verum","Càlida; poca, que amarga","g",0,3,.25,1,"S",{arom:4}],
 ["llimona","ar","Pell de llimona","","Citrus × limon","Cítric fresc; sense la part blanca","g",0,10,1,3,"C",{arom:4}],
 ["taronja","ar","Pell de taronja","","Citrus × sinensis","Cítric dolç","g",0,10,1,0,"C",{arom:3}],
 ["vainilla","ar","Extracte de vainilla","","Vanilla planifolia","Redona i dolça","g",0,5,.5,0,"S",{arom:2,dol:1}],
 ["licor","ar","Conyac o ratafia","","","Aroma de torró de tota la vida; afluixa la massa","g",0,25,5,0,"S",{arom:3}],
 ["sucrecremat","co","Sucre per cremar","","","Capa fina de sucre caramel·litzada amb el bufador","g",0,60,5,0,"S",{dol:2}],
 ["xocban","co","Xocolata negra per banyar","","Theobroma cacao","Capa fina per sobre un cop fred","g",0,150,10,0,"S",{xoc:4,dol:1}],
 // Torró de xocolata cruixent
 ["llard","gr","Llard de porc","","","Fa el torró cruixent i fàcil de tallar","g",0,150,10,0,"S",{}],
 ["mcacau","gr","Mantega de cacau","","Theobroma cacao","Dona fermesa i brillantor","g",0,150,10,0,"S",{xoc:1}],
 ["xllet","xo","Xocolata amb llet","","Theobroma cacao","Suau i cremosa: la de tota la vida","g",0,400,10,150,"S",{xoc:3,dol:3}],
 ["xneg","xo","Xocolata negra (60–70%)","","Theobroma cacao","Més intensa i menys dolça","g",0,400,10,0,"S",{xoc:4,dol:1}],
 ["xblanca","xo","Xocolata blanca","","Theobroma cacao","Molt dolça; combina amb coco o fruits secs","g",0,400,10,0,"S",{xoc:1,dol:4}],
 ["crisp","cr","Crispies (arròs inflat)","","Oryza sativa","Donen el cruixent","g",20,150,5,60,"S",{cru:4}],
 ["ametllat","cr","Ametlla torrada trossejada","","Prunus dulcis","Més cruixent i gust de torró","g",0,100,5,0,"S",{fru:3,cru:2}],
 ["avellanat","cr","Avellana torrada trossejada","","Corylus avellana","Aroma de gianduia","g",0,100,5,0,"S",{fru:3,cru:2}],
 ["galeta","cr","Galeta trossejada","","","Cruixent i mantegós","g",0,100,5,0,"S",{cru:3,dol:1}],
 ["coco","cr","Coco ratllat","","Cocos nucifera","Aroma tropical","g",0,50,5,0,"S",{fru:1}],
 ["kikos","cr","Kikos (cacauets arrebossats)","","Arachis hypogaea","Cruixents i salats","g",0,100,5,0,"S",{cru:3}],
 ["sal","cr","Sal en escates","","","Un pessic realça la xocolata","g",0,2,.25,0,"S",{dol:-1}]
];
const FAM={ba:"Base de la crema",fs:"Fruits secs",ar:"Aromes",co:"Cobertura",xo:"Xocolata",cr:"Cruixent i extres",gr:"Greixos"};
const DIMS=[["dol","Dolç"],["fru","Fruita seca"],["xoc","Xocolata"],["cru","Cruixent"],["arom","Aromàtic"],["crem","Cremós"]];
const P0=(id,s)=>s.doses[id]||0;
const tot=(s,ids)=>ids.reduce((t,id)=>t+P0(id,s),0);
// motlles: [àrea cm², nom]
const PAN={r20:[Math.PI*100,"Rodó de 20 cm"],r18:[Math.PI*81,"Rodó de 18 cm"],a:[20*10,"Rectangle 20 × 10 cm"],b:[25*11,"Rectangle 25 × 11 cm (plum-cake)"],c:[30*20,"Safata 30 × 20 cm"]};
const PANOPT=Object.entries(PAN).map(([k,v])=>[k,v[1]]);
const CREMA=["sucre","rovell","aigua","llet","ametlla","avellana","pistatxo","canyella","llimona","taronja","vainilla","licor","sucrecremat","xocban"];
const XOCO=["xllet","xneg","xblanca","llard","mcacau","crisp","ametllat","avellanat","galeta","kikos","coco","taronja","sal"];
const fmtTot=(x,a)=>{let t=(a<10?nf(a,1):nf(Math.round(a),0))+" g";if(x.id==="rovell"){const n=Math.max(1,Math.round(a/20));t+=` <span class="eqh">(≈${n} ${n===1?"rovell":"rovells"})</span>`;}return t;};

const crema={
  name:"Torró de crema",lotTitle:"El torró",calcTitle:"Pes, motlle i cocció",mixTitle:"Ingredients",
  measure:{label:"Receptes",unit:"× recepta",min:.5,max:4,step:.5,def:1,k:1,base:1,
    hint:(s,C)=>`Torró ≈ <b class="num">${nf(C.w,0)} g</b> · gruix <b class="num">${nf(C.h,1)} cm</b> al motlle`},
  perLabel:"Per recepta",totLabel:"Total",
  per:(x,v)=>`${nf(v,v<10?1:0)} g`,fmtTot,
  fam:FAM,famOrd:["ba","fs","ar","co"],ing:CREMA,req:["sucre","rovell","ametlla"],noLevel:["ba","fs","ar","co"],famMax:{ar:4,fs:3},
  params:[
    {id:"pan",label:"Motlle",type:"select",def:"a",opts:PANOPT,noCustom:true},
    {id:"tec",label:"Tècnica",type:"select",def:"dir",opts:[["dir","Directe: sucre picat + rovells"],["alm","Almívar sobre els rovells"]]},
    {id:"forma",label:"Ametlla",type:"select",def:"sen",opts:[["sen","Torrada, sencera o trossejada"],["pic","Crua picada"],["mol","Crua mòlta"]]},
    {id:"met",label:"Cocció",type:"select",def:"tmx",opts:[["tmx","Thermomix (vel. 3)"],["bm","Al bany maria remenant"]]},
    {id:"temp",label:"Temperatura de cocció",type:"range",min:75,max:95,step:5,def:90,fmt:v=>v+" °C"},
    {id:"min",label:"Minuts de cocció",type:"range",min:1,max:8,step:1,def:3,fmt:v=>v+" min"},
    {id:"fred",label:"Repòs a la nevera",type:"range",min:6,max:120,step:6,def:12,fmt:v=>v<48?v+" h":nf(v/24,1)+" dies"}
  ],
  actions:[{id:"fit",label:"Ajusta les quantitats al motlle (≈2 cm)",run:(s,C)=>{const w1=C.w/s.n;const k=PAN[s.p.pan][0]*2*1.1/w1;s.n=Math.max(.5,Math.min(4,Math.round(k*2)/2));return `Ara són ${nf(s.n,1)} receptes`;}}],
  dims:DIMS,dimMax:10,
  calc:s=>{
    const A=PAN[s.p.pan][0];const w=tot(s,CREMA)*s.n*.97;const h=w/(A*1.1);
    const alm=P0("ametlla",s)+P0("avellana",s)+P0("pistatxo",s);
    const C={w,h,A,alm};
    C.rows=[["§","Torró"],["Pes del torró",nf(w,0)+" g",true],["Gruix al motlle",nf(h,1)+" cm",h<1.2||h>3.2],
      ["Fruits secs / sucre",nf(alm/Math.max(1,P0("sucre",s)),2)],["Rovells per 100 g de fruits secs",nf(P0("rovell",s)/Math.max(1,alm)*100,0)+" g"],
      ["§","Cocció"],["Temperatura",s.p.temp+" °C",true],["Temps",s.p.min+" min",true],["Mètode",(s.p.tec==="alm"?"Almívar · ":"Directe · ")+(s.p.met==="tmx"?"Thermomix, vel. 3":"bany maria, remenant")],
      ["§","Motlle"],["Motlle",PAN[s.p.pan][1]],["Superfície",nf(A,0)+" cm²"],
      ["Repòs a la nevera",s.p.fred<48?s.p.fred+" h":nf(s.p.fred/24,1)+" dies",true]];
    C.note="El pes és una estimació: la cocció evapora un 3%. El gruix suposa una densitat d'1,1 g/cm³.";
    C.summary=`${nf(w,0)} g de torró · ${PAN[s.p.pan][1].toLowerCase()} (${nf(h,1)} cm) · cocció ${s.p.temp} °C ${s.p.min} min · nevera ${s.p.fred<48?s.p.fred+" h":nf(s.p.fred/24,1)+" dies"}`;
    return C;},
  warn:(s,C)=>{const w=[];const alm=C.alm,su=P0("sucre",s),ro=P0("rovell",s);
    if(su/Math.max(1,alm)<.5)w.push(["warn","Poc sucre per als fruits secs: el torró queda sec i es desfà en tallar-lo."]);
    if(su/Math.max(1,alm)>1.1)w.push(["warn","Molt sucre respecte als fruits secs: torró massa dolç i tou."]);
    if(ro/Math.max(1,alm)*100<(s.p.tec==="alm"?20:30))w.push(["warn","Pocs rovells: la massa no lligarà i quedarà desfeta."]);
    if(ro/Math.max(1,alm)*100>65)w.push(["warn","Molts rovells: el torró queda tou i amb gust d'ou."]);
    if(s.p.temp<80)w.push(["bad","Per sota de 80 °C els rovells no queden ben pasteuritzats. Puja la temperatura o allarga la cocció."]);
    if(s.p.temp>=95)w.push(["warn","A 95 °C els rovells es poden tallar i fer grumolls: remena sense parar."]);
    if(s.p.temp>=80&&s.p.min<2)w.push(["warn","Només 1 minut: la massa no s'espesseix. Calen 2–4 minuts."]);
    if(P0("canyella",s)>2)w.push(["warn","Més de 2 g de canyella amarga."]);
    if(P0("licor",s)>15)w.push(["info","Molt licor afluixa la massa: afegeix-hi 1–2 min de cocció."]);
    if(C.h<1.2)w.push(["warn",`Gruix de ${nf(C.h,1)} cm: massa prim per a un torró. Usa «Ajusta les quantitats al motlle» o un motlle més petit.`]);
    if(C.h>3.2)w.push(["warn",`Gruix de ${nf(C.h,1)} cm: massa gruixut per tallar-lo bé. Usa un motlle més gran o fes menys.`]);
    if(s.p.tec==="alm"&&P0("aigua",s)<=0)w.push(["warn","Amb la tècnica de l'almívar cal aigua (≈1/3 del pes del sucre)."]);
    if(s.p.forma==="mol"&&s.p.tec==="dir"&&P0("rovell",s)/Math.max(1,alm)*100>50)w.push(["info","Amb ametlla mòlta la massa és més seca: no passis dels 45 g de rovells per 100 g d'ametlla."]);
    if(P0("sucrecremat",s))w.push(["info","El sucre cremat es fa just abans de servir, amb un bufador de cuina, i es consumeix de seguida: es torna tou en pocs minuts."]);
    if(s.p.fred<6)w.push(["warn","Menys de 6 h de repòs: el torró no estarà prou ferm per tallar-lo."]);
    if(P0("xocban",s))w.push(["info","Banya'l un cop fred i deixa-ho reposar 1 h a la nevera abans de tallar."]);
    w.push(["info","Porta ou i fruits secs. Guarda'l a la nevera i consumeix-lo en 7–10 dies; també es congela fins a 3 mesos."]);
    return w;},
  rec:s=>({title:"Truc de la casa",main:"Cou els rovells a 90 °C",sub:"3 minuts amb remenat constant",why:"Així els rovells queden pasteuritzats i la massa s'espesseix. Sense això, el torró és cru i no es manté."}),
  tl:{mode:"h",startLabel:"Comences (dia i hora)",defTime:"17:00"},
  timeline:(s,C)=>{const ev=[];const tm=s.p.met==="tmx";const alm=s.p.tec==="alm";
    const arom=`${P0("canyella",s)?"la canyella":""}${P0("llimona",s)||P0("taronja",s)?(P0("canyella",s)?" i ":"")+"la pell":""}${P0("vainilla",s)||P0("licor",s)?" i els aromes":""}`;
    if(alm){
      ev.push([0,`Fes l'almívar: ${nf(P0("sucre",s)*s.n,0)} g de sucre amb ${nf(P0("aigua",s)*s.n,0)} g d'aigua al foc fins a punt de fil (≈115 °C).`]);
      ev.push([.1,`Mentrestant, remena els rovells amb ${arom||"els aromes"}, sense muntar-los.`]);
      ev.push([.2,`Aboca-hi l'almívar a fil remenant, i cou-ho ${s.p.min} min a ${s.p.temp} °C ${tm?"(Thermomix vel. 3)":"(al bany maria)"} fins que s'espesseixi.`]);
    }else{
      ev.push([0,tm?"Pica el sucre: Thermomix en turbo 10 segons, fins que sigui sucre glas.":"Pica el sucre al molinet fins que sigui sucre glas."]);
      ev.push([.05,`Afegeix-hi els rovells${arom?", "+arom:""}${P0("llet",s)?" i la llet":""}. Deixa els fruits secs per més endavant.`]);
      ev.push([.1,tm?`Cou-ho ${s.p.min} minuts / vel. 3 / ${s.p.temp} °C fins que s'espesseixi.`:`Cou-ho al bany maria, remenant sense parar, ${s.p.min} minuts fins a ${s.p.temp} °C: ha de quedar espès.`]);
    }
    const form={sen:"torrats, sencers o trossejats",pic:"crus i picats",mol:"crus i mòlts"}[s.p.forma];
    ev.push([.3,`Afegeix els fruits secs (${nf(C.alm*s.n,0)} g, ${form}) i barreja-ho fins que quedin ben embolicats.`]);
    ev.push([.4,`Posa-ho al motlle (${PAN[s.p.pan][1].toLowerCase()}) folrat amb paper de forn i aplana-ho bé, prement amb una espàtula.`]);
    ev.push([.5,`Cobreix i deixa-ho a la nevera: ${s.p.fred<48?s.p.fred+" h":nf(s.p.fred/24,1)+" dies"}.`]);
    let t=.5+s.p.fred;
    if(P0("xocban",s)){ev.push([t,"Fon la xocolata negra, banya el torró per sobre i torna'l a la nevera 1 h."]);t+=1;}
    ev.push([t,"Desemmotlla i talla'l a talls amb un ganivet gran."]);
    if(P0("sucrecremat",s))ev.push([t+.1,`Escampa-hi ${nf(P0("sucrecremat",s)*s.n,0)} g de sucre per sobre i crema'l amb el bufador just abans de servir.`]);
    return {ev,tail:[["Conservació",s.p.fred>=48?"Reposat uns dies guanya aroma; 7–10 dies a la nevera, ben tapat.":"7–10 dies a la nevera, ben tapat. Es congela fins a 3 mesos."]]};},
  loadNote:(s,C)=>`${nf(C.w,0)} g de torró · gruix ${nf(C.h,1)} cm`,
  pdfTaste:["Dolçor","Textura","Aroma","Gust"],
  def:"casa",
  profiles:{
    casa:{name:"Torró de crema de casa",desc:"El de la llibreta: 200 g de sucre, 5 rovells, 250 g d'ametlla, canyella i llimona",d:{sucre:200,rovell:100,ametlla:250,canyella:1,llimona:3},p:{tec:"dir",forma:"sen",met:"tmx",temp:90,min:3,fred:12}},
    avellana:{name:"Ametlla i avellana",desc:"La meitat de l'ametlla és avellana",d:{sucre:200,rovell:100,ametlla:150,avellana:100,canyella:1,llimona:3},p:{tec:"dir",forma:"sen",met:"tmx",temp:90,min:3,fred:12}},
    festuc:{name:"Amb festucs",desc:"Ametlla i festucs, amb taronja",d:{sucre:200,rovell:100,ametlla:200,pistatxo:50,taronja:3,vainilla:1},p:{tec:"dir",forma:"sen",met:"tmx",temp:90,min:3,fred:12}},
    licor:{name:"De conyac",desc:"Llimona, canyella i un raig de conyac",d:{sucre:200,rovell:100,ametlla:250,canyella:1,llimona:3,licor:15},p:{tec:"dir",forma:"sen",met:"tmx",temp:90,min:4,fred:12}},
    banyat:{name:"Banyat de xocolata",desc:"El de casa, amb xocolata negra per sobre",d:{sucre:200,rovell:100,ametlla:250,canyella:1,llimona:3,xocban:80},p:{tec:"dir",forma:"sen",met:"tmx",temp:90,min:3,fred:12}},
    gema:{name:"Torró de gema cremada",desc:"El clàssic català: ametlla crua mòlta, almívar, rovells, llimona i canyella, amb sucre cremat",d:{sucre:125,aigua:40,rovell:60,ametlla:250,canyella:1,llimona:3,llet:50,sucrecremat:30},p:{tec:"alm",forma:"mol",met:"bm",temp:85,min:3,fred:12}},
    rovell:{name:"Rovell reposat 5 dies",desc:"6 rovells, vainilla i canyella, ametlla crua picada; reposa 5 dies i sucre cremat",d:{sucre:200,rovell:120,ametlla:250,vainilla:1,canyella:1,sucrecremat:30},p:{tec:"dir",forma:"pic",met:"tmx",temp:90,min:3,fred:120}}
  }
};

const xoco={
  name:"Torró de xocolata",lotTitle:"El torró",calcTitle:"Pes, motlle i fusió",mixTitle:"Ingredients",
  measure:{label:"Receptes",unit:"× recepta",min:.5,max:4,step:.5,def:1,k:1,base:1,
    hint:(s,C)=>`Torró ≈ <b class="num">${nf(C.w,0)} g</b> · gruix <b class="num">${nf(C.h,1)} cm</b> al motlle`},
  perLabel:"Per recepta",totLabel:"Total",
  per:(x,v)=>`${nf(v,v<10?1:0)} g`,fmtTot,
  fam:FAM,famOrd:["xo","gr","cr","ar"],ing:XOCO,req:["crisp"],noLevel:["xo","cr"],famMax:{cr:4},
  params:[
    {id:"pan",label:"Motlle",type:"select",def:"a",opts:PANOPT,noCustom:true},
    {id:"fred",label:"Repòs a la nevera",type:"range",min:1,max:12,step:1,def:2,fmt:v=>v+" h"}
  ],
  actions:[{id:"fit",label:"Ajusta les quantitats al motlle (≈1,5 cm)",run:(s,C)=>{const w1=C.w/s.n;const k=PAN[s.p.pan][0]*1.5*.8/w1;s.n=Math.max(.5,Math.min(4,Math.round(k*2)/2));return `Ara són ${nf(s.n,1)} receptes`;}}],
  dims:DIMS,dimMax:10,
  calc:s=>{
    const A=PAN[s.p.pan][0];const xs=tot(s,["xllet","xneg","xblanca"]);const cr=tot(s,["crisp","ametllat","avellanat","galeta","kikos","coco"]);const gr=tot(s,["llard","mcacau"]);
    const w=(xs+cr+gr+P0("taronja",s)+P0("sal",s))*s.n;const h=w/(A*.8);const C={w,h,A,xs,cr};
    const T=P0("xblanca",s)>0&&!P0("xllet",s)&&!P0("xneg",s)?35:P0("xneg",s)>0&&!P0("xllet",s)&&!P0("xblanca",s)?45:40;C.T=T;
    C.rows=[["§","Torró"],["Pes del torró",nf(w,0)+" g",true],["Gruix al motlle",nf(h,1)+" cm",h<.8||h>2.6],
      ["Cruixent / xocolata",nf(cr/Math.max(1,xs),2)],["Xocolata",nf(xs*s.n,0)+" g"],...(gr?[["Greixos (llard i mantega de cacau)",nf(gr*s.n,0)+" g"]]:[]),
      ["§","Fusió"],["Temperatura màxima",T+" °C",true],["Mètode","Bany maria o microones a cops de 30 s"],
      ["§","Motlle"],["Motlle",PAN[s.p.pan][1]],["Superfície",nf(A,0)+" cm²"],["Repòs",s.p.fred+" h a la nevera",true]];
    C.note="El pes és una estimació. El gruix suposa una densitat de 0,8 g/cm³ (amb l'aire dels crispies).";
    C.summary=`${nf(w,0)} g de torró · ${PAN[s.p.pan][1].toLowerCase()} (${nf(h,1)} cm) · fusió fins a ${T} °C · nevera ${s.p.fred} h`;
    return C;},
  warn:(s,C)=>{const w=[];const r=C.cr/Math.max(1,C.xs);
    if(C.xs<80)w.push(["warn","Poca xocolata: no lligarà el cruixent i es desfarà."]);
    if(r>.7)w.push(["warn","Molt cruixent per a la xocolata: quedarà sec i s'esmicolarà. Màxim ≈0,6 de cruixent per 1 de xocolata."]);
    if(r<.15)w.push(["info","Poc cruixent: quedarà més una pastilla de xocolata que un torró."]);
    if(C.h<.8)w.push(["warn",`Gruix de ${nf(C.h,1)} cm: massa prim. Usa «Ajusta les quantitats al motlle» o un motlle més petit.`]);
    if(C.h>2.6)w.push(["warn",`Gruix de ${nf(C.h,1)} cm: massa gruixut. Usa un motlle més gran o fes menys.`]);
    if(P0("xblanca",s)&&P0("xllet",s)+P0("xneg",s)===0)w.push(["info","La xocolata blanca crema fàcilment: no passis dels 35 °C i remena a prop del foc."]);
    if(P0("kikos",s)||P0("ametllat",s)||P0("avellanat",s))w.push(["info","Porta fruits secs o cacauets: tingues-ho en compte per als al·lèrgics."]);
    if(P0("llard",s)+P0("mcacau",s)>0&&P0("llard",s)+P0("mcacau",s)<C.xs*.25)w.push(["info","Amb poc greix afegit el torró queda dur de tallar: la recepta clàssica en porta un 40% del pes de la xocolata."]);
    w.push(["info","Fon la xocolata a baixa temperatura i no hi posis aigua ni gotes de vapor: es tallaria i es faria grumollosa."]);
    w.push(["info","No cal temperar: a la nevera queda mat, però bo. Si el vols brillant, tempera la xocolata abans d'afegir els crispies."]);
    return w;},
  rec:s=>({title:"Truc de la casa",main:"Fon la xocolata sense passar de 45 °C",sub:"i afegeix els crispies de cop",why:"Si la xocolata no s'escalfa massa, no es talla i els crispies queden ben embolicats i cruixents."}),
  tl:{mode:"h",startLabel:"Comences (dia i hora)",defTime:"17:00"},
  timeline:(s,C)=>{const ev=[];
    ev.push([0,`Fon la xocolata (${nf(C.xs*s.n,0)} g) al bany maria o a la microones a cops de 30 s, sense passar de ${C.T} °C.`]);
    if(tot(s,["llard","mcacau"]))ev[0][1]=`Fon la xocolata (${nf(C.xs*s.n,0)} g) amb el llard i la mantega de cacau al bany maria o a la microones a cops de 30 s, sense passar de ${C.T} °C.`;
    ev.push([.1,`Afegeix-hi els crispies${tot(s,["ametllat","avellanat","galeta","kikos","coco","taronja"])?" i els extres":""} i barreja-ho de pressa fins que tot quedi cobert.`]);
    ev.push([.2,`Posa-ho al motlle (${PAN[s.p.pan][1].toLowerCase()}) folrat amb paper de forn i aplana-ho bé amb una espàtula.${P0("sal",s)?" Escampa-hi la sal en escates.":""}`]);
    ev.push([.3,`A la nevera ${s.p.fred} h fins que sigui ben dur.`]);
    ev.push([.3+s.p.fred,"Desemmotlla i talla'l a talls amb un ganivet gran."]);
    return {ev,tail:[["Conservació","2–3 setmanes en un lloc fresc, tapat. A la nevera, més."]]};},
  loadNote:(s,C)=>`${nf(C.w,0)} g de torró · gruix ${nf(C.h,1)} cm`,
  pdfTaste:["Cruixent","Dolçor","Textura","Gust"],
  def:"casa",
  profiles:{
    casa:{name:"Xocolata i crispies de casa",desc:"El de la llibreta: 150 g de xocolata i 60 g de crispies",d:{xllet:150,crisp:60}},
    negra:{name:"De xocolata negra",desc:"Més intens i menys dolç",d:{xneg:150,crisp:50}},
    blanca:{name:"Blanc amb coco",desc:"Xocolata blanca, crispies i coco",d:{xblanca:150,crisp:50,coco:15}},
    fruits:{name:"Amb fruits secs",desc:"Xocolata amb llet, ametlla i avellana",d:{xllet:150,crisp:40,ametllat:30,avellanat:20}},
    sal:{name:"Negre amb sal",desc:"Xocolata negra i un pessic de sal",d:{xneg:150,crisp:50,sal:1}},
    clas:{name:"Cruixent clàssic (amb llard)",desc:"200 g de xocolata amb llet, 200 g de negra del 50%, llard, mantega de cacau i 70 g d'arròs inflat: dona 2 pastilles",d:{xllet:200,xneg:200,llard:80,mcacau:80,crisp:70},p:{pan:"c",fred:3}},
    taronja:{name:"Xocolata i taronja",desc:"Negra amb ratlladura de taronja",d:{xneg:200,crisp:50,taronja:5}},
    tres:{name:"Tres xocolates",desc:"Amb llet, negra i blanca, a parts iguals",d:{xllet:70,xneg:70,xblanca:70,crisp:50}},
    oreo:{name:"De galeta (tipus Oreo)",desc:"Xocolata blanca amb galeta trossejada",d:{xblanca:200,crisp:30,galeta:100}},
    kikos:{name:"Xocolata i kikos",desc:"Amb llet, crispies i kikos",d:{xllet:150,crisp:40,kikos:60}}
  }
};
window.PAGE={key:"torrons",title:"Torrons",titleShort:"TORRONS",where:{S:"Súper",B:"Botiga especialitzada",C:"De casa"},ing:ING,tabOrd:["crema","xoco"],recipes:{crema,xoco},
  pdf:{INK:[34,28,22],MUT:[91,81,70],ACC:[163,64,26],LN:[226,216,202],BAR:[208,138,60],RED:[168,37,27]}};
})();
