const h = React.createElement, { useState, useEffect, useRef } = React;
const PHOTO = "assets/photo.jpg";
const GUIDE_URL = ""; // later: put your GitHub Pages link here
const CAPTION = "A system that will be used by robots and humans for education systems, where humans learn something and articulate their knowledge to the robots (AI).";
const IC = {
 learn:"M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z M8 8h7 M8 12h7",
 talk:"M4 5h16v11H9l-5 4z",
 teach:"M5 8h14v11H5z M12 8V4 M9 13h.01 M15 13h.01 M9 16.5h6",
 quiz:"M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0 M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7 M12 17v.01",
 memory:"M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6 M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6",
 guide:"M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h2v2h-2z M18 18h2v2h-2z M14 18h.01 M18 14h.01"
};
const TABS = [["learn","Learn"],["talk","Talk to SYNA"],["teach","Teach"],["quiz","Quiz"],["memory","Memory"],["guide","Guide"]];
const Icon = ({ n }) => h("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},h("path",{d:IC[n]}));
const LESSONS = [
 { id:"photo", title:"Photosynthesis", text:"Plants meal-prep using sunlight. Roots pull in water, leaves grab carbon dioxide from the air, and chlorophyll (the green stuff) works like a solar panel. Together they make glucose, the plant’s snack, and oxygen comes out as a free bonus for us.",
   facts:["Chlorophyll is why leaves are green.","Rainforests are often called the lungs of the planet.","No sunlight means no food, which is why plants lean towards windows."],
   keys:["sunlight","water","carbon dioxide","chlorophyll","glucose","oxygen"],
   qs:[{q:"What do plants release during photosynthesis?",o:["Oxygen","Nitrogen","Smoke"],a:0},{q:"Which part captures sunlight?",o:["Roots","Chlorophyll","Stem"],a:1},{q:"What sugar do plants make?",o:["Fructose","Lactose","Glucose"],a:2}]},
 { id:"water", title:"The Water Cycle", text:"Think of it as water’s never-ending loop. The sun heats oceans and puddles, so water evaporates. Up high it cools and condenses into clouds. Then it drops as precipitation, collects in rivers, dams and the sea, and the loop restarts. No new water, just recycled water.",
   facts:["The water you drink has been around since the dinosaurs.","Clouds are tiny droplets, not steam.","Dams are collection points that store the loop for later."],
   keys:["sun","evaporation","condensation","precipitation","collection","clouds"],
   qs:[{q:"What turns water into vapour?",o:["Heat from the sun","Wind only","Gravity"],a:0},{q:"Vapour cooling into clouds is called…",o:["Evaporation","Condensation","Collection"],a:1},{q:"Rain and snow are types of…",o:["Precipitation","Erosion","Pollution"],a:0}]},
 { id:"ai", title:"How AI Learns", text:"AI is basically autocomplete with a huge glow-up. It studies loads of data, spots patterns in examples, then predicts what comes next. It gets better when humans teach it, correct it and explain things clearly, which is exactly what you do in SYNAPTHA.",
   facts:["Chatbots predict the next word, over and over.","Bad data in means bad answers out.","Humans giving feedback is a big part of how modern AI improves."],
   keys:["data","patterns","examples","predict","humans","teach"],
   qs:[{q:"What does AI learn from?",o:["Data","Luck","Weather"],a:0},{q:"What does AI look for in examples?",o:["Colours only","Patterns","Passwords"],a:1},{q:"Who guides AI in SYNAPTHA?",o:["Nobody","Humans","Printers"],a:1}]},
 { id:"algo", title:"The Algorithm", text:"Your For You page is not magic. The algorithm tracks what you watch, like, share and pause on, then serves you more of it. More watch time means more of the same content, which is how you end up in a very niche corner of the internet.",
   facts:["Watch time often matters more than likes.","Your feed is different from your friend’s feed.","Clearing your history or tapping Not Interested can reset the vibe."],
   keys:["algorithm","watch","like","share","feed","niche"],
   qs:[{q:"What does the algorithm track?",o:["Your watch time and likes","Your shoe size","Your wifi password"],a:0},{q:"More watch time usually means…",o:["Less of that content","More of that content","A phone update"],a:1},{q:"A niche corner of the internet is…",o:["A very specific community","A broken app","A paid plan"],a:0}]},
 { id:"money", title:"The 50/30/20 Budget", text:"The 50/30/20 rule keeps money simple. Half your income covers needs like rent, data and transport. Thirty percent goes to wants like takeaways and streaming. The last twenty percent goes to savings or debt. Pay yourself first and automate it so future you says thanks.",
   facts:["Needs are things you can’t skip, wants are things you’d miss.","Small automatic savings beat big occasional ones.","An emergency fund of three months of needs is a solid first goal."],
   keys:["50","30","20","needs","wants","savings"],
   qs:[{q:"In 50/30/20, what is the 20 for?",o:["Savings or debt","Takeaways","Airtime"],a:0},{q:"Which one is a need?",o:["Streaming plan","Rent","Sneaker drop"],a:1},{q:"Pay yourself first means…",o:["Save before you spend","Spend, then save leftovers","Lend to friends"],a:0}]}
];
const QS = [t=>"In one sentence, what is "+t+"? Pretend I’m brand new here.", t=>"Okay, but why does "+t+" matter? Who needs to know this?", t=>"Give me a real-life example of "+t+", something from your day or your feed.", t=>"What do people usually get wrong about "+t+"?", t=>"Last one. How would you explain "+t+" to a friend in a group chat?"];
const REACT = ["Ooh, interesting.","Wait, that makes sense.","Ha, okay, I see it.","Good one, I wouldn’t have guessed."];
const hashTab = () => { const t = (location.hash || "").slice(1); return TABS.some(x => x[0] === t) ? t : "learn"; };

function Bot({ children }) { return h("div",{className:"bot"}, h("div",{className:"face"},h("i"),h("i")), h("div",{className:"bubble"},children)); }
function Mark() {
  return h("svg",{className:"mark",viewBox:"0 0 64 64"},
    h("defs",null,h("linearGradient",{id:"lg",x1:0,y1:0,x2:1,y2:1},h("stop",{offset:"0",stopColor:"#5a1a12"}),h("stop",{offset:".55",stopColor:"#a2562c"}),h("stop",{offset:"1",stopColor:"#e3b255"}))),
    h("g",{stroke:"url(#lg)",strokeWidth:3,fill:"none",strokeLinecap:"round"},h("path",{d:"M32 32L12 14M32 32L52 14M32 32L12 50M32 32L52 50"})),
    [[12,14,6],[52,14,6],[12,50,6],[52,50,6],[32,32,10]].map((c,i)=>h("circle",{key:i,cx:c[0],cy:c[1],r:c[2],fill:"url(#lg)"})));
}

function Learn({ lesson, setLesson, go }) {
  const L = LESSONS[lesson];
  return h("div",null,
    h("div",{className:"steps"}, [["learn","1. Learn","Read a quick, no-boring lesson."],["talk","2. Explain","Teach SYNA in your own words."],["memory","3. SYNA remembers","Once it gets it, it saves it for next time."]].map(s=>
      h("div",{key:s[0],className:"step"},h("div",{className:"ico"},h(Icon,{n:s[0]})),h("b",null,s[1]),h("span",null,s[2])))),
    h("div",{className:"card"},
      h("h2",null,"Pick a topic"),
      h("div",{className:"chips"}, LESSONS.map((l,i)=>h("button",{key:l.id,className:"chip"+(i===lesson?" on":""),onClick:()=>setLesson(i)},l.title))),
      h("h2",null,L.title), h("p",null,L.text),
      h("b",null,"Quick facts"), h("ul",null,L.facts.map((f,i)=>h("li",{key:i},f))),
      h("button",{className:"btn",onClick:()=>go("teach")},"Teach SYNA this lesson"),
      " ", h("button",{className:"btn ghost",onClick:()=>go("talk")},"Chat with SYNA instead")));
}

const bus = { v:"rest", emo:"neutral", talk:false, full:true, voiceOn:true, subs:new Set(), set(p){ Object.assign(this,p); this.subs.forEach(f=>f()); } };
function useBus(){ const [,f] = useState(0); useEffect(()=>{ const s=()=>f(n=>n+1); bus.subs.add(s); return ()=>bus.subs.delete(s); },[]); return bus; }
const SH = {
 M:"M109 160 Q120 162 131 160 Q120 164 109 160Z",
 A:"M107 155 Q120 151 133 155 Q131 177 120 178 Q109 177 107 155Z",
 E:"M105 157 Q120 160 135 157 Q120 169 105 157Z",
 O:"M113 160 Q113 150 120 150 Q127 150 127 160 Q127 170 120 170 Q113 170 113 160Z",
 U:"M115 160 Q115 154 120 154 Q125 154 125 160 Q125 166 120 166 Q115 166 115 160Z",
 F:"M108 157 Q120 155 132 157 Q120 163 108 157Z",
 C:"M110 159 Q120 157 130 159 Q120 166 110 159Z" };
const TEETH = { A:1, E:1, F:1, C:1 }, HAPPY = "M104 155 Q120 178 136 155 Q120 161 104 155Z";
const MAP = { th:"C", sh:"U", ch:"U", ph:"F", oo:"U", ee:"E", ea:"E", ou:"O", ow:"O", oa:"O", ai:"E", ay:"E", a:"A", e:"E", i:"E", y:"E", o:"O", u:"U", m:"M", b:"M", p:"M", f:"F", v:"F", w:"U", q:"U" };
function visemes(w){
  w = w.toLowerCase().replace(/[^a-z]/g,"");
  if (w.length > 3 && /[^aeiou]e$/.test(w)) w = w.slice(0,-1);
  const out = [];
  (w.match(/th|sh|ch|ph|oo|ee|ea|ou|ow|oa|ai|ay|[a-z]/g) || []).forEach(t => { const v = MAP[t] || "C"; if (!out.length || out[out.length-1][0] !== v) out.push([v, "AEOU".includes(v) ? 1.5 : v === "C" ? .7 : .9]); });
  return out;
}
let timers = [], VOICE = null;
const clearT = () => { timers.forEach(clearTimeout); timers = []; };
function playWord(word, dur){
  const seq = visemes(word); if (!seq.length) return;
  const tot = seq.reduce((s,x)=>s+x[1],0); let t = 0;
  seq.forEach(([v,w]) => { timers.push(setTimeout(()=>bus.set({v}), t)); t += dur*w/tot; });
  timers.push(setTimeout(()=>bus.set({v:"C"}), t));
}
function timedAll(text, mspc){
  clearT(); let t = 0;
  text.split(/\s+/).forEach(w => { const d = Math.max(140, w.length*mspc); timers.push(setTimeout(()=>playWord(w,d), t)); t += d + (/[.,?!]$/.test(w) ? 240 : 60); });
  timers.push(setTimeout(()=>bus.set({talk:false,v:"rest"}), t+120));
}
function pickVoice(){
  const vs = speechSynthesis.getVoices();
  VOICE = vs.find(v=>/^en/i.test(v.lang) && /female|zira|samantha|susan|hazel|karen|aria|jenny|moira|tessa|google uk english female/i.test(v.name)) || vs.find(v=>/^en/i.test(v.lang)) || null;
}
try { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; } catch (e) {}
function speak(text, emo){
  clearT(); try { speechSynthesis.cancel(); } catch (e) {}
  bus.set({ emo, talk:true, v:"rest" });
  if (!bus.voiceOn || !window.speechSynthesis) { timedAll(text, 72); return; }
  const u = new SpeechSynthesisUtterance(text);
  if (VOICE) u.voice = VOICE;
  u.pitch = { sad:.95, angry:1, happy:1.35 }[emo] || 1.2;
  u.rate = { sad:.85, angry:1.05 }[emo] || .97;
  let n = 0, last = 0, prev = 0, mspc = 72/u.rate;
  u.onboundary = e => {
    if (e.name && e.name !== "word") return; n++;
    const now = performance.now();
    if (last && prev) { const m = (now-last)/prev; if (m > 30 && m < 250) mspc = mspc*.5 + m*.5; }
    last = now;
    const m = text.slice(e.charIndex).match(/^[A-Za-z’']+/), w = m ? m[0] : "";
    prev = w.length + 1; clearT(); playWord(w, Math.max(120, w.length*mspc));
  };
  u.onend = u.onerror = () => { clearT(); bus.set({talk:false,v:"rest"}); };
  u.onstart = () => setTimeout(() => { if (n === 0 && bus.talk) timedAll(text, mspc); }, 450);
  try { speechSynthesis.speak(u); } catch (e) { timedAll(text, 72); }
}

const BR = {
 neutral:["M94 114 Q104 109 114 113","M126 113 Q136 109 146 114"],
 curious:["M94 112 Q104 107 114 111","M126 105 Q136 100 146 107"],
 happy:["M94 112 Q104 104 114 111","M126 111 Q136 104 146 112"],
 sad:["M94 118 Q104 112 114 107","M126 107 Q136 112 146 118"],
 angry:["M94 107 Q104 112 114 119","M126 119 Q136 112 146 107"] };
const WRAP = "M79 124 Q78 84 120 76 Q162 84 161 124 Q150 104 120 102 Q90 104 79 124Z";
const SK = "#8e5a3b", DK = "#2b140d", PINK = "#f4cfe0", JEAN = "#3d6cb0";
const ln = (x1,y1,x2,y2,c,w) => h("line",{x1,y1,x2,y2,stroke:c,strokeWidth:w,strokeLinecap:"round"});

function Avatar(){
  const b = useBus(), emo = b.emo, v = b.v;
  const [bl,br] = BR[emo], ry = { neutral:10, curious:11, sad:8, angry:6, happy:10 }[emo];
  const open = b.talk && v !== "rest" && SH[v];
  const d = open ? SH[v] : (emo === "happy" ? HAPPY : null);
  const teeth = open ? TEETH[v] : emo === "happy";
  const restD = { neutral:"M109 160 Q120 165 131 160", curious:"M110 162 Q121 161 130 157", sad:"M109 165 Q120 156 131 165", angry:"M109 164 Q120 160 131 164" }[emo];
  const cu = emo === "curious" ? 2 : 0;
  const eye = x => emo === "happy"
    ? h("path",{key:x,d:`M${x-9} 129 Q${x} 118 ${x+9} 129`,stroke:DK,strokeWidth:3,fill:"none",strokeLinecap:"round"})
    : h("g",{key:x},h("ellipse",{cx:x,cy:128,rx:9,ry,fill:"#fff"}),h("circle",{cx:x+cu,cy:128-cu,r:5.5,fill:DK}),h("circle",{cx:x+cu+2,cy:125-cu,r:1.8,fill:"#fff"}),h("path",{d:`M${x-10} 128 Q${x} ${126-ry-3} ${x+10} 128`,stroke:DK,strokeWidth:2,fill:"none"}));
  const mouth = d
    ? h("g",null,h("clipPath",{id:"mc"},h("path",{d})),h("path",{d,fill:"#5a1a12",stroke:"#7a2f2f",strokeWidth:2}),h("rect",{x:105,y:150,width:30,height:7,fill:"#fff",clipPath:"url(#mc)",opacity:teeth?1:0}))
    : h("path",{d:restD,stroke:"#7a2f2f",strokeWidth:3,fill:"none",strokeLinecap:"round"});
  const cheek = { happy:["#ff6f8a",.45], angry:["#e0342a",.35] }[emo] || ["#ff7a8a",.12];
  const bun = x => h("g",{key:x},h("circle",{cx:x,cy:104,r:24,fill:"#e6c789"}),h("path",{d:`M${x-16} 96 Q${x} 84 ${x+16} 96 M${x-18} 106 Q${x} 94 ${x+18} 106 M${x-16} 116 Q${x} 104 ${x+16} 116`,stroke:"#b8803f",strokeWidth:3,fill:"none"}),h("path",{d:`M${x-22} 108 Q${x-20} 90 ${x-8} 82`,stroke:"#c8914f",strokeWidth:6,fill:"none",strokeLinecap:"round"}));
  const shoe = (m,x0) => { const X = a => m ? 240-a : a; return h("g",{className:m?"footR":"footL",style:{transformOrigin:X(101)+"px 500px"}},
    h("path",{d:`M${X(80)} 498 L${X(116)} 498 L${X(119)} 518 Q${X(98)} 530 ${X(76)} 524 Q${X(74)} 506 ${X(80)} 498Z`,fill:"#fff",stroke:"#d9d0c4",strokeWidth:1.5}),
    h("path",{d:`M${X(76)} 524 Q${X(98)} 532 ${X(119)} 518`,stroke:"#e3b255",strokeWidth:4,fill:"none",strokeLinecap:"round"}),
    h("path",{d:`M${X(92)} 503 L${X(100)} 507 M${X(90)} 509 L${X(98)} 513`,stroke:"#bbb",strokeWidth:1.5})); };
  return h("svg",{className:"avatar "+emo+(b.talk?" talk":""),viewBox:b.full?"0 0 240 540":"50 60 140 140",role:"img","aria-label":"SYNA, the AI teacher"},
    h("defs",null,h("clipPath",{id:"wr"},h("path",{d:WRAP}))),
    h("ellipse",{cx:120,cy:528,rx:70,ry:7,fill:"rgba(58,18,12,.2)"}),
    h("g",{className:"bodyg"},
      h("path",{d:"M84 318 L119 318 L114 500 L88 500Z",fill:JEAN}), h("path",{d:"M121 318 L156 318 L152 500 L126 500Z",fill:JEAN}),
      h("path",{d:"M101 330 L101 495 M139 330 L139 495",stroke:"#5b8bd0",strokeWidth:1.5,opacity:.6,fill:"none"}),
      shoe(false), shoe(true),
      h("rect",{x:108,y:170,width:24,height:30,fill:"#7a4a30"}),
      h("path",{d:"M80 198 Q120 186 160 198 L156 322 L84 322Z",fill:PINK}),
      h("path",{d:"M84 316 L156 316",stroke:"#e6b0c8",strokeWidth:2}),
      h("path",{d:"M104 193 Q120 212 136 193Z",fill:"#7a4a30"}),
      h("path",{d:"M105 196 Q120 232 135 196",stroke:"#cfd3d8",strokeWidth:1.5,fill:"none"}),
      h("path",{d:"M120 226 Q110 216 108 224 Q110 232 120 228Z M120 226 Q130 216 132 224 Q130 232 120 228Z",fill:"#e8ebef",stroke:"#aeb4bb",strokeWidth:.8}),
      h("g",{className:"armL",style:{transformOrigin:"80px 204px"}},ln(80,206,58,292,SK,13),h("circle",{cx:57,cy:296,r:8,fill:SK}),ln(80,204,72,236,PINK,20)),
      h("g",{className:"armR",style:{transformOrigin:"160px 204px"}},ln(160,206,182,292,SK,13),h("circle",{cx:183,cy:296,r:8,fill:SK}),ln(160,204,168,236,PINK,20)),
      h("g",{className:"headg",style:{transformOrigin:"120px 176px"}},
        bun(72), bun(168),
        h("ellipse",{cx:80,cy:138,rx:6,ry:9,fill:SK}), h("ellipse",{cx:160,cy:138,rx:6,ry:9,fill:SK}), h("circle",{cx:160,cy:146,r:2.5,fill:"#e3b255"}),
        h("ellipse",{cx:120,cy:128,rx:40,ry:46,fill:SK}),
        h("g",{clipPath:"url(#wr)"},h("rect",{x:70,y:70,width:100,height:60,fill:"#12303a"}),
          [["M80 112 Q100 88 124 82","#e0762c"],["M80 120 Q104 96 130 88","#3d7a4a"],["M86 126 Q110 102 140 92","#d84a74"],["M100 128 Q124 106 152 100","#f1e8d5"]].map((s,i)=>h("path",{key:i,d:s[0],stroke:s[1],strokeWidth:5,fill:"none"}))),
        h("ellipse",{cx:120,cy:78,rx:20,ry:11,fill:"#f1e8d5",stroke:"#12303a",strokeWidth:3}), h("path",{d:"M104 78 Q120 70 136 78",stroke:"#e0762c",strokeWidth:4,fill:"none"}),
        h("path",{d:bl,stroke:DK,strokeWidth:3.5,fill:"none",strokeLinecap:"round"}), h("path",{d:br,stroke:DK,strokeWidth:3.5,fill:"none",strokeLinecap:"round"}),
        h("g",{className:"blink",style:{transformOrigin:"120px 128px"}},eye(104),eye(136)),
        h("circle",{cx:92,cy:148,r:7,fill:cheek[0],opacity:cheek[1]}), h("circle",{cx:148,cy:148,r:7,fill:cheek[0],opacity:cheek[1]}),
        h("path",{d:"M115 146 Q120 151 125 146",stroke:"#5e3422",strokeWidth:1.8,fill:"none",strokeLinecap:"round"}),
        mouth,
        emo==="sad" && h("ellipse",{className:"tear",cx:97,cy:140,rx:2.5,ry:4,fill:"#8fd3ff"}))));
}

function Stage(){
  const b = useBus(), NM = { neutral:"Ready", curious:"Curious", happy:"Happy", sad:"Sad", angry:"Angry" };
  return h("div",{className:"stagebox"}, h(Avatar),
    h("div",{className:"chips",style:{justifyContent:"center"}},
      h("span",{className:"saved"},NM[b.emo]),
      h("button",{className:"chip",onClick:()=>bus.set({full:!b.full})},b.full?"Close-up":"Full body"),
      h("button",{className:"chip",onClick:()=>{ if (b.voiceOn) { try { speechSynthesis.cancel(); } catch (e) {} } bus.set({voiceOn:!b.voiceOn}); }},b.voiceOn?"Voice on":"Voice off")),
    h("div",{className:"head",style:{justifyContent:"center"}},h("img",{className:"ph",src:PHOTO,alt:"Reference photo"}),h("small",null,"Look inspired by your photo")));
}

function Talk({ mem, save }) {
  const [topic,setTopic] = useState(""), [on,setOn] = useState(false), [msgs,setMsgs] = useState([]), [step,setStep] = useState(0);
  const [notes,setNotes] = useState([]), [txt,setTxt] = useState(""), [done,setDone] = useState(false), [inp,setInp] = useState("");
  const end = useRef(null);
  useEffect(()=>{ if (end.current) end.current.scrollIntoView({block:"nearest"}); },[msgs]);
  useEffect(()=>()=>{ clearT(); try { speechSynthesis.cancel(); } catch (e) {} bus.set({talk:false,v:"rest",emo:"neutral"}); },[]);
  const start = t => {
    t = t.trim(); if (!t) return;
    const old = mem.find(m => m.topic.toLowerCase() === t.toLowerCase());
    const m = [{f:"b",t:"Ooh, "+t+". I’m curious! I’m new to this, so please explain it like I’m a total beginner."}];
    if (old) m.unshift({f:"b",t:"Wait, I remember this. You told me: “"+old.notes[0]+"”. Let’s build on it."});
    m.push({f:"b",t:QS[0](t)});
    setTopic(t); setMsgs(m); setStep(0); setNotes([]); setDone(false); setOn(true);
    speak(m.map(x=>x.t).join(" "),"curious");
  };
  const reply = (m,t,emo) => { setMsgs([...m,{f:"b",t}]); speak(t,emo); };
  const send = () => {
    const v = txt.trim(); if (!v || done) return; setTxt("");
    const m = [...msgs,{f:"m",t:v}], words = v.split(/\s+/), long = words.filter(x=>x.replace(/\W/g,"").length>=4).length;
    if (words.length < 4) return reply(m,"Hey! Be specific. I can’t learn from a few words. Tell me properly.","angry");
    if (words.length < 8 || long < 3) return reply(m,"Hmm, I didn’t really understand that. Can you explain it a bit more?","sad");
    const n = [...notes,v], s = step+1; setNotes(n);
    if (s < QS.length) { setStep(s); reply(m,REACT[step%REACT.length]+" "+QS[s](topic),"curious"); }
    else { setDone(true); save({topic,notes:n,date:new Date().toLocaleDateString()}); reply(m,"Oohh, now I understand! "+topic+" makes sense. Thank you, teacher. I’ve saved this to my memory for next time.","happy"); }
  };
  const right = !on ? h("div",null,
    h("h2",null,"Talk to SYNA"),
    h("p",null,"SYNA asks curious questions until she understands. Be specific, or she gets upset. When she gets it, she saves it."),
    mem.length>0 && h("div",null,h("b",null,"SYNA remembers:"),h("div",{className:"chips"},mem.map(e=>h("button",{key:e.topic,className:"chip found",onClick:()=>start(e.topic)},e.topic)))),
    h("input",{className:"in",value:inp,placeholder:"What do you want to teach SYNA?",onChange:e=>setInp(e.target.value),onKeyDown:e=>{if(e.key==="Enter")start(inp);}}),
    h("div",{className:"chips"},LESSONS.map(l=>h("button",{key:l.id,className:"chip",onClick:()=>start(l.title)},l.title))),
    h("button",{className:"btn",disabled:!inp.trim(),onClick:()=>start(inp)},"Start talking"))
  : h("div",null,
    h("small",null,done?"Understood and saved":"Topic: "+topic+" · question "+(step+1)+" of "+QS.length),
    h("div",{className:"msgs"},msgs.map((m,i)=>h("div",{key:i,className:"row"+(m.f==="m"?" me":"")},h("div",{className:"bubble"},m.t))),h("div",{ref:end})),
    done ? h("div",{className:"send"},h("span",{className:"saved"},"Saved to memory"),h("button",{className:"btn ghost",onClick:()=>{setOn(false);setInp("");bus.set({emo:"neutral"});}},"Teach something new"))
    : h("div",{className:"send"},h("input",{className:"in",value:txt,placeholder:"Type your answer…",onChange:e=>setTxt(e.target.value),onKeyDown:e=>{if(e.key==="Enter")send();}}),h("button",{className:"btn",onClick:send},"Send")));
  return h("div",{className:"card"},h("div",{className:"stage"},h(Stage),right));
}

function Teach({ lesson, go, save }) {
  const L = LESSONS[lesson];
  const [txt,setTxt] = useState(""), [res,setRes] = useState(null);
  useEffect(()=>{ setTxt(""); setRes(null); },[lesson]);
  const check = () => {
    const t = txt.toLowerCase();
    const found = L.keys.filter(k => t.includes(k)), missed = L.keys.filter(k => !t.includes(k));
    const pct = Math.round(found.length / L.keys.length * 100);
    if (pct >= 80) save({topic:L.title,notes:[txt.trim()],date:new Date().toLocaleDateString()});
    setRes({ pct, found, missed });
  };
  const msg = !res ? "Hi! I’m SYNA. Explain “" + L.title + "” to me in your own words, like I’ve never heard of it." :
    res.pct >= 80 ? "I understand it now. Thank you, teacher! I’ve saved it to my memory." :
    "Thanks! I understood " + res.pct + "%. Can you tell me more about " + res.missed[0] + "?";
  return h("div",{className:"card"},
    h("h2",null,"Teach SYNA: " + L.title),
    h(Bot,null,msg),
    h("textarea",{value:txt,onChange:e=>setTxt(e.target.value),placeholder:"Type what you learned…"}),
    h("button",{className:"btn",disabled:txt.trim().length<10,onClick:check},"Teach SYNA"),
    res && h("div",null, h("div",{className:"meter"},h("div",{style:{width:res.pct+"%"}})),
      h("div",{className:"chips"}, L.keys.map(k=>h("span",{key:k,className:"chip"+(res.found.includes(k)?" found":"")},(res.found.includes(k)?"Got it: ":"Missing: ")+k))),
      h("button",{className:"btn",onClick:()=>go("quiz")},"SYNA has questions for you")));
}

const CONF = ['#e3b255','#a2562c','#5a1a12','#f3d58a'];
function levelQs(L){
  const others = LESSONS.filter(x=>x.id!==L.id), cap = s => s.charAt(0).toUpperCase()+s.slice(1);
  const keyPool = others.flatMap(x=>x.keys), factPool = others.flatMap(x=>x.facts), out = L.qs.map(q=>({...q}));
  L.keys.forEach((k,n)=>{ const o = [keyPool[(n*3)%keyPool.length],keyPool[(n*3+7)%keyPool.length]].map(cap); o.splice(n%3,0,cap(k)); out.push({q:'Which of these belongs to '+L.title+'?',o,a:n%3}); });
  L.facts.forEach((f,n)=>{ const o = [factPool[(n*2)%factPool.length],factPool[(n*2+5)%factPool.length]]; o.splice((n+1)%3,0,f); out.push({q:'Which statement is true about '+L.title+'?',o,a:(n+1)%3}); });
  return out;
}
function Quiz({ lesson, go }) {
  const L = LESSONS[lesson], Q = React.useMemo(()=>levelQs(L),[lesson]);
  const [i,setI] = useState(0), [pick,setPick] = useState(null), [score,setScore] = useState(0), [sec,setSec] = useState(10);
  const fin = i >= Q.length;
  useEffect(()=>{ setI(0); setPick(null); setScore(0); },[lesson]);
  useEffect(()=>{ if (!fin) return; setSec(10); const t = setInterval(()=>setSec(s=>s-1),1000); return ()=>clearInterval(t); },[fin]);
  useEffect(()=>{ if (fin && sec <= 0) go('learn'); },[fin,sec]);
  if (fin) {
    const p = score/Q.length, tier = p >= .85 ? 'Gold' : p >= .6 ? 'Silver' : 'Bronze';
    return h('div',{className:'card conf'},
      CONF.concat(CONF,CONF,CONF).map((c,n)=>h('i',{key:n,style:{left:(n*6+2)+'%',animationDelay:(n%6*.4)+'s',background:c}})),
      h('svg',{viewBox:'0 0 64 64',style:{width:96,height:96,position:'relative'}},h('defs',null,h('linearGradient',{id:'tg',x1:0,y1:0,x2:1,y2:1},h('stop',{offset:'0',stopColor:'#f3d58a'}),h('stop',{offset:'1',stopColor:'#a2562c'}))),h('path',{d:'M20 8h24v16a12 12 0 0 1-24 0z',fill:'url(#tg)'}),h('path',{d:'M20 12H10c0 10 4 14 11 15M44 12h10c0 10-4 14-11 15',stroke:'#e3b255',strokeWidth:3,fill:'none',strokeLinecap:'round'}),h('rect',{x:28,y:36,width:8,height:10,fill:'#e3b255'}),h('rect',{x:20,y:46,width:24,height:7,rx:2,fill:'url(#tg)'})),
      h('h2',null,tier+' Teacher'),
      h('p',null,'You cleared all 10 levels of '+L.title+' and got '+score+' of '+Q.length+' right. Every level done is a win. Here’s your reward.'),
      h('p',{className:'link'},'Taking you home in '+Math.max(sec,0)+' seconds…'),
      h('button',{className:'btn',onClick:()=>go('learn')},'Back to home'));
  }
  const q = Q[i], lvl = i < 3 ? 1 : i-1;
  return h('div',{className:'card'},
    h('h2',null,'Level '+lvl+' of 10 · '+L.title),
    h('div',{className:'meter'},h('div',{style:{width:(i/Q.length*100)+'%'}})),
    h(Bot,null,q.q),
    q.o.map((o,n)=>h('button',{key:n,disabled:pick!==null,className:'opt'+(pick!==null?(n===q.a?' ok':(n===pick?' bad':'')):''),onClick:()=>{ if (pick!==null) return; setPick(n); if (n===q.a) setScore(s=>s+1); }},o)),
    pick !== null && h('button',{className:'btn',onClick:()=>{setI(i+1);setPick(null);}},i+1<Q.length?'Next':'Claim my reward'));
}
function QuizOld({ lesson }) {
  const L = LESSONS[lesson];
  const [i,setI] = useState(0), [pick,setPick] = useState(null), [score,setScore] = useState(0);
  useEffect(()=>{ setI(0); setPick(null); setScore(0); },[lesson]);
  if (i >= L.qs.length) return h("div",{className:"card"}, h("h2",null,"Quiz done"),
    h(Bot,null, score === L.qs.length ? "Perfect score! You’re a brilliant teacher." : "You got " + score + " of " + L.qs.length + ". Re-read the lesson and try again!"),
    h("button",{className:"btn",onClick:()=>{setI(0);setPick(null);setScore(0);}},"Try again"));
  const q = L.qs[i];
  const choose = n => { if (pick !== null) return; setPick(n); if (n === q.a) setScore(s=>s+1); };
  return h("div",{className:"card"},
    h("h2",null,L.title+" quiz (" + (i+1) + "/" + L.qs.length + ")"),
    h(Bot,null,q.q),
    q.o.map((o,n)=>h("button",{key:n,disabled:pick!==null,className:"opt"+(pick!==null?(n===q.a?" ok":(n===pick?" bad":"")):""),onClick:()=>choose(n)},o)),
    pick !== null && h("button",{className:"btn",onClick:()=>{setI(i+1);setPick(null);}},i+1<L.qs.length?"Next question":"See my score"));
}

function Memory({ mem, clear }) {
  return h("div",{className:"card"},
    h("h2",null,"SYNA’s memory"),
    h("p",null,"What SYNA understood is saved on this device only, so it can pick up where you left off."),
    mem.length === 0 && h("p",null,"Nothing saved yet. Teach SYNA something and it will show up here."),
    mem.map(e=>h("div",{key:e.topic,className:"step",style:{marginBottom:10}},h("b",null,e.topic),h("span",null,"Saved "+e.date),h("ul",null,e.notes.map((n,i)=>h("li",{key:i},n))))),
    mem.length>0 && h("button",{className:"btn ghost",onClick:clear},"Forget everything"));
}

function Guide() {
  const ref = useRef(null);
  const [link,setLink] = useState(GUIDE_URL), ok = /^https?:\/\/\S+\.\S+/.test(link.trim());
  useEffect(()=>{
    if (!ref.current || !window.QRCode) return;
    ref.current.innerHTML = "";
    if (ok) new QRCode(ref.current,{text:link.trim(),width:240,height:240,colorDark:"#3a120c",colorLight:"#fff8e8",correctLevel:QRCode.CorrectLevel.H});
  },[link,ok]);
  return h("div",{className:"card"},
    h("h2",null,"How to use SYNAPTHA"),
    h("div",{className:"qr"}, h("div",{className:"qrbox",ref,style:ok?null:{display:"none"}}),
      h("div",{style:{flex:"1 1 240px"}}, h("input",{className:"in",value:link,placeholder:"Paste your guide page link, e.g. https://yourname.github.io/synaptha-guide/",onChange:e=>setLink(e.target.value)}),h("p",{className:"link"},ok?"QR leads to: "+link.trim():"Paste your link above and the QR code appears. Press and hold (or right-click) the QR to save it as an image."),
        h("ol",null,
          h("li",null,"Open ",h("b",null,"Learn")," and pick a topic."),
          h("li",null,"Go to ",h("b",null,"Talk to SYNA"),". It asks curious questions, you answer in your own words."),
          h("li",null,"When SYNA understands, it saves the topic to ",h("b",null,"Memory"),"."),
          h("li",null,"Use ",h("b",null,"Teach")," and ",h("b",null,"Quiz")," to test yourself.")))));
}

function App() {
  const load = () => { try { return JSON.parse(localStorage.getItem("synaptha:mem") || "[]"); } catch (e) { return []; } };
  const [tab,setTab] = useState(hashTab()), [lesson,setLesson] = useState(0), [mem,setMem] = useState(load);
  useEffect(()=>{ const f=()=>setTab(hashTab()); window.addEventListener("hashchange",f); return ()=>window.removeEventListener("hashchange",f); },[]);
  const go = t => { location.hash = t; setTab(t); window.scrollTo({top:0,behavior:"smooth"}); };
  const save = e => setMem(p => { const n = [e,...p.filter(x=>x.topic.toLowerCase()!==e.topic.toLowerCase())].slice(0,30); try { localStorage.setItem("synaptha:mem",JSON.stringify(n)); } catch (x) {} return n; });
  const clear = () => { setMem([]); try { localStorage.removeItem("synaptha:mem"); } catch (x) {} };
  return h("div",{className:"wrap"},
    h("header",null, h(Mark), h("h1",{className:"logo"},"SYNAPTHA"), h("p",{className:"caption"},"“" + CAPTION + "”"),
      h("span",{className:"by"},"Rethabile Velelo, founder of Velelo Technology")),
    h("nav",null, TABS.map(([id,label])=>h("button",{key:id,className:tab===id?"on":"",onClick:()=>go(id)},h(Icon,{n:id}),label))),
    tab==="learn" && h(Learn,{lesson,setLesson,go}),
    tab==="talk" && h(Talk,{mem,save}),
    tab==="teach" && h(Teach,{lesson,go,save}),
    tab==="quiz" && h(Quiz,{lesson,go}),
    tab==="memory" && h(Memory,{mem,clear}),
    tab==="guide" && h(Guide),
    h("footer",null,"SYNAPTHA · Humans teach, robots learn · © Velelo Technology"));
}
ReactDOM.createRoot(document.getElementById("root")).render(h(App));
