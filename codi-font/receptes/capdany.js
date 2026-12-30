// ===== Sopar de Cap d'Any: ous farcits amb gambes a l'allet bombes de la Barceloneta ensaladilla russa i steak tartar =====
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
 // Ensaladilla russa
 ["patate","eb","Patata","","Solanum tuberosum","Cuita amb pell, freda i aixafada a trossos","g",0,150,5,70,"S",{crem:2}],
 ["pastanaga","eb","Pastanaga","","Daucus carota","Dolçor i color","g",0,60,5,20,"S",{}],
 ["pesols","eb","Pèsols","","Pisum sativum","Fins i tendres","g",0,50,5,15,"S",{}],
 ["oud","ep","Ou dur","","","Picat i ratllat per sobre","u",0,1,.05,.375,"S",{crem:2}],
 ["tonyina","ep","Tonyina en oli","","Thunnus albacares","Ben escorreguda","g",0,60,5,30,"S",{mar:3}],
 ["ventresca","ep","Ventresca de tonyina","","Thunnus alalunga","Melosa, per coronar","g",0,40,5,20,"S",{mar:3}],
 ["llagosti","ep","Gambes o llagostins cuits","","","Dolçor de mar","g",0,60,5,35,"P",{mar:4}],
 ["pop","ep","Pop cuit","","Octopus vulgaris","A rodanxes, per sobre","g",0,60,5,35,"P",{mar:4}],
 ["anxova","ep","Anxoves en oli","","Engraulis encrasicolus","Salinitat intensa","g",0,10,.5,5,"S",{mar:3}],
 ["olivesam","ee","Olives verdes sense pinyol","","Olea europaea","A trossets","g",0,25,1,10,"S",{}],
 ["piparra","ee","Piparres en vinagre","","Capsicum annuum","Àcid i un punt picant","g",0,20,1,8,"S",{pic:2}],
 ["cogombre","ee","Cogombrets en vinagre","","Cucumis sativus","Àcid i cruixent","g",0,30,1,10,"S",{}],
 ["piquillo","ee","Pebrot del piquillo","","Capsicum annuum","El vermell de sobre","g",0,30,1,12,"S",{}],
 ["pvera","ee","Pebre vermell de la Vera","","Capsicum annuum","Fumat, per sobre el pop","g",0,1,.1,.3,"S",{pic:1}],
 ["ouem","em","Ou per a la maionesa","","","Cru: ha de ser molt fresc","u",0,.4,.025,.125,"S",{crem:1}],
 ["oliem","em","Oli de gira-sol","","Helianthus annuus","Amb un raig d'oliva si t'agrada","ml",0,50,1,30,"S",{crem:3}],
 ["vinagrem","em","Vinagre o suc de llimona","","","Punt àcid","ml",0,4,.25,1,"C",{}],
 ["maiopotam","em","Maionesa de pot","","","La segura i ràpida","g",0,70,5,0,"S",{crem:3}],
 // Steak tartar
 ["filet","tc","Filet de vedella","","Bos taurus","Peça sencera, tallada a ganivet","g",50,180,5,80,"X",{}],
 ["rovell","tc","Rovells d'ou","","","Cru: lliga i suavitza","u",0,1,.125,.5,"S",{crem:3}],
 ["escalunya","ts","Escalunya","","Allium ascalonicum","Molt picada","g",0,20,1,8,"S",{pic:1}],
 ["taperest","ts","Tàperes","","Capparis spinosa","Salinitat i punt àcid","g",0,10,.5,4,"S",{}],
 ["cogombret","ts","Cogombrets en vinagre","","Cucumis sativus","Cruixent i àcid","g",0,15,1,6,"S",{}],
 ["cibt","ts","Cibulet","","Allium schoenoprasum","Fresc, al final","g",0,3,.25,1,"S",{}],
 ["anxt","ts","Anxoves en oli","","Engraulis encrasicolus","Profunditat marina","g",0,6,.5,2,"S",{mar:3}],
 ["dijon","ta","Mostassa de Dijon","","","La base de l'amaniment","g",0,10,.5,4,"S",{pic:2}],
 ["perrins","ta","Salsa Worcestershire (Perrins)","","","Umami","ml",0,6,.5,2.5,"S",{mar:1}],
 ["tabasco","ta","Tabasco","","Capsicum frutescens","Picant, al gust","ml",0,1.5,.1,.3,"S",{pic:4}],
 ["olit","ta","Oli d'oliva verge extra","","Olea europaea","Melositat","ml",0,15,.5,6,"C",{crem:2}],
 ["conyac","ta","Conyac o brandi","","","Aroma","ml",0,5,.5,1.5,"S",{}],
 ["salt","ta","Sal en escates","","","Tasta abans de posar-ne més","g",0,2,.1,.8,"C",{}],
 ["pebret","ta","Pebre negre","","Piper nigrum","Acabat de moldre","g",0,1,.05,.3,"C",{pic:1}],
 ["parm","tx","Parmesà en encenalls","","","Per sobre","g",0,20,1,10,"S",{mar:1,crem:1}],
 ["torrada","tx","Torradetes","","Triticum aestivum","El cruixent","g",0,60,5,30,"S",{}]
];
const TARTAR=["filet","rovell","escalunya","taperest","cogombret","cibt","anxt","dijon","perrins","tabasco","olit","conyac","salt","pebret","parm","torrada"];
const FAM={ba:"Ous i farciment",al:"Allada",mn:"Maionesa",ac:"Acabat",pu:"Puré",fa:"Farciment",ar:"Arrebossat",br:"Salsa brava",ai:"Allioli",eb:"Verdures",ep:"Proteïna",ee:"Encurtits i frescos",em:"Maionesa i amaniment",tc:"Carn i rovell",ts:"Picat",ta:"Amaniment",tx:"Per acompanyar"};
const OUS=["ou","gamba","pernil","all","oliva","bitxo","pebrev","oumaio","girasol","maio","cibulet"];
const BOMB=["patata","carn","ceba","allf","tomaq","viranci","picant","farina","ouar","pan","olib","pdolc","pcoent","farbr","brou","vinagre","allai","oliai","ouai"];
const RUSSA=["patate","pastanaga","pesols","oud","tonyina","ventresca","llagosti","pop","anxova","olivesam","piparra","cogombre","piquillo","pvera","ouem","oliem","vinagrem","maiopotam"];
const DIMS=[["pic","Picant"],["all","All"],["mar","Marí"],["crem","Cremós"]];
const P0=(id,s)=>s.doses[id]||0;
const amt=(x,a)=>x.id==="gamba"?`≈${Math.round(a*3/40)} peces (${nf(a,0)} g pelades)`:x.id==="rovell"?(n=>`${n} ${n===1?"rovell":"rovells"}`)(Math.max(1,Math.ceil(a-.05))):x.unit==="u"?(n=>`${n} ${n===1?"ou":"ous"}`)(Math.max(1,Math.ceil(a-.05))):`${nf(a,a<10?1:0)} ${x.unit}`;
const per=(x,v)=>`${nf(v,2)} ${x.id==="rovell"?"rovell":x.unit==="u"?"ou":x.unit}`;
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
  name:"Ensaladilla russa",lotTitle:"L'ensaladilla",calcTitle:"Quantitat i repòs",mixTitle:"Ingredients",
  measure:{label:"Persones",unit:"persones",min:2,max:24,step:1,def:8,k:1,base:1,
    hint:(s,C)=>`Com a entrant, ≈<b class="num">${nf(C.per,0)} g</b> per persona`},
  perLabel:"Per persona",totLabel:"Total",per,fmtTot:amt,
  fam:FAM,famOrd:["eb","ep","ee","em"],ing:RUSSA,req:["patate"],noLevel:["eb","ep","ee","em"],famMax:{},
  params:[{id:"fred",label:"Repòs a la nevera",type:"range",min:1,max:8,step:1,def:3,fmt:v=>v+" h"}],
  dims:DIMS,dimMax:10,
  calc:s=>{const C={};
    C.per=["patate","pastanaga","pesols","tonyina","ventresca","llagosti","pop","anxova","olivesam","piparra","cogombre","piquillo","maiopotam","oliem"].reduce((a,id)=>a+P0(id,s),0)+P0("oud",s)*55+P0("ouem",s)*55;
    C.rows=[["§","Ensaladilla"],["Per persona",nf(C.per,0)+" g",true],["Total",nf(C.per*s.n/1000,1)+" kg",true],["§","Organització"],["Repòs a la nevera",s.p.fred+" h",true]];
    C.summary=`${s.n} persones · ${nf(C.per*s.n/1000,1)} kg · nevera ${s.p.fred} h`;return C;},
  warn:(s,C)=>{const w=[];
    if(P0("ouem",s))w.push(["bad","Maionesa amb ou cru: ou molt fresc, feta el mateix dia, sempre a la nevera i el que sobri, fora en 24 h. Si hi ha embarassades, gent gran, criatures petites o algú amb les defenses baixes, fes servir maionesa de pot."]);
    if(P0("ouem",s)&&!P0("oliem",s))w.push(["warn","Falta l'oli per lligar la maionesa."]);
    if(!P0("ouem",s)&&!P0("maiopotam",s))w.push(["warn","Sense maionesa no lliga."]);
    w.push(["info","Amaneix-ho quan sigui ben fred, salpebra la patata abans de la maionesa i no la tinguis més d'1 h fora de la nevera."]);return w;},
  rec:s=>({title:"Per triomfar",main:"Patata aixafada a trossos, no a daus perfectes",sub:"i la maionesa en dues vegades",why:"Una part de la maionesa lliga la barreja i la resta la cobreix. Un raig de l'oli de la tonyina o del suc dels encurtits li dona gust."}),
  tl:{mode:"h",startLabel:"Comences (dia i hora)",defTime:"10:00",defStart:"2026-12-31T10:00"},
  timeline:(s,C)=>{const ev=[];const home=P0("ouem",s)>0;
    const bull=[q(s,"patate")+" de patata amb pell",P0("pastanaga",s)?q(s,"pastanaga")+" de pastanaga":"",P0("oud",s)?eggs(P0("oud",s)*s.n)+" (10 min)":""].filter(Boolean).join(", ");
    ev.push([0,`Bull per separat: ${bull}.${P0("pesols",s)?" Els pèsols, 3–5 min i a aigua freda.":""}`]);
    ev.push([1,"Deixa-ho refredar, pela, aixafa la patata a trossos i talla la resta petit."]);
    if(home)ev.push([1.7,`Maionesa: ${eggs(P0("ouem",s)*s.n)}, sal, vinagre o llimona i ${q(s,"oliem","ml")} d'oli a fil. A la nevera.`]);
    ev.push([2,`Barreja-ho amb dues terceres parts de la maionesa${home?"":" de pot"}, tasta de sal i a la nevera ${s.p.fred} h.`]);
    const top=[["piquillo","tires de piquillo"],["oud","ou ratllat"],["ventresca","ventresca"],["llagosti","gambes"],["pop","pop amb pebre vermell"],["anxova","anxoves"],["piparra","piparres"],["olivesam","olives"]].filter(a=>P0(a[0],s)>0).map(a=>a[1]).join(", ");
    ev.push([2+s.p.fred,`Emplata, cobreix amb la resta de maionesa${top?" i decora amb "+top:""}.`]);
    return {ev,tail:[["Avançar feina","Patata, pastanaga i ous bullits el dia abans, sencers i a la nevera."]]};},
  loadNote:(s,C)=>`${s.n} persones`,
  pdfTaste:["Cremositat","Acidesa","Textura","Sal"],
  def:"tradicional",
  profiles:{
    tradicional:{name:"La tradicional",desc:"Patata, pastanaga, pèsols, ou, tonyina, olives i piquillo",d:{patate:70,pastanaga:20,pesols:15,oud:.375,tonyina:30,olivesam:10,piquillo:12,ouem:.125,oliem:30,vinagrem:1}},
    gambes:{name:"De gambes",desc:"Gambes a dins i a sobre, i tonyina: la més festiva",d:{patate:80,pastanaga:15,oud:.375,tonyina:20,llagosti:40,olivesam:8,ouem:.125,oliem:32,vinagrem:1}},
    gilda:{name:"Gilda",desc:"Ventresca, anxova, piparra i olives, com als bars del nord",d:{patate:80,oud:.25,tonyina:20,ventresca:20,anxova:5,piparra:8,olivesam:10,cogombre:8,ouem:.125,oliem:32,vinagrem:1}},
    pop:{name:"Amb pop",desc:"Pop a sobre amb pebre vermell de la Vera",d:{patate:85,pastanaga:15,oud:.375,pop:40,olivesam:8,pvera:.3,ouem:.125,oliem:32,vinagrem:1}}
  }
};
const tartar={
  name:"Steak tartar",lotTitle:"El tàrtar",calcTitle:"Quantitat i servei",mixTitle:"Ingredients",
  measure:{label:"Persones",unit:"persones",min:2,max:24,step:1,def:8,k:1,base:1,
    hint:(s,C)=>`Com a entrant, <b class="num">${nf(P0("filet",s),0)} g</b> de filet per persona`},
  perLabel:"Per persona",totLabel:"Total",per,fmtTot:amt,
  fam:FAM,famOrd:["tc","ts","ta","tx"],ing:TARTAR,req:["filet"],noLevel:["tc","ts","ta","tx"],famMax:{},
  params:[{id:"gel",label:"Minuts de congelador abans de tallar",type:"range",min:10,max:30,step:5,def:20,fmt:v=>v+" min"}],
  dims:DIMS,dimMax:10,
  calc:s=>{const C={};const f=P0("filet",s)*s.n;
    C.rows=[["§","Tàrtar"],["Filet",nf(f,0)+" g",true],["Per persona",nf(P0("filet",s),0)+" g",true],["§","Organització"],["Amanir","just abans de servir",true]];
    C.note="Demana el filet en una peça: tenint en compte el que netegis, compra'n un 10 % més.";
    C.summary=`${s.n} persones · ${nf(f,0)} g de filet`;return C;},
  warn:(s,C)=>{const w=[];
    w.push(["bad","Carn i ou crus: no n'han de menjar embarassades, criatures petites, gent gran ni persones amb les defenses baixes."]);
    w.push(["info","Compra el filet el mateix dia, demana'l sencer (no picat) i treballa amb la taula, el ganivet i les mans ben nets i la carn sempre freda."]);
    if(P0("salt",s)&&(P0("anxt",s)>3||P0("taperest",s)>6))w.push(["warn","Anxoves i tàperes ja salen molt: posa la sal al final i tastant."]);return w;},
  rec:s=>({title:"Truc",main:"Talla'l a ganivet, a daus de 3–4 mm",sub:"la picadora el xafa i l'escalfa",why:"Mitja hora abans de tallar-lo, al congelador uns minuts: s'endureix i es talla net. El bol, sobre gel."}),
  tl:{mode:"h",startLabel:"Comences (dia i hora)",defTime:"20:00",defStart:"2026-12-31T20:00"},
  timeline:(s,C)=>{const ev=[];
    const picat=["escalunya","taperest","cogombret","cibt","anxt"].filter(id=>P0(id,s)>0).length;
    const amanir=[["dijon","mostassa"],["perrins","Perrins"],["tabasco","tabasco"],["conyac","conyac"],["olit","oli a fil"],["salt","sal"],["pebret","pebre"]].filter(a=>P0(a[0],s)>0).map(a=>a[1]).join(", ");
    if(picat)ev.push([0,"Pica molt fi l'escalunya i la resta del picat. A la nevera."]);
    ev.push([.25,`Barreja l'amaniment${P0("rovell",s)?" amb els rovells":""}: ${amanir}. A la nevera.`]);
    ev.push([.5,`Posa els ${q(s,"filet")} de filet al congelador ${s.p.gel} min.`]);
    ev.push([.5+s.p.gel/60,"Neteja'l i talla'l a ganivet a daus petits, en un bol sobre gel."]);
    ev.push([1,`Barreja carn, picat i amaniment, tasta i emplata amb un motlle.${P0("parm",s)?" Parmesà per sobre.":""}${P0("torrada",s)?" Serveix amb les torradetes.":""} A taula de seguida.`]);
    return {ev,tail:[["Avançar feina","El picat i l'amaniment es poden preparar unes hores abans; la carn, no."]]};},
  loadNote:(s,C)=>`${s.n} persones`,
  pdfTaste:["Carn","Acidesa","Picant","Sal"],
  def:"classic",
  profiles:{
    classic:{name:"El clàssic",desc:"Rovell, mostassa, tàperes, cogombrets i Perrins",d:{filet:80,rovell:.5,escalunya:8,taperest:4,cogombret:6,cibt:1,anxt:2,dijon:4,perrins:2.5,tabasco:.3,olit:6,conyac:1.5,salt:.8,pebret:.3,torrada:30}},
    suau:{name:"Suau",desc:"Sense picant ni anxova, per a qui no n'ha menjat mai",d:{filet:80,rovell:.5,escalunya:5,taperest:3,cogombret:5,cibt:1,dijon:2,perrins:1.5,olit:8,salt:.8,pebret:.2,torrada:30}},
    italiana:{name:"A la italiana",desc:"Oli, anxova, tàperes i parmesà",d:{filet:80,taperest:5,anxt:3,cibt:1,olit:10,salt:.6,pebret:.3,parm:10,torrada:30}}
  }
};
window.PAGE={key:"cap-dany",title:"Sopar de Cap d'Any",titleShort:"CAP D'ANY",where:{S:"Súper",P:"Peixateria",X:"Carnisseria",C:"De casa"},ing:ING,tabOrd:["ous","bombes","russa","tartar"],recipes:{ous,bombes,russa,tartar},
  pdf:{INK:[34,28,22],MUT:[91,81,70],ACC:[163,64,26],LN:[226,216,202],BAR:[208,138,60],RED:[168,37,27]}};
})();
