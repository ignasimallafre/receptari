// ===== Sopar de Cap d'Any: ous farcits amb gambes a l'allet bombes de la Barceloneta i amanida russa =====
(function(){
const nf=(n,d)=>(isFinite(n)?n:0).toLocaleString("ca-ES",{maximumFractionDigits:d,minimumFractionDigits:0});
// [id,fam,ca,es,sci,funció,unitat,min,max,pas,típic,on,v,escalat]
const ING=[
 ["ou","ba","Ous","","","Cada ou dona dues mitges","u",1,1,1,1,"S",{crem:2}],
 ["gamba","ba","Gambes o llagostins, amb cap","","","Part al farciment i part sencera per coronar","g",25,60,5,40,"P",{mar:4}],
 ["pernil","ba","Pernil ibèric","","","Picat al farciment: hi posa sal i profunditat","g",0,30,1,0,"S",{mar:1}],
 ["all","al","All","","Allium sativum","Laminat i daurat; retira'l abans de tirar les gambes","g",1,8,.5,3,"S",{all:4}],
 ["oliva","al","Oli d'oliva","","Olea europaea","Per a l'allada; després va a la maionesa","ml",4,15,.5,8,"C",{crem:1}],
 ["bitxo","al","Bitxo sec","","Capsicum annuum","Picant de l'allada","g",0,.5,.05,.1,"S",{pic:3}],
 ["pebrev","al","Pebre vermell picant","","Capsicum annuum","Toc de pil-pil, fora del foc","g",0,1,.1,0,"S",{pic:3}],
 ["oumaio","mn","Ou per a la maionesa","","","Cru: ha de ser molt fresc","u",0,.4,.05,.25,"S",{crem:2}],
 ["girasol","mn","Oli de gira-sol","","Helianthus annuus","Completa la maionesa sense amargor","ml",0,20,1,10,"S",{crem:2}],
 ["maio","mn","Maionesa de pot","","","L'alternativa segura i ràpida","g",0,25,1,0,"S",{crem:3}],
 ["cibulet","ac","Cibulet o julivert","","Allium schoenoprasum","Verd per sobre","g",0,2,.25,.75,"S",{}],
 // Bombes
 ["patata","pu","Patata (Kennebec)","","Solanum tuberosum","Farinosa: el puré aguanta la forma","g",80,130,5,100,"S",{crem:3}],
 ["carn","fa","Carn picada de porc i vedella","","","El cor de la bomba","g",15,45,1,30,"X",{}],
 ["ceba","fa","Ceba","","Allium cepa","Sofregida a poc a poc","g",0,30,1,15,"S",{crem:1}],
 ["allf","fa","All del farciment","","Allium sativum","Amb la ceba","g",0,3,.25,1,"S",{all:2}],
 ["tomaq","fa","Tomàquet triturat","","Solanum lycopersicum","Lliga el sofregit","g",0,20,1,10,"S",{}],
 ["viranci","fa","Vi ranci o blanc","","","Recull el fons de la paella","ml",0,12,1,6,"S",{}],
 ["picant","fa","Pebre vermell picant i pebre negre","","Capsicum annuum","La bomba ha de picar una mica","g",0,1.5,.1,.5,"S",{pic:3}],
 ["farina","ar","Farina","","Triticum aestivum","Primera capa","g",4,15,1,8,"C",{}],
 ["ouar","ar","Ou per arrebossar","","","Segona capa","u",.15,.5,.05,.25,"S",{}],
 ["pan","ar","Pa ratllat","","","Capa cruixent","g",12,35,1,20,"S",{}],
 ["olib","br","Oli d'oliva per a la brava","","Olea europaea","Base de la salsa","ml",0,15,1,8,"C",{crem:1}],
 ["pdolc","br","Pebre vermell dolç","","Capsicum annuum","Color i gust","g",0,2,.1,.8,"S",{}],
 ["pcoent","br","Pebre vermell coent","","Capsicum annuum","La metxa de la bomba","g",0,2,.1,.5,"S",{pic:4}],
 ["farbr","br","Farina per a la brava","","","Espesseix","g",0,5,.5,2.5,"C",{}],
 ["brou","br","Brou de pollastre","","","Cos de la salsa","ml",0,50,5,30,"S",{}],
 ["vinagre","br","Vinagre de Xerès","","","Un punt àcid","ml",0,4,.25,1.5,"C",{}],
 ["allai","ai","All de l'allioli","","Allium sativum","Sense el germen","g",0,3,.25,1,"S",{all:4}],
 ["oliai","ai","Oli suau per a l'allioli","","","Gira-sol o mig i mig amb oliva","ml",0,30,1,15,"S",{crem:3}],
 ["ouai","ai","Ou per a l'allioli","","","Ajuda a lligar; molt fresc","u",0,.25,.025,.1,"S",{}],
 // Amanida russa
 ["patate","eb","Patata","","Solanum tuberosum","Cuita amb pell i freda, a daus petits","g",0,150,5,60,"S",{crem:2}],
 ["pastanaga","eb","Pastanaga","","Daucus carota","Dolçor i color","g",0,60,5,25,"S",{}],
 ["pesols","eb","Pèsols","","Pisum sativum","Fins i tendres","g",0,50,5,25,"S",{}],
 ["oud","ep","Ou dur","","","A daus o per decorar","u",0,1,.05,.5,"S",{crem:2}],
 ["guatlla","ep","Guatlla cuita (o perdiu)","","Coturnix coturnix","Substitueix el grèvol de l'original","g",0,60,5,30,"X",{}],
 ["llagosti","ep","Cues de cranc de riu o llagostins cuits","","","El luxe de l'original","g",0,50,5,25,"P",{mar:4}],
 ["llengua","ep","Llengua de vedella cuita","","","A la versió dels ajudants d'Olivier","g",0,40,5,0,"X",{}],
 ["cuixot","ep","Cuixot dolç","","","A daus, com a la versió soviètica","g",0,60,5,40,"S",{}],
 ["tonyina","ep","Tonyina en oli","","Thunnus albacares","La clàssica d'aquí","g",0,50,5,30,"S",{mar:3}],
 ["cogombre","ee","Cogombrets en vinagre","","Cucumis sativus","Àcid i cruixent","g",0,45,1,20,"S",{}],
 ["taperes","ee","Tàperes","","Capparis spinosa","Salinitat i punt àcid","g",0,6,.5,3,"S",{}],
 ["olivesam","ee","Olives verdes sense pinyol","","Olea europaea","A trossets","g",0,25,1,10,"S",{}],
 ["enciam","ee","Enciam","","Lactuca sativa","Al llit del plat","g",0,25,1,10,"S",{}],
 ["cebat","ee","Ceba tendra","","Allium cepa","Molt picada","g",0,15,1,8,"S",{pic:1}],
 ["poma","ee","Poma àcida","","Malus domestica","Frescor","g",0,30,1,15,"S",{}],
 ["maiopotam","em","Maionesa de pot","","","La segura i ràpida","g",0,70,5,35,"S",{crem:3}],
 ["ouem","em","Ou per a la maionesa","","","Cru: ha de ser molt fresc","u",0,.4,.025,.125,"S",{crem:1}],
 ["oliem","em","Oli d'oliva suau","","Olea europaea","O mig i mig amb gira-sol","ml",0,50,1,30,"S",{crem:3}],
 ["mostassa","em","Mostassa","","","Ajuda a lligar; la salsa d'Olivier en portava","g",0,3,.25,1,"S",{pic:1}],
 ["vinagrem","em","Vinagre de vi blanc","","","Punt àcid","ml",0,4,.25,1,"C",{}]
];
const FAM={ba:"Ous i farciment",al:"Allada",mn:"Maionesa",ac:"Acabat",pu:"Puré",fa:"Farciment",ar:"Arrebossat",br:"Salsa brava",ai:"Allioli",eb:"Verdures",ep:"Proteïna",ee:"Encurtits i frescos",em:"Maionesa i amaniment"};
const OUS=["ou","gamba","pernil","all","oliva","bitxo","pebrev","oumaio","girasol","maio","cibulet"];
const BOMB=["patata","carn","ceba","allf","tomaq","viranci","picant","farina","ouar","pan","olib","pdolc","pcoent","farbr","brou","vinagre","allai","oliai","ouai"];
const RUSSA=["patate","pastanaga","pesols","oud","guatlla","llagosti","llengua","cuixot","tonyina","cogombre","taperes","olivesam","enciam","cebat","poma","maiopotam","ouem","oliem","mostassa","vinagrem"];
const DIMS=[["pic","Picant"],["all","All"],["mar","Marí"],["crem","Cremós"]];
const P0=(id,s)=>s.doses[id]||0;
const amt=(x,a)=>x.id==="gamba"?`≈${Math.round(a*3/40)} peces (${nf(a,0)} g pelades)`:x.unit==="u"?(n=>`${n} ${n===1?"ou":"ous"}`)(Math.max(1,Math.ceil(a-.05))):`${nf(a,a<10?1:0)} ${x.unit}`;
const per=(x,v)=>`${nf(v,2)} ${x.unit==="u"?"ou":x.unit}`;
const q=(s,id,u="g")=>`${nf(P0(id,s)*s.n,P0(id,s)*s.n<10?1:0)} ${u}`;
const eggs=a=>(n=>`${n} ${n===1?"ou":"ous"}`)(Math.max(1,Math.ceil(a-.05)));

const ous={
  name:"Ous farcits",lotTitle:"Els ous",calcTitle:"Mitges i cocció",mixTitle:"Ingredients",
  measure:{label:"Ous",unit:"ous",min:4,max:30,step:1,def:8,k:1,base:1,
    hint:(s,C)=>`<b class="num">${2*s.n}</b> mitges · per a ≈<b class="num">${s.n}</b> persones a 2 mitges cada una`},
  perLabel:"Per ou",totLabel:"Total",per,fmtTot:amt,
  fam:FAM,famOrd:["ba","al","mn","ac"],ing:OUS,req:["ou","gamba"],noLevel:["ba","al","mn","ac"],famMax:{},
  params:[{id:"bull",label:"Minuts de bullir els ous",type:"range",min:9,max:12,step:1,def:10,fmt:v=>v+" min"}],
  dims:DIMS,dimMax:10,
  calc:s=>{const C={};const g=P0("gamba",s)*s.n;
    C.rows=[["§","Ous"],["Mitges",String(2*s.n),true],["Gambes (pes pelat)",nf(g,0)+" g",true],["Bullida",s.p.bull+" min",true],["§","Organització"],["Feina","≈45 min"],["Nevera abans de servir","mínim 1 h"]];
    C.note="Compta 2–3 mitges per persona si hi ha més plats.";
    C.summary=`${2*s.n} mitges · ${nf(g,0)} g de gambes`;return C;},
  warn:(s,C)=>{const w=[];
    if(P0("oumaio",s))w.push(["bad","Maionesa amb ou cru: ou molt fresc, feta el mateix dia, sempre a la nevera i el que sobri, fora en 24 h. Si hi ha embarassades, gent gran, criatures petites o algú amb les defenses baixes, fes servir maionesa de pot (perfil «Ràpids»)."]);
    if(P0("oumaio",s)&&!P0("girasol",s))w.push(["warn","Només amb l'oli de l'allada no n'hi ha prou per lligar la maionesa: afegeix-hi oli de gira-sol."]);
    if(!P0("oumaio",s)&&!P0("maio",s))w.push(["warn","Sense maionesa el farciment queda sec."]);
    w.push(["info","L'oli de l'allada ha d'estar ben fred abans de fer la maionesa, o es talla."]);
    w.push(["info","Porta ou i marisc: tingues-ho en compte per als al·lèrgics. No els deixis més d'1 h fora de la nevera."]);return w;},
  rec:s=>({title:"Compra",main:"Gambes pelades crues (o gambons), i si pots amb cap",sub:"els caps i les closques donen gust a l'oli",why:"Saltejant caps i closques amb l'all i colant-ho, la maionesa agafa tot el gust de la gamba."}),
  tl:{mode:"h",startLabel:"Comences (dia i hora)",defTime:"17:00",defStart:"2026-12-31T17:00"},
  timeline:(s,C)=>{const ev=[];const home=P0("oumaio",s)>0;
    ev.push([0,`Posa els ${s.n} ous en aigua que ja bull i compta ${s.p.bull} min. Passa'ls a aigua amb gel.`]);
    ev.push([.25,`Allada: ${q(s,"oliva","ml")} d'oli, ${q(s,"all")} d'all laminat${P0("bitxo",s)?" i el bitxo":""}. Si tens caps i closques, salteja-les-hi i aixafa-les. Treu l'all quan sigui ros.`]);
    ev.push([.35,`Amb l'oli ben calent, salteja ${q(s,"gamba")} de gambes amb sal, 30–60 s per banda: just que canviïn de color.${P0("pebrev",s)?" Fora del foc, el pebre vermell.":""} Guarda l'oli i que es refredi del tot.`]);
    ev.push([.5,"Pela els ous, parteix-los pel llarg i separa els rovells."]);
    if(home)ev.push([.8,`Maionesa: ${eggs(P0("oumaio",s)*s.n)}, sal i l'oli fred de l'allada al vas; batedora al fons sense moure-la i, quan lligui, ${q(s,"girasol","ml")} de gira-sol a fil.`]);
    ev.push([.9,`Reserva una gamba sencera per mitja i pica la resta. Barreja-ho amb els rovells aixafats, ${P0("pernil",s)?"el pernil picat, ":""}l'all daurat i ${home?"unes cullerades de maionesa":q(s,"maio")+" de maionesa"}, fins que quedi sucós.`]);
    ev.push([1,`Omple les clares, posa-hi la gamba a sobre i el cibulet. A la nevera tapats.`]);
    ev.push([4,"A taula."]);
    return {ev,tail:[["Avançar feina","Ous bullits i pelats: el 30. Gambes, maionesa i muntatge: el 31."]]};},
  loadNote:(s,C)=>`${2*s.n} mitges`,
  pdfTaste:["Gamba","Cremositat","Picant","Sal"],
  def:"pernil",
  profiles:{
    pernil:{name:"Com la del reel",desc:"De Pausa y Plato: gambes a l'allet, pernil ibèric i maionesa feta amb el seu oli",d:{ou:1,gamba:40,pernil:19,all:3,oliva:7.5,oumaio:.25,girasol:10,cibulet:.75},p:{bull:9}},
    allet:{name:"Sense pernil",desc:"Gambes a l'allet i maionesa feta amb el seu oli",d:{ou:1,gamba:40,all:3,oliva:8,bitxo:.1,oumaio:.25,girasol:10,cibulet:.75}},
    rapid:{name:"Ràpids",desc:"Amb maionesa de pot: sense ou cru",d:{ou:1,gamba:40,all:3,oliva:6,bitxo:.1,maio:12,cibulet:.75}},
    pilpil:{name:"Picants",desc:"Amb bitxo i pebre vermell coent",d:{ou:1,gamba:40,all:4,oliva:8,bitxo:.2,pebrev:.4,oumaio:.25,girasol:10,cibulet:.75}}
  }
};

const rh=h=>h<24?nf(h,0)+" h":"1 nit i "+nf(h-24,0)+" h més";
const bombes={
  name:"Bombes",lotTitle:"Les bombes",calcTitle:"Mida, repòs i fregit",mixTitle:"Ingredients",
  measure:{label:"Bombes",unit:"bombes",min:4,max:30,step:1,def:8,k:1,base:1,
    hint:(s,C)=>`Cada bomba pesa ≈<b class="num">${nf(C.pes,0)} g</b>`},
  perLabel:"Per bomba",totLabel:"Total",per,fmtTot:amt,
  fam:FAM,famOrd:["pu","fa","ar","br","ai"],ing:BOMB,req:["patata","carn","pan"],noLevel:["pu","fa","ar","br","ai"],famMax:{},
  params:[
    {id:"repos",label:"Repòs a la nevera (formades)",type:"range",min:2,max:26,step:2,def:24,fmt:v=>v+" h"},
    {id:"oli",label:"Temperatura de l'oli",type:"range",min:170,max:190,step:5,def:180,fmt:v=>v+" °C"}],
  dims:DIMS,dimMax:10,
  calc:s=>{const C={};C.pes=P0("patata",s)*.95+(P0("carn",s)+P0("ceba",s)+P0("tomaq",s))*.75;
    C.rows=[["§","Bombes"],["Pes per bomba",nf(C.pes,0)+" g",true],["Farciment per bomba",nf((P0("carn",s)+P0("ceba",s)+P0("tomaq",s))*.75,0)+" g",true],["§","Fregit"],["Oli",s.p.oli+" °C",true],["Temps","3–4 min"],["Cor calent","+5–8 min al forn a 180 °C"],["§","Organització"],["Repòs a la nevera",s.p.repos+" h",true]];
    C.note="Per fregir: oli de gira-sol o d'oliva suau, prou perquè les cobreixi (no compta a la llista).";
    C.summary=`${s.n} bombes de ${nf(C.pes,0)} g · nevera ${s.p.repos} h · oli ${s.p.oli} °C`;return C;},
  warn:(s,C)=>{const w=[];
    if(s.p.repos<4)w.push(["warn","Amb poc repòs el puré és tou i la bomba es pot obrir en fregir."]);
    if(s.p.oli<175)w.push(["warn","Per sota de 175 °C xuclen oli i es desfan."]);
    w.push(["info","Fregeix-les de dues en dues o de tres en tres: si l'oli es refreda, rebenten."]);
    w.push(["info","Bull les patates senceres i amb pell, i fes el puré en calent sense batedora: elèctrica queda enganxós."]);
    if(P0("ouai",s))w.push(["bad","L'allioli porta ou cru: fes-lo el mateix dia i guarda'l a la nevera, o compra'l fet."]);return w;},
  rec:s=>({title:"Truc",main:"Fes-les el dia 30 i arrebossa-les fredes",sub:"el 31 només has de fregir",why:"Fredes aguanten la forma. La recepta original de La Cova Fumada és secreta: aquesta és una versió casolana."}),
  tl:{mode:"h",startLabel:"Comences (dia i hora)",defTime:"18:00",defStart:"2026-12-30T18:00"},
  timeline:(s,C)=>{const ev=[];
    ev.push([0,`Bull ${q(s,"patata")} de patates senceres amb pell i sal, 35–45 min, fins que el centre sigui tou.`]);
    ev.push([.1,`Sofregeix ${q(s,"ceba")} de ceba i l'all; hi afegeixes ${q(s,"carn")} de carn salpebrada i la daures. Vi, tomàquet, picant i redueix fins que quedi sec. Refreda-ho.`]);
    ev.push([.9,"Pela les patates en calent, aixafa-les amb forquilla o passapuré, sala-les i deixa que perdin el vapor."]);
    ev.push([1.4,`Forma ${s.n} boles de ≈${nf(C.pes,0)} g amb les mans molles, amb el farciment al centre. A la nevera, separades i tapades.`]);
    if(P0("pdolc",s)||P0("pcoent",s))ev.push([1.7,`Salsa brava: escalfa ${q(s,"olib","ml")} d'oli, fora del foc hi tires els pebres vermells i la farina, torna-ho al foc 1 min, afegeix ${q(s,"brou","ml")} de brou i el vinagre i remena 5 min. A la nevera.`]);
    const t=1.4+s.p.repos;
    ev.push([t,"Arrebossa: farina, ou batut i pa ratllat (repeteix ou i pa si les vols més resistents). Torna-les a la nevera 30 min."]);
    if(P0("allai",s))ev.push([t+.3,`Allioli: ${q(s,"allai")} d'all aixafat amb sal, ${eggs(P0("ouai",s)*s.n)} i ${q(s,"oliai","ml")} d'oli a fil fins que lligui.`]);
    ev.push([t+1.2,`Fregeix-les a ${s.p.oli} °C, 3–4 min fins que siguin daurades, i acaba-les 5–8 min al forn a 180 °C.`]);
    ev.push([t+1.5,"Serveix-les amb l'allioli i la brava per sobre."]);
    return {ev,tail:[["Congelar","Arrebossades i crues es poden congelar; fregides des de congelades a 170 °C i acabades al forn."]]};},
  loadNote:(s,C)=>`${s.n} bombes`,
  pdfTaste:["Cruixent","Puré","Picant","Sal"],
  def:"casa",
  profiles:{
    casa:{name:"Clàssiques",desc:"Carn, brava i allioli",d:{patata:100,carn:30,ceba:15,allf:1,tomaq:10,viranci:6,picant:.5,farina:8,ouar:.25,pan:20,olib:8,pdolc:.8,pcoent:.5,farbr:2.5,brou:30,vinagre:1.5,allai:1,oliai:15,ouai:.1}},
    coent:{name:"Ben picants",desc:"Més picant al farciment i a la brava",d:{patata:100,carn:30,ceba:15,allf:1,tomaq:10,viranci:6,picant:1.2,farina:8,ouar:.25,pan:20,olib:8,pdolc:.6,pcoent:1.3,farbr:2.5,brou:30,vinagre:1.5,allai:1.5,oliai:15,ouai:.1}},
    mini:{name:"Petites, de picar",desc:"Més petites, per a un sopar amb molts plats",n:12,d:{patata:80,carn:20,ceba:10,allf:.75,tomaq:8,viranci:4,picant:.4,farina:6,ouar:.2,pan:15,olib:6,pdolc:.6,pcoent:.4,farbr:2,brou:20,vinagre:1,allai:.75,oliai:12,ouai:.1}}
  }
};
const russa={
  name:"Amanida russa",lotTitle:"L'amanida",calcTitle:"Quantitat i repòs",mixTitle:"Ingredients",
  measure:{label:"Persones",unit:"persones",min:2,max:24,step:1,def:8,k:1,base:1,
    hint:(s,C)=>`Com a entrant, ≈<b class="num">${nf(C.per,0)} g</b> per persona`},
  perLabel:"Per persona",totLabel:"Total",per,fmtTot:amt,
  fam:FAM,famOrd:["eb","ep","ee","em"],ing:RUSSA,req:["patate"],noLevel:["eb","ep","ee","em"],famMax:{},
  params:[{id:"fred",label:"Repòs a la nevera (amanida)",type:"range",min:1,max:8,step:1,def:3,fmt:v=>v+" h"}],
  dims:DIMS,dimMax:10,
  calc:s=>{const C={};
    C.per=["patate","pastanaga","pesols","guatlla","llagosti","llengua","cuixot","tonyina","cogombre","taperes","olivesam","cebat","poma","maiopotam","oliem"].reduce((a,id)=>a+P0(id,s),0)+P0("oud",s)*55+P0("ouem",s)*55;
    C.rows=[["§","Amanida"],["Per persona",nf(C.per,0)+" g",true],["Total",nf(C.per*s.n/1000,1)+" kg",true],["§","Organització"],["Repòs a la nevera",s.p.fred+" h",true]];
    C.note="L'enciam és per al llit del plat i no compta al pes.";
    C.summary=`${s.n} persones · ${nf(C.per*s.n/1000,1)} kg · nevera ${s.p.fred} h`;return C;},
  warn:(s,C)=>{const w=[];
    if(P0("ouem",s))w.push(["bad","Maionesa amb ou cru: ou molt fresc, feta el mateix dia, sempre a la nevera i el que sobri, fora en 24 h. Si hi ha embarassades, gent gran, criatures petites o algú amb les defenses baixes, fes servir maionesa de pot."]);
    if(P0("ouem",s)&&!P0("oliem",s))w.push(["warn","Falta l'oli per lligar la maionesa."]);
    if(!P0("ouem",s)&&!P0("maiopotam",s))w.push(["warn","Sense maionesa no lliga."]);
    w.push(["info","Talla-ho tot a daus igual de petits i amaneix-ho quan sigui ben fred. No la tinguis més d'1 h fora de la nevera."]);return w;},
  rec:s=>({title:"Sobre l'original",main:"Lucien Olivier, Moscou, dècada de 1860",sub:"la recepta exacta no es coneix",why:"El perfil «Olivier» adapta la versió publicada el 1894: grèvol (aquí guatlla), crancs de riu, patata, cogombre, enciam, tàperes, olives i maionesa. Les quantitats són orientatives."}),
  tl:{mode:"h",startLabel:"Comences (dia i hora)",defTime:"10:00",defStart:"2026-12-31T10:00"},
  timeline:(s,C)=>{const ev=[];const home=P0("ouem",s)>0;
    const has=ids=>ids.filter(id=>P0(id,s)>0);
    const bull=[has(["patate"]).length?q(s,"patate")+" de patata amb pell":"",P0("pastanaga",s)?q(s,"pastanaga")+" de pastanaga":"",P0("oud",s)?eggs(P0("oud",s)*s.n)+" (10 min)":""].filter(Boolean).join(", ");
    ev.push([0,`Bull per separat: ${bull}.${P0("pesols",s)?" Els pèsols, 3–5 min i a aigua freda.":""}`]);
    if(P0("guatlla",s))ev.push([.3,`Cou les guatlles (rostides o bullides, 25–30 min), deixa-les refredar i esfilagarsa ${q(s,"guatlla")} de carn.`]);
    ev.push([1,"Deixa-ho refredar tot, pela i talla a daus petits, igual que la resta d'ingredients."]);
    if(home)ev.push([1.7,`Maionesa: ${eggs(P0("ouem",s)*s.n)}, mostassa, vinagre i sal, i ${q(s,"oliem","ml")} d'oli a fil. A la nevera.`]);
    ev.push([2,`Barreja-ho amb ${home?"unes dues terceres parts de la maionesa":"dues terceres parts de la maionesa de pot"}, tasta de sal i a la nevera ${s.p.fred} h.`]);
    ev.push([2+s.p.fred,`Emplata${P0("enciam",s)?" sobre l'enciam":""}, cobreix amb la resta de maionesa i decora${P0("llagosti",s)?" amb les cues":""}${P0("olivesam",s)?" i les olives":""}.`]);
    return {ev,tail:[["Avançar feina","Patata, pastanaga i ous bullits el dia abans, sencers i a la nevera."]]};},
  loadNote:(s,C)=>`${s.n} persones`,
  pdfTaste:["Cremositat","Acidesa","Textura","Sal"],
  def:"olivier",
  profiles:{
    olivier:{name:"L'original (Olivier)",desc:"Moscou: guatlla, crancs de riu, encurtits i maionesa feta a casa",d:{patate:60,guatlla:30,llagosti:25,cogombre:20,taperes:3,olivesam:10,enciam:10,ouem:.125,oliem:30,mostassa:1,vinagrem:1}},
    aqui:{name:"La clàssica d'aquí",desc:"Patata, pastanaga, pèsols, ou dur, tonyina i olives",d:{patate:80,pastanaga:25,pesols:20,oud:.5,tonyina:30,olivesam:10,maiopotam:40}},
    sovietica:{name:"Soviètica de Cap d'Any",desc:"La que es menja a Rússia per Cap d'Any: cuixot, cogombrets i poma",d:{patate:60,pastanaga:25,pesols:30,oud:.5,cuixot:40,cogombre:25,cebat:8,poma:15,maiopotam:40}}
  }
};
window.PAGE={key:"cap-dany",title:"Sopar de Cap d'Any",titleShort:"CAP D'ANY",where:{S:"Súper",P:"Peixateria",X:"Carnisseria",C:"De casa"},ing:ING,tabOrd:["ous","bombes","russa"],recipes:{ous,bombes,russa},
  pdf:{INK:[34,28,22],MUT:[91,81,70],ACC:[163,64,26],LN:[226,216,202],BAR:[208,138,60],RED:[168,37,27]}};
})();
