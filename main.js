{
const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion:reduce)');
let lang = 'it';

/* ---------- Testi ---------- */
const EN = {
  n1:'Research', n2:'Papers', n3:'Code',
  lead:'I study how information hides where nobody looks: in the load of a GPU, in the colours the eye cannot see.',
  wl:'Wavelength',
  h1:'A GPU that whispers',
  p1a:'Two programs that are not allowed to talk share the same graphics card. The first makes it work in two different ways, one for zero and one for one. The second watches power and utilisation, and a trained model rebuilds the message.',
  p1b:'Type a word, then raise the interference and see when the channel gives way.',
  l1:'Read the paper, ITASEC 2025', send:'Transmit', recv:'Received', noise:'Interference on the card',
  h2:'The metal that thinks it is a leaf',
  p2a:'A hyperspectral image records hundreds of colours for every pixel. That curve is a signature: it tells sheet metal from a meadow even when they look the same to the eye.',
  p2b:'In my PhD I study how little it takes to fool a classifier, and which bands matter most to its decision. Move the slider and watch for the moment it changes its mind.',
  l2:'Read the explainable AI paper, 2022', mix:'Camouflage', seen:'The classifier sees',
  n2b:'Signatures drawn for illustration. The comparison uses the spectral angle, computed here in your browser.',
  h3:'A watermark that is not there',
  p3a:'An ordinary watermark changes the image to protect it. Zero-watermarking does not touch a single pixel: it combines the mark with features of the image and stores the result elsewhere.',
  p3b:'To verify, you repeat the calculation. If someone has altered the data, the mark comes back in pieces. Try it: rub your finger over the image.',
  l3:'Read the paper, WHISPER 2026', c1:'The image: alter it', c2:'The rebuilt mark',
  dmg:'Alter at random', rst:'Restore', n3b:'Simplified version, with a single feature per block.',
  sch:'Full list and current citations on', h4b:'Software, data and reports',
  h7:'My story, layer by layer', cvp:'Like the cube: the present on top, and below it what holds it up. Tap a layer to open it.',
  h4:'Papers', h5:'Open code', h6:'About me',
  a1:'I am a PhD candidate in cybersecurity. My thesis is titled “Information Hiding and Protection in High-Dimensional Systems”.',
  a2:'I work as an IT technical officer at the Centre for Higher Defence Studies (CASD) in Rome. Before that I worked on artificial intelligence and high-performance computing at the Italian National Research Council.',
  disc:'Personal site. Opinions are my own and do not bind my employer.'
};
const IT = {};
document.querySelectorAll('[data-i]').forEach(e => IT[e.dataset.i] = e.textContent);
const t = (it, en) => lang === 'it' ? it : en;

/* ---------- Articoli e codice ---------- */
// anno, titolo, autori, sede, link, tipo BibTeX, campi extra
const DL = 'De Lucia, Gianluca', LA = 'Lapegna, Marco', RO = 'Romano, Diego';
const PUBS = [
  [2026,'Zero-Watermarking for Hyperspectral Images: Experiments and Robustness Evaluation',[DL,'Merlo, Alessio',RO],'WHISPER, ITASEC & SERICS 2026','https://ceur-ws.org/Vol-4329/paper5.pdf','inproceedings',{series:'CEUR Workshop Proceedings',volume:4329}],
  [2025,'A GPU Covert Channel Based on Workload Manipulation Through the CuPy Library',[DL,'Merlo, Alessio','Caviglione, Luca'],'ITASEC & SERICS 2025','https://ceur-ws.org/Vol-3962/paper11.pdf','inproceedings',{series:'CEUR Workshop Proceedings',volume:3962}],
  [2025,'Analysis and Mitigation of Soft-errors in GPU-accelerated Hyperspectral Image Classifiers',['Abed, Sergiu-Mohamed','Guerrero-Balaguera, Juan-David','Rodriguez Condia, Josie E.',DL,LA,'Sonza Reorda, Matteo'],'IEEE DDECS 2025','https://doi.org/10.1109/DDECS63720.2025.11006812','inproceedings',{pages:'131--134'}],
  [2024,'KneeBones3Dify: Open-source software for segmentation and 3D reconstruction of knee bones from MRI data',['Maddalena, Lucia',RO,'Gregoretti, Francesco',DL,'Antonelli, Laura','Soscia, Ernesto','Pontillo, Gabriele','Langella, Carla','Fazioli, Flavio','Giusti, Carla','Varriale, Rosario'],'SoftwareX','https://doi.org/10.1016/j.softx.2024.101854','article',{volume:27,pages:'101854'}],
  [2024,'Deploying AI-Based Environmental Monitoring Applications at the Edge: Two Case Studies',[DL,'Laccetti, Giuliano',LA,'Montella, Raffaele',RO],'PPAM 2024','https://doi.org/10.1007/978-3-031-85700-3_16','inproceedings',{pages:'221--235'}],
  [2023,'Unlocking the potential of edge computing for hyperspectral image classification: An efficient low-energy strategy',[DL,LA,RO],'Future Generation Computer Systems','https://doi.org/10.1016/j.future.2023.05.003','article',{volume:147,pages:'207--218'}],
  [2022,'Towards explainable AI for hyperspectral image classification in Edge Computing environments',[DL,LA,RO],'Computers and Electrical Engineering','https://doi.org/10.1016/j.compeleceng.2022.108381','article',{volume:103,pages:'108381'}],
  [2022,'A GPU Accelerated Hyperspectral 3D Convolutional Neural Network Classification at the Edge with Principal Component Analysis Preprocessing',[DL,LA,RO],'PPAM 2022','https://doi.org/10.1007/978-3-031-30445-3_11','inproceedings',{pages:'127--138'}]
];
const amp = s => s.replace(/&/g,'&amp;'), short = a => a.replace(/^(.+), (\S).*$/, '$2. $1');
const bib = ([y,ti,au,ve,u,ty,x]) => {
  const f = {title:`{${ti}}`, author:au.join(' and '), [ty === 'article' ? 'journal' : 'booktitle']:ve.replace(/&/g,'\\&'), year:y, ...x, ...(u.includes('doi.org/') ? {doi:u.split('doi.org/')[1]} : {url:u})};
  return `@${ty}{${au[0].split(',')[0].replace(/\W/g,'').toLowerCase()}${y}${ti.replace(/^(A|An|The|Towards) /,'').match(/\w+/)[0].toLowerCase()},\n` + Object.entries(f).map(([k,v]) => `  ${k} = {${v}}`).join(',\n') + '\n}';
};
const drawPubs = () => $('pubs').innerHTML = PUBS.map((p,i) =>
  `<li><time>${p[0]}</time><div><h3 lang="en">${p[1]}</h3><p>${p[2].map(short).join(', ')}. ${amp(p[3])}</p><div class="act"><a href="${p[4]}">${t('Leggi','Read')}</a><button data-b="${i}">${t('Copia BibTeX','Copy BibTeX')}</button></div></div></li>`).join('');
$('pubs').addEventListener('click', async e => {
  const b = e.target.closest('[data-b]'); if (!b) return;
  try { await navigator.clipboard.writeText(bib(PUBS[b.dataset.b])); b.textContent = t('BibTeX copiato','BibTeX copied'); }
  catch { b.textContent = t('Copia non consentita dal browser','Your browser blocked copying'); }
  setTimeout(() => b.textContent = t('Copia BibTeX','Copy BibTeX'), 2200);
});
const OTH = [
  ['KneeBones3Dify 1.0','Software, 2024','Software, 2024','https://iris.cnr.it/handle/20.500.14243/532638'],
  ['KneeBones3Dify-Annotated-Dataset v1.0.0','Dataset, 2024','Dataset, 2024','https://iris.cnr.it/handle/20.500.14243/532679'],
  ['PCAHyperspectralClassifier','Software, 2024','Software, 2024','https://iris.cnr.it/handle/20.500.14243/532834'],
  ['3D reconstruction of patient-specific models from MRI data for knee replacement surgery','Rapporto tecnico ICAR-CNR, 2023','ICAR-CNR technical report, 2023','']
];
const drawOth = () => $('oth').innerHTML = OTH.map(o => `<li><b lang="en">${o[3] ? `<a href="${o[3]}">${o[0]}</a>` : o[0]}</b><p>${t(o[1],o[2])}</p></li>`).join('');

/* ---------- CV a strati: nove, come quelli del cubo ---------- */
const NA = ['Università di Napoli Federico II','University of Naples Federico II'];
const LAYERS = [
  ['#0f3a42',1,'2025 – ',['Funzionario tecnico per l’informatica','IT Technical Officer'],['Centro Alti Studi per la Difesa, Roma','Centre for Higher Defence Studies, Rome'],
    [['Infrastrutture informatiche, reti e sistemi audiovisivi.','IT infrastructure, networks and audiovisual systems.'],['Pianificazione tecnologica e documentazione tecnica per gli acquisti pubblici.','Technology planning and technical documentation for public procurement.']]],
  ['#ffffff',0,'2023 – ',['Dottorato in Cybersecurity','PhD in Cybersecurity'],['CASD, Scuola Superiore Universitaria. Supervisore: Alessio Merlo','CASD, Scuola Superiore Universitaria. Supervisor: Alessio Merlo'],
    [['Covert channel su GPU, decodificati da un modello addestrato sulle metriche hardware.','GPU covert channels, decoded by a model trained on hardware metrics.'],['Classificazione iperspettrale con IA spiegabile, camouflage e uno zero-watermarking che ne rileva le manomissioni.','Hyperspectral classification with explainable AI, camouflage, and zero-watermarking that detects its tampering.']]],
  ['#f6a9c0',0,'2022 – 2023',['Assegnista di ricerca','Research Fellow'],['ICAR-CNR, Istituto di Calcolo e Reti ad Alte Prestazioni','ICAR-CNR, Institute for High-Performance Computing and Networking'],
    [['Progetto MEDIA: risonanza magnetica per la diagnostica prima e dopo l’impianto di protesi.','MEDIA project: MRI imaging before and after prosthesis implants.'],['Segmentazione e modelli 3D delle ossa per impianti su misura, con Python, PyTorch e CUDA.','Bone segmentation and 3D models for patient-specific implants, with Python, PyTorch and CUDA.']]],
  ['#d42a66',1,'2022 – 2023',['Quantum computing e HPC','Quantum computing and HPC'],['Quantum Computing Academy, Napoli. HPC Summer School, Pavia','Quantum Computing Academy, Naples. HPC Summer School, Pavia'],
    [['Qiskit, mitigazione dell’errore, algoritmi di Grover e Shor, QAOA, crittografia quantistica.','Qiskit, error mitigation, Grover’s and Shor’s algorithms, QAOA, quantum cryptography.'],['CUDA, OpenMP e cluster computing su Marconi100.','CUDA, OpenMP and cluster computing on Marconi100.']]],
  ['#f28a45',0,'2020 – 2021',['Tutor accademico','Academic Tutor'],NA,[['Esercitazioni di Fondamenti e Laboratorio di Programmazione.','Exercise classes for Fundamentals of Programming and Programming Laboratory.']]],
  ['#f3c63b',0,'2019 – 2021',['Laurea magistrale in Informatica, 110/110','MSc in Computer Science, 110/110'],NA,[['Tesi sulla classificazione iperspettrale con PCA in ambienti edge ad alte prestazioni.','Thesis on hyperspectral classification with PCA in high-performance edge environments.']]],
  ['#6cc79a',0,'2019 – 2020',['Apple Developer Academy','Apple Developer Academy'],NA,[['App iOS, gestione di progetto e lavoro di gruppo.','iOS apps, project management and teamwork.']]],
  ['#5aa5ec',0,'2019',['Sviluppatore web full stack','Full Stack Web Developer'],['DasirTech s.r.l.','DasirTech s.r.l.'],[['Siti web professionali e documentazione software.','Professional websites and software documentation.']]],
  ['#5b3fc0',1,'2014 – 2019',['Laurea triennale in Informatica','BSc in Computer Science'],NA,[['Tesi sul deep learning per classificare immagini istopatologiche del tumore al seno.','Thesis on deep learning to classify breast cancer histopathological images.']]]
];
const SKILLS = [
  [['Programmazione','Programming'],['Python, C/C++, MATLAB','Python, C/C++, MATLAB']],
  [['IA e deep learning','AI and deep learning'],['PyTorch, CNN, immagini mediche e iperspettrali, Grad-CAM','PyTorch, CNNs, medical and hyperspectral imaging, Grad-CAM']],
  [['Cybersecurity','Cybersecurity'],['Covert channel, side channel, information hiding, zero-watermarking','Covert channels, side channels, information hiding, zero-watermarking']],
  [['Calcolo ad alte prestazioni','High-performance computing'],['CUDA, OpenMP, cluster','CUDA, OpenMP, clusters']],
  [['Quantum computing','Quantum computing'],['Qiskit, QML, QAOA','Qiskit, QML, QAOA']],
  [['Lingue','Languages'],['Italiano (madrelingua), inglese (C1)','Italian (native), English (C1)']]
];
function drawCV(){
  const k = lang === 'it' ? 0 : 1, was = [...document.querySelectorAll('#layers details')].map(d => d.open);
  $('layers').innerHTML = LAYERS.map(([c,dk,y,ti,pl,li],i) => `<details class="${dk ? 'dk' : ''}" style="--c:${c};--n:${i}"${(was.length ? was[i] : i === 0) ? ' open' : ''}><summary><b>${y.endsWith('– ') ? y+t('oggi','today') : y}</b><span>${ti[k]}</span><i></i></summary><div class="in"><strong>${pl[k]}</strong><ul>${li.map(l => `<li>${l[k]}</li>`).join('')}</ul></div></details>`).join('');
  $('skills').innerHTML = SKILLS.map(s => `<div><h3>${s[0][k]}</h3><p>${s[1][k]}</p></div>`).join('');
  const a = $('cvA'), b = $('cvB');
  a.href = `cv/CV_DeLucia_${k ? 'EN' : 'IT'}.pdf`; b.href = `cv/CV_DeLucia_${k ? 'IT' : 'EN'}.pdf`;
  a.textContent = t('CV Europass in italiano (PDF)','Europass CV in English (PDF)'); b.textContent = t('CV Europass in inglese (PDF)','Europass CV in Italian (PDF)');
}
const REPOS = [
  ['Cupy-Covert-Channel','Il canale nascosto su GPU, realizzato con CuPy.','The GPU covert channel, built with CuPy.'],
  ['PCAHyperspectralClassifier','Classifica immagini iperspettrali con PCA in CUDA e una rete 3D. Pensato per una NVIDIA Jetson Nano.','Classifies hyperspectral images with CUDA PCA and a 3D network. Designed for an NVIDIA Jetson Nano.'],
  ['KneeBones3Dify','Dalle risonanze del ginocchio a modelli 3D di femore, tibia e rotula, in formato STL.','From knee MRI scans to 3D models of femur, tibia and patella, in STL format.'],
  ['Raytracing-Nvidia-Optix-Project','Un progetto di ray tracing con NVIDIA OptiX.','A ray tracing project with NVIDIA OptiX.']
];
const drawRepos = () => $('repos').innerHTML = REPOS.map(r =>
  `<div><h3><a href="https://github.com/gigernau/${r[0]}">${r[0]}</a></h3><p>${t(r[1],r[2])}</p></div>`).join('');

/* ---------- Paesaggio ---------- */
const FRAG = `
precision highp float;
uniform vec2 R,O;uniform float T,B,V,Z;uniform vec2 M,E,Y;uniform float K;uniform vec3 S1,S2,G1,G2;
const vec3 L=vec3(-.72,.40,-.38);
const vec3 C=vec3(0.,1.75,0.);
float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float box(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
// spazio del cubo: ruota lentamente e si scioglie da un lato
vec4 warp(vec3 p){
  p-=C;p.y-=.08*sin(T*.6);
  p.xz=rot(.62+.12*sin(T*.21)+M.x*.35)*p.xz;
  float d=max(0.,p.x*.8-p.z*.55-.25);
  p.y+=d*d*(.62+.07*sin(T*.7+p.z*2.));
  p.y+=.045*sin(p.x*2.3+T*.9)+.035*sin(p.z*2.9-T*.7);
  float id=clamp(floor(p.y/.215+.5),-4.,4.);
  p.y-=id*.215;
  float s=id-(B*8.-4.);
  p.x+=.62*exp(-s*s*1.4);
  return vec4(p,id);
}
float cube(vec3 p){vec4 q=warp(p);return box(q.xyz,vec3(1.12,.062,1.12),.05)*.62;}
float man(vec3 p){
  p-=vec3(-2.15,0.,-.9);
  float h=length(p-vec3(0,.50,0))-.055;
  vec3 q=p;q.y-=clamp(q.y,.05,.38);
  return min(h,length(q)-.05-.035*smoothstep(.4,.0,p.y));
}
float door(vec3 p){
  p-=vec3(3.1,.95,3.6);p.xz=rot(-.5)*p.xz;
  return max(box(p,vec3(.62,1.05,.07),.01),-box(p,vec3(.48,.92,.3),.0));
}
vec2 map(vec3 p){
  vec2 r=vec2(cube(p),1.);
  float m=man(p);if(m<r.x)r=vec2(m,2.);
  m=door(p);if(m<r.x)r=vec2(m,3.);
  return r;
}
vec3 sky(vec3 d){
  float h=clamp(d.y,0.,1.);
  vec3 c=mix(S2,S1,pow(h,.55));
  vec3 sd=normalize(vec3(Y,1.));
  float n=noise(d.xz/(d.y+.12)*1.1+T*.02)*.6+noise(d.xz/(d.y+.12)*2.7)*.4;
  c=mix(c,vec3(1.),smoothstep(.56,.78,n)*.42*smoothstep(.02,.2,h)*smoothstep(.75,.3,h));
  // l'occhio: segue chi guarda e ogni tanto si chiude
  vec3 er=normalize(cross(vec3(0,1,0),sd)),eu=cross(sd,er);
  vec2 q=vec2(dot(d,er),dot(d,eu))/.155;
  if(d.z>0.&&dot(q,q)<1.1){
    float w=.012,disc=1.-smoothstep(1.-w,1.,length(q));
    vec3 k=mix(S2,vec3(1.),.6);
    float x2=q.x*q.x/.74,up=.56*(1.-x2)*K,lo=-.42*(1.-x2)*mix(.25,1.,K);
    float in_=smoothstep(-w,w,up-q.y)*smoothstep(-w,w,q.y-lo);
    vec2 i=q-E*vec2(.34,.17);float r=length(i),an=atan(i.y,i.x);
    vec3 b=vec3(1.)-.16*smoothstep(-.1,.5,q.y);
    vec3 ir=mix(G1,G2,smoothstep(.12,.34,r))*(.82+.3*noise(vec2(an*7.,r*9.)));
    b=mix(b,ir,1.-smoothstep(.34-w,.34+w,r));
    b=mix(b,vec3(.03,.12,.15),1.-smoothstep(.15,.15+2.*w,r));
    b=mix(b,vec3(1.),1.-smoothstep(.05,.07,length(i-vec2(-.09,.11))));
    k=mix(k,b,in_);
    float lid=abs(q.y-up)-.035*(1.-x2)-.008;
    if(x2<1.03)k=mix(k,vec3(.05,.18,.21),1.-smoothstep(-w,w,lid));
    c=mix(c,k,disc);
  }
  return c;
}
vec3 band(float i){
  if(i<.5)return vec3(.38,.27,.82); if(i<1.5)return vec3(.18,.52,.88);
  if(i<2.5)return vec3(.22,.70,.52); if(i<3.5)return vec3(.96,.78,.22);
  if(i<4.5)return vec3(.95,.42,.20); if(i<5.5)return vec3(.85,.15,.38);
  if(i<6.5)return vec3(.96,.62,.74); if(i<7.5)return vec3(.98,.90,.84);
  return vec3(.10,.27,.32);
}
float shadow(vec3 p){
  vec3 oc=p-C;vec3 l=normalize(L);float b=dot(oc,l);
  float s=1.,t=.05;
  for(int i=0;i<30;i++){vec3 q=p+l*t;float h=min(cube(q),min(man(q),door(q)));s=min(s,14.*h/t);t+=clamp(h,.04,.5);if(s<.01||t>9.)break;}
  return clamp(s,0.,1.);
}
vec3 ground(vec3 p,vec3 d,float t){
  float n=noise(p.xz*vec2(.5,1.4))*.6+noise(p.xz*vec2(2.,6.))*.25;
  float rip=.5+.5*sin(p.z*9.+n*7.+p.x*1.3);
  vec3 c=mix(G1,G2,n*.75+rip*.14);
  float sh=shadow(p+vec3(0,.01,0));
  c=mix(c*vec3(.42,.36,.55),c,.12+.88*sh);
  // velo d'acqua: il cubo si specchia
  vec3 rn=normalize(vec3(.018*sin(p.x*7.+T*1.1+n*6.),1.,.03*sin(p.z*11.-T*1.4+n*5.))),rd=reflect(d,rn);
  vec3 rc=sky(rd);vec3 oc=p-C;float bb=dot(oc,rd),cc=dot(oc,oc)-6.5,ds=bb*bb-cc;
  if(ds>0.&&V<.9){float k=max(.05,-bb-sqrt(ds)),e=-bb+sqrt(ds);
    for(int i=0;i<34;i++){vec3 q=p+rd*k;float h=cube(q);if(h<.012){vec4 w=warp(q);rc=mix(band(w.w+4.)*.8,rc,V);break;}k+=h*1.25;if(k>e)break;}}
  c=mix(c,rc,clamp(.16+.55*pow(1.-max(-d.y,0.),6.),0.,.55));
  return mix(c,S2,1.-exp(-t*t*.0022));
}
vec3 back(vec3 o,vec3 d){
  if(d.y<-.001){float t=-o.y/d.y;vec3 p=o+d*t;
    float n=noise(p.xz*vec2(.5,1.4))*.6+noise(p.xz*vec2(2.,6.))*.25;
    return mix(mix(G1,G2,n*.75+.07),S2,1.-exp(-t*t*.0022));}
  return sky(d);
}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*R)/min(R.x,R.y)*Z-O;
  vec3 o=vec3(M.x*.5,1.55+M.y*.25,-7.2);
  vec3 f=normalize(vec3(0.,1.45,0.)-o),r=normalize(cross(vec3(0,1,0),f)),u=cross(f,r);
  vec3 d=normalize(f*1.75+uv.x*r+uv.y*u);
  float tg=d.y<-.001?-o.y/d.y:1e3;
  float t=3.5;vec2 h;float hit=0.;
  float lim=min(tg,14.);
  for(int i=0;i<88;i++){h=map(o+d*t);if(h.x<.0025*t*.4){hit=h.y;break;}t+=h.x;if(t>lim)break;}
  vec3 c;
  if(hit>0.){
    vec3 p=o+d*t;vec2 e=vec2(.004,0);
    vec3 n=normalize(vec3(map(p+e.xyy).x-map(p-e.xyy).x,map(p+e.yxy).x-map(p-e.yxy).x,map(p+e.yyx).x-map(p-e.yyx).x));
    float dif=clamp(dot(n,normalize(L)),0.,1.),amb=.5+.5*n.y,fr=pow(1.-max(dot(n,-d),0.),4.);
    if(hit<1.5){
      vec4 q=warp(p);vec3 a=band(q.w+4.);
      // la superficie di ogni strato e' una piccola mappa del terreno
      vec2 k=floor((q.xz+1.2)*9.);float g=noise(k*.35+q.w*3.)*.7+hash(k+q.w)*.3;
      float top=smoothstep(.6,.9,n.y);
      a=mix(a,mix(a*.62,mix(a,vec3(1.),.45),smoothstep(.3,.7,g)),top*.85);
      c=a*(.34*amb+.98*dif+.2)+mix(S2,S1,.4)*fr*.45;
      c+=pow(max(dot(reflect(d,n),normalize(L)),0.),40.)*.35;
      vec3 bg=back(o,normalize(d+n*.035));
      c=mix(c,bg+fr*.05,V);
    }else if(hit<2.5)c=vec3(.05,.17,.2)*(.5+dif);
    else c=vec3(1.,.97,.92)*(.42+.6*dif);
  }else if(tg<900.)c=ground(o+d*tg,d,tg);
  else c=sky(d);
  // oltre la porta c'e' un altro cielo
  if(hit<.5){
    vec3 oo=o-vec3(3.1,.95,3.6),dd=d;oo.xz=rot(-.5)*oo.xz;dd.xz=rot(-.5)*dd.xz;
    float k=-oo.z/dd.z;vec3 q=oo+dd*k;
    if(k>0.&&k<tg+2.&&abs(q.x)<.48&&abs(q.y)<.92)c=mix(vec3(.96,.76,.2),vec3(.06,.24,.3),smoothstep(-.7,.8,q.y))+step(length(q.xy-vec2(.12,.4)),.13)*.75;
  }
  gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.94)),1.);
}`;
const hex = h => [1,3,5].map(i => parseInt(h.substr(i,2),16)/255);
// lunghezza d'onda, cielo alto, orizzonte, suolo chiaro, suolo scuro
const MOOD = [
  [400,'#a9b4ee','#efe3fb','#7f8fd0','#4b58a8'],
  [560,'#8fcde6','#f4f1dc','#9cc36a','#4f8a4c'],
  [690,'#8fd0dc','#fbe6d2','#d9a35a','#b0673c'],
  [860,'#8ed0cd','#fce2de','#f0648f','#c4205c'],
  [1300,'#b4d9d2','#ffe9d0','#f59ab4','#d65582'],
  [1700,'#f7c48c','#fff0cf','#b07fcb','#7446a0'],
  [1930,'#dcd3ea','#f8f1f4','#c9b3d8','#a78fc0'],
  [2500,'#f0a48c','#ffe3a8','#4d8a90','#1c5560']
].map(m => [m[0], ...m.slice(1).map(hex)]);
const mood = w => {
  let i = 0; while (i < MOOD.length-2 && w > MOOD[i+1][0]) i++;
  const a = MOOD[i], b = MOOD[i+1], k = Math.max(0, Math.min(1, (w-a[0])/(b[0]-a[0])));
  return [1,2,3,4].map(j => a[j].map((v,c) => v+(b[j][c]-v)*k));
};
const cv = $('gl'), gl = cv.getContext('webgl', {antialias:false, powerPreference:'low-power'});
let wl = 860, shown = 860, U = null, seen = true, scale = 1, mx = 0, my = 0, px = 0, py = 0, slow = 0, last = 0, clock = 0, ex = -.5, ey = -.5, lx = -.6, ly = -.7;
function initGL(){
  if (!gl) return;
  const sh = (ty,s) => { const o = gl.createShader(ty); gl.shaderSource(o,s); gl.compileShader(o); return o; };
  const p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER,FRAG)); gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { cv.hidden = true; console.warn(gl.getProgramInfoLog(p)); return; }
  gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(p,0,'a');
  const al = gl.getAttribLocation(p,'a'); gl.enableVertexAttribArray(al); gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
  U = {}; for (const n of ['R','O','T','B','V','Z','M','E','Y','K','S1','S2','G1','G2']) U[n] = gl.getUniformLocation(p,n);
}
function paint(){
  if (!U) return;
  const w = cv.clientWidth, h = cv.clientHeight, k = Math.min(devicePixelRatio||1,1.5)*scale;
  const W = Math.round(w*k), H = Math.round(h*k);
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  gl.viewport(0,0,W,H);
  const tall = h > w*1.05, m = mood(shown);
  gl.uniform2f(U.R,W,H); gl.uniform1f(U.T,clock); gl.uniform1f(U.B,(shown-400)/2100);
  gl.uniform1f(U.V, .97*Math.exp(-(((shown-1930)/75)**4)));
  gl.uniform1f(U.Z, tall ? 1.5 : 1.36); gl.uniform2f(U.O, tall ? .02 : .5, tall ? -.17 : .02);
  gl.uniform2f(U.M,px,py); gl.uniform2f(U.E,ex,ey); gl.uniform2f(U.Y, tall ? .265 : .25, tall ? .212 : .165);
  const bl = clock%5.3, open = calm.matches ? 1 : Math.min(1, Math.abs(bl-4.9)/.13);
  gl.uniform1f(U.K, open*open);
  ['S1','S2','G1','G2'].forEach((n,i) => gl.uniform3fv(U[n],m[i]));
  gl.drawArrays(gl.TRIANGLES,0,3);
}
function follow(){
  // il nome si allarga con l'onda
  document.documentElement.style.setProperty('--w', (55+(shown-400)/2100*85).toFixed(1));
  const g = mood(shown)[3].map(v => Math.round(v*255*.97));
  $('heroMelt').setAttribute('fill', `rgb(${g})`);
}
function frame(now){
  requestAnimationFrame(frame);
  if (!seen || document.hidden || calm.matches) { last = 0; return; }
  if (last) {
    const dt = now-last; clock += Math.min(dt,60)/1000;
    slow = slow*.9 + dt*.1;
    if (slow > 40 && scale > .34) { scale *= .85; slow = 20; }   // telefoni lenti: meno pixel, non meno fluidita'
  }
  last = now;
  shown += (wl-shown)*.09; if (Math.abs(wl-shown) < .5) shown = wl;
  px += (mx-px)*.05; py += (my-py)*.05;
  // quando il cubo sparisce, l'occhio lo cerca
  const lost = Math.abs(shown-1930) < 85, gx = lost ? Math.sin(clock*3.1) : lx, gy = lost ? .5*Math.sin(clock*4.7) : ly;
  ex += (gx-ex)*.09; ey += (gy-ey)*.09;
  follow(); paint();
}
function still(){ shown = wl; follow(); paint(); }
const SAY = w =>
  w < 700 ? t('Luce visibile. Fin qui arriva l’occhio umano.','Visible light. This is as far as the human eye goes.') :
  w < 1300 ? t('Vicino infrarosso. Le piante sane riflettono moltissimo e il prato diventa rosa.','Near infrared. Healthy plants reflect strongly, and the meadow turns pink.') :
  w < 1845 ? t('Infrarosso a onde corte. Qui i materiali si distinguono meglio.','Short-wave infrared. Materials are easier to tell apart here.') :
  w <= 2015 ? t('Il cubo è ancora lì. Ha preso i colori dello sfondo, ma l’ombra lo tradisce.','The cube is still there. It has taken on the background’s colours, but its shadow gives it away.') :
  t('Infrarosso a onde corte. Hai superato la banda in cui il cubo si nasconde?','Short-wave infrared. Did you pass the band where the cube hides?');
let said = '';
function tune(){
  wl = +$('wl').value; $('nm').textContent = wl+' nm';
  const s = SAY(wl); if (s !== said) $('say').textContent = said = s;
  if (calm.matches) still();
}
$('wl').addEventListener('input', tune);
const look = e => { const b = cv.getBoundingClientRect(), c = v => Math.max(-1, Math.min(1, v)); lx = c((e.clientX-b.left-b.width*.8)/b.width*1.6); ly = c(-(e.clientY-b.top-b.height*.32)/b.height*2.2); };
addEventListener('pointerdown', look);
addEventListener('pointermove', e => { look(e); if (e.pointerType === 'mouse') { mx = e.clientX/innerWidth*2-1; my = e.clientY/innerHeight*2-1; } });
const seeHero = new IntersectionObserver(e => seen = e[0].isIntersecting); seeHero.observe($('hero'));
const sizeHero = new ResizeObserver(() => { if (calm.matches) still(); }); sizeHero.observe(cv);

/* Le colature si allungano scorrendo */
const melts = [...document.querySelectorAll('.melt')];
const drip = () => { if (calm.matches) return; for (const m of melts) { const y = m.parentNode.getBoundingClientRect().top/innerHeight; if (y > -.3 && y < 1.1) m.style.transform = `scaleY(${(1.15-Math.max(0,y)*.9).toFixed(3)})`; } };
addEventListener('scroll', drip, {passive:true});

/* ---------- Disegno nitido ---------- */
const fit = c => { const d = Math.min(devicePixelRatio||1,2), w = c.clientWidth, h = c.clientHeight; c.width = w*d; c.height = h*d; const x = c.getContext('2d'); x.scale(d,d); return [x,w,h]; };
const rng = s => () => { s = s+0x6D2B79F5|0; let r = Math.imul(s^s>>>15,1|s); r = r+Math.imul(r^r>>>7,61|r)^r; return ((r^r>>>14)>>>0)/4294967296; };
const INK = '#0c2f36', HOT = '#d42a66';

/* ---------- 1. Canale nascosto ---------- */
const PER = 8; let sweep = 1, sweepId = 0;
function channel(){
  const msg = $('msg').value.toUpperCase().replace(/[^\x20-\x7e]/g,'?'), nz = $('noise').value/100, rnd = rng(7);
  const gauss = () => Math.sqrt(-2*Math.log(rnd()+1e-9))*Math.cos(6.2832*rnd());
  const bits = [...msg].flatMap(c => c.charCodeAt(0).toString(2).padStart(8,'0').split('').map(Number));
  const sig = [], read = [];
  bits.forEach(b => { let s = 0; for (let i = 0; i < PER; i++) { const v = (b ? .74 : .3)+.05*Math.sin(i*2.4)+gauss()*(.02+nz*1.15); sig.push(v); s += v; } read.push(s/PER > .52 ? 1 : 0); });
  const [x,w,h] = fit($('trace')), n = bits.length, upto = sweep*n;
  if (n) {
    const bw = w/n, Y = v => h-14-Math.max(-.02,Math.min(1.06,v))*(h-34);
    for (let i = 0; i < n; i++) if (i < upto) { x.fillStyle = read[i] !== bits[i] ? '#f6a9c0' : bits[i] ? '#b9e2dc' : '#eef5f4'; x.fillRect(i*bw,0,bw+.5,h); }
    x.strokeStyle = INK; x.lineWidth = 1.8; x.lineJoin = 'round'; x.beginPath();
    sig.forEach((v,i) => { if (i/PER <= upto) x.lineTo((i+.5)*bw/PER, Y(v)); }); x.stroke();
    x.strokeStyle = INK; x.setLineDash([3,4]); x.lineWidth = 1; x.beginPath(); x.moveTo(0,Y(.52)); x.lineTo(w,Y(.52)); x.stroke();
  }
  $('got').innerHTML = [...msg].map((c,i) => {
    if ((i+1)*8 > upto+.01) return ' ';
    const k = parseInt(read.slice(i*8,i*8+8).join(''),2), g = k > 32 && k < 127 ? String.fromCharCode(k) : k === 32 ? ' ' : '▯';
    const s = g.replace(/[&<>]/g, m => `&#${m.charCodeAt(0)};`); return g === c ? s : `<b>${s}</b>`; }).join('');
  const bad = read.filter((r,i) => r !== bits[i]).length, sec = Math.round(n*50.7/8), mm = Math.floor(sec/60), ss = String(sec%60).padStart(2,'0');
  $('rate').textContent = t(
    `Segnale simulato nel browser: ${n} bit, ${bad} sbagliati. Al ritmo dell’esperimento pubblicato servirebbero circa ${mm}:${ss} minuti.`,
    `Signal simulated in your browser: ${n} bits, ${bad} wrong. At the pace of the published experiment it would take about ${mm}:${ss} minutes.`);
}
function play(){
  cancelAnimationFrame(sweepId); if (calm.matches) { sweep = 1; return channel(); }
  const s = performance.now(); (function step(now){ sweep = Math.min(1, Math.max(0,(now-s)/1500)); channel(); if (sweep < 1) sweepId = requestAnimationFrame(step); })(s);
}
$('msg').addEventListener('input', play);
$('noise').addEventListener('input', () => { cancelAnimationFrame(sweepId); sweep = 1; channel(); });
const seeTrace = new IntersectionObserver(e => { if (e[0].isIntersecting) { seeTrace.disconnect(); play(); } }, {threshold:.6}); seeTrace.observe($('trace'));

/* ---------- 2. Camuffamento ---------- */
const N = 106, WL = Array.from({length:N}, (_,i) => 400+i*20);
const bump = (w,c,s) => Math.exp(-(((w-c)/s)**2)), sig = (w,c,s) => 1/(1+Math.exp(-(w-c)/s));
const LIB = [
  ['Metallo','Metal', w => .40+.13*sig(w,900,260)-.05*bump(w,850,90)],
  ['Vegetazione','Vegetation', w => .05+.07*bump(w,550,45)+.47*sig(w,718,16)-.20*sig(w,1360,45)-.17*bump(w,1450,85)-.12*sig(w,1850,40)-.10*bump(w,1950,95)-.03*bump(w,1200,60)],
  ['Suolo','Soil', w => .10+.32*sig(w,900,300)-.07*bump(w,1420,60)-.10*bump(w,1930,75)-.06*sig(w,2250,60)],
  ['Acqua','Water', w => .015+.07*bump(w,480,130)]
].map(([it,en,f]) => ({it,en,y:WL.map(w => Math.max(.005,f(w)))}));
const angle = (a,b) => { let d=0,p=0,q=0; a.forEach((v,i) => { d+=v*b[i]; p+=v*v; q+=b[i]*b[i]; }); return Math.acos(Math.min(1,d/Math.sqrt(p*q))); };
function camo(){
  const k = $('mix').value/100, A = LIB[0].y, B = LIB[1].y, Yv = A.map((v,i) => v+(B[i]-v)*k);
  const [x,w,h] = fit($('spec')), ph = h-46, X = i => i/(N-1)*w, Y = v => 8+(1-v/.62)*(ph-8);
  for (let i = 0; i < N; i++) { x.fillStyle = `rgba(212,42,102,${Math.min(1,Math.abs(Yv[i]-A[i])*3.2)})`; x.fillRect(X(i),ph+4,w/N+1,12); }
  const line = (y,c,l,dash) => { x.strokeStyle = c; x.lineWidth = l; x.setLineDash(dash||[]); x.beginPath(); y.forEach((v,i) => x.lineTo(X(i),Y(v))); x.stroke(); };
  line(B,'#3f8f5a',2,[5,5]); line(A,'#7d9095',2,[5,5]); line(Yv,INK,3.5);
  x.setLineDash([]); x.font = '600 14px Schibsted,sans-serif';
  x.fillStyle = '#5b6e73'; x.textAlign = 'right'; x.fillText(t('metallo','metal'),w-2,Y(A[N-1])-9);
  x.fillStyle = '#2c7345'; x.fillText(t('foglia','leaf'),w-2,Y(B[N-1])-8);
  x.fillStyle = INK; x.textAlign = 'left'; x.fillText('400 nm',0,h-10); x.textAlign = 'right'; x.fillText('2500 nm',w,h-10);
  x.textAlign = 'center'; x.fillText(t('dove è cambiata','where it changed'),w/2,h-10);
  const e = LIB.map(l => Math.exp(-angle(Yv,l.y)*14)), s = e.reduce((a,b) => a+b), m = Math.max(...e);
  $('cls').innerHTML = LIB.map((l,i) => `<div class="${e[i]===m?'top':''}"><span>${t(l.it,l.en)}</span><i style="transform:scaleX(${(e[i]/s).toFixed(3)})"></i><span>${Math.round(e[i]/s*100)}%</span></div>`).join('');
}
$('mix').addEventListener('input', camo);

/* ---------- 3. Zero-watermarking ---------- */
const P = 96, Q = 32, BL = P/Q, r3 = rng(21), orig = new Float32Array(P*P);
const grid = Array.from({length:256}, r3), vn = (x,y) => { const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,s=a*a*(3-2*a),q=b*b*(3-2*b),g=(u,v)=>grid[(u&15)+(v&15)*16]; return (g(i,j)*(1-s)+g(i+1,j)*s)*(1-q)+(g(i,j+1)*(1-s)+g(i+1,j+1)*s)*q; };
for (let y = 0; y < P; y++) for (let x = 0; x < P; x++) orig[y*P+x] = .5*vn(x/22,y/22)+.25*vn(x/9+3,y/9)+.25*vn(x/2.6,y/2.6+5);
let img = orig.slice();
const feat = im => { const m = []; for (let b = 0; b < Q*Q; b++) { let s = 0; const bx = b%Q*BL, by = Math.floor(b/Q)*BL; for (let j = 0; j < BL; j++) for (let i = 0; i < BL; i++) s += im[(by+j)*P+bx+i]; m.push(s/(BL*BL)); }
  return m.map((v,b) => { const n = m[b%Q === Q-1 ? b-1 : b+1]; return v > n ? 1 : 0; }); };
const GLYPH = ['01110011100100','10000010010100','10110010010100','10010010010100','01110011100111'];
const wm = Array.from({length:Q*Q}, (_,b) => { const x = b%Q, y = Math.floor(b/Q); if (x < 1 || y < 1 || x > 30 || y > 30) return 1; const gx = Math.floor((x-2)/2), gy = Math.floor((y-9)/3); return x >= 2 && y >= 9 && gy < 5 && gx < 14 ? +GLYPH[gy][gx] : 0; });
const key = Array.from({length:Q*Q}, () => r3() > .5 ? 1 : 0), f0 = feat(orig), stored = wm.map((v,i) => v^f0[i]^key[i]);
const RAMP = [[12,47,54],[63,143,150],[185,226,220],[246,169,192],[212,42,102]];
function verify(){
  const c = $('pic').getContext('2d'), d = c.createImageData(P,P);
  img.forEach((v,i) => { const u = Math.max(0,Math.min(3.999,(v-.15)/.7*4)), j = Math.floor(u), k = u-j; for (let q = 0; q < 3; q++) d.data[i*4+q] = RAMP[j][q]+(RAMP[j+1][q]-RAMP[j][q])*k; d.data[i*4+3] = 255; });
  c.putImageData(d,0,0);
  const f = feat(img), out = stored.map((v,i) => v^f[i]^key[i]), c2 = $('mark').getContext('2d'), d2 = c2.createImageData(Q,Q); let bad = 0;
  out.forEach((v,i) => { const e = v !== wm[i]; bad += e; const col = e ? [212,42,102] : v ? [12,47,54] : [238,245,244]; d2.data.set([...col,255],i*4); });
  c2.putImageData(d2,0,0);
  $('ok').textContent = bad ? t(`Manomissione rilevata: ${bad} bit su ${Q*Q} non tornano.`,`Tampering detected: ${bad} of ${Q*Q} bits do not match.`) : t('Integra: tutti i bit tornano.','Intact: every bit matches.');
}
function dab(cx,cy,r){ for (let y = Math.max(0,cy-r); y <= Math.min(P-1,cy+r); y++) for (let x = Math.max(0,cx-r); x <= Math.min(P-1,cx+r); x++) if ((x-cx)**2+(y-cy)**2 <= r*r) img[y*P+x] = .15+.7*Math.random(); }
const rub = e => { const b = $('pic').getBoundingClientRect(); dab(Math.floor((e.clientX-b.left)/b.width*P), Math.floor((e.clientY-b.top)/b.height*P), 6); verify(); };
$('pic').addEventListener('pointerdown', e => { $('pic').setPointerCapture(e.pointerId); rub(e); });
$('pic').addEventListener('pointermove', e => { if (e.buttons) rub(e); });
$('damage').addEventListener('click', () => { dab(10+Math.floor(Math.random()*76), 10+Math.floor(Math.random()*76), 10); verify(); });
$('reset').addEventListener('click', () => { img = orig.slice(); verify(); });

/* ---------- Lingua e avvio ---------- */
function speak(l){
  lang = l; document.documentElement.lang = l;
  document.querySelectorAll('[data-i]').forEach(e => e.textContent = (l === 'it' ? IT : EN)[e.dataset.i]);
  const b = $('lang'); b.textContent = l === 'it' ? 'English' : 'Italiano'; b.lang = l === 'it' ? 'en' : 'it'; b.setAttribute('aria-label', l === 'it' ? 'Switch to English' : 'Passa all’italiano');
  try { localStorage.setItem('lang', l); } catch {}
  drawRepos(); drawPubs(); drawOth(); drawCV(); tune(); channel(); camo(); verify();
}
$('lang').addEventListener('click', () => speak(lang === 'it' ? 'en' : 'it'));
let first = 'it'; try { first = localStorage.getItem('lang') || (/^it/i.test(navigator.language) ? 'it' : 'en'); } catch {}
sweep = 0; speak(first === 'en' ? 'en' : 'it');
initGL();
if (calm.matches) { sweep = 1; channel(); still(); } else { shown = 400; }
requestAnimationFrame(frame);
const redraw = new ResizeObserver(() => { channel(); camo(); }); redraw.observe($('spec'));
document.fonts?.ready.then(camo);
}
