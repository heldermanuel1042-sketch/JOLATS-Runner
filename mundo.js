window.criarMundo=function(){
var scene=new THREE.Scene();scene.fog=new THREE.Fog(0xa8d4f0,50,125);
var cam=new THREE.PerspectiveCamera(62,innerWidth/innerHeight,0.1,400);cam.position.set(0,5.4,9.5);
var ren=new THREE.WebGLRenderer({antialias:true});ren.setSize(innerWidth,innerHeight);
ren.setPixelRatio(Math.min(devicePixelRatio,2));ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
ren.outputEncoding=THREE.sRGBEncoding;ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=1.15;
document.body.appendChild(ren.domElement);
scene.add(new THREE.HemisphereLight(0xcfe8ff,0x9a7a55,0.85));
var sol=new THREE.DirectionalLight(0xffe3b3,1.35);sol.position.set(24,36,14);sol.castShadow=true;
sol.shadow.mapSize.set(2048,2048);sol.shadow.camera.left=-34;sol.shadow.camera.right=34;sol.shadow.camera.top=48;sol.shadow.camera.bottom=-48;sol.shadow.bias=-0.0004;scene.add(sol);
var fill=new THREE.DirectionalLight(0xbfe0ff,0.35);fill.position.set(-20,18,-30);scene.add(fill);
function M(c){return new THREE.MeshLambertMaterial({color:c})}
function MP(c,b){return new THREE.MeshPhongMaterial({color:c,shininess:b||70})}
function bx(w,h,d,c,x,y,z,pai){var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof c=='number'?M(c):c);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;if(pai)pai.add(m);return m}
function placa(t,cor){var c=document.createElement('canvas');c.width=512;c.height=128;var g=c.getContext('2d');g.fillStyle=cor;g.fillRect(0,0,512,128);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(0,0,512,14);g.fillStyle='#fff';g.font='bold 50px Arial';g.textAlign='center';g.fillText(t,256,84);return new THREE.Mesh(new THREE.PlaneGeometry(7,1.75),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}))}
// céu com degradê e sol com brilho
var ceuC=document.createElement('canvas');ceuC.width=16;ceuC.height=256;var cg=ceuC.getContext('2d');
var grad=cg.createLinearGradient(0,0,0,256);grad.addColorStop(0,'#2f7fd0');grad.addColorStop(0.55,'#7ec3ee');grad.addColorStop(1,'#dff2ff');cg.fillStyle=grad;cg.fillRect(0,0,16,256);
var ceu=new THREE.Mesh(new THREE.SphereGeometry(190,20,14),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(ceuC),side:THREE.BackSide,fog:false}));scene.add(ceu);
var solC=document.createElement('canvas');solC.width=solC.height=128;var sg=solC.getContext('2d');
var sgrad=sg.createRadialGradient(64,64,4,64,64,64);sgrad.addColorStop(0,'rgba(255,250,210,1)');sgrad.addColorStop(0.35,'rgba(255,230,150,.85)');sgrad.addColorStop(1,'rgba(255,220,120,0)');sg.fillStyle=sgrad;sg.fillRect(0,0,128,128);
var solSprite=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(solC),fog:false,depthWrite:false}));solSprite.scale.set(46,46,1);solSprite.position.set(52,42,-150);scene.add(solSprite);
// texturas desenhadas
function texturaAsfalto(){var c=document.createElement('canvas');c.width=c.height=256;var g=c.getContext('2d');g.fillStyle='#3d3d44';g.fillRect(0,0,256,256);
for(var i=0;i<2600;i++){g.fillStyle='rgba('+(120+Math.random()*90|0)+','+(120+Math.random()*90|0)+','+(130+Math.random()*90|0)+','+(Math.random()*0.25)+')';g.fillRect(Math.random()*256,Math.random()*256,2,2)}
g.strokeStyle='rgba(0,0,0,.35)';for(var i=0;i<7;i++){g.beginPath();var x=Math.random()*256,y=Math.random()*256;g.moveTo(x,y);for(var j=0;j<5;j++){x+=(Math.random()-0.5)*60;y+=Math.random()*40;g.lineTo(x,y)}g.stroke()}
var t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,40);return t}
function texturaPasseio(){var c=document.createElement('canvas');c.width=c.height=128;var g=c.getContext('2d');g.fillStyle='#c9c0ae';g.fillRect(0,0,128,128);
for(var i=0;i<900;i++){g.fillStyle='rgba(90,80,60,'+(Math.random()*0.18)+')';g.fillRect(Math.random()*128,Math.random()*128,2,2)}
g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=3;g.strokeRect(0,0,128,128);g.beginPath();g.moveTo(64,0);g.lineTo(64,128);g.stroke();
var t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,60);return t}
function texturaFachada(){var c=document.createElement('canvas');c.width=256;c.height=512;var g=c.getContext('2d');g.fillStyle='#ffffff';g.fillRect(0,0,256,512);
for(var j=0;j<8;j++){g.fillStyle='rgba(0,0,0,.14)';g.fillRect(0,j*60+54,256,6);
for(var i=0;i<4;i++){var px=14+i*62,py=12+j*60;
g.fillStyle='rgba(0,0,0,.25)';g.fillRect(px-6,py+40,54,8);
g.fillStyle='#2c4258';g.fillRect(px,py,42,38);
var vidro=g.createLinearGradient(px,py,px+42,py+38);vidro.addColorStop(0,'#bfe6ff');vidro.addColorStop(0.5,'#5f97bd');vidro.addColorStop(1,'#2c4a66');g.fillStyle=vidro;g.fillRect(px+3,py+3,36,32);
g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.moveTo(px+6,py+35);g.lineTo(px+22,py+3);g.lineTo(px+30,py+3);g.lineTo(px+14,py+35);g.fill();
g.fillStyle='#e8e8e8';g.fillRect(px+24,py+42,15,11);g.fillStyle='#999';g.fillRect(px+26,py+45,11,2);g.fillRect(px+26,py+49,11,2);
if(Math.random()<0.4){g.fillStyle=['#e74c3c','#3498db','#f39c12','#ecf0f1'][Math.floor(Math.random()*4)];g.fillRect(px+2,py+26,14,9)}}}
g.fillStyle='rgba(0,0,0,.3)';g.fillRect(0,478,256,34);return new THREE.CanvasTexture(c)}
var texJ=texturaFachada();
function chao(w,mat,x,y){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,235),mat);m.rotation.x=-Math.PI/2;m.position.set(x,y,-97);m.receiveShadow=true;scene.add(m);return m}
chao(9,new THREE.MeshLambertMaterial({map:texturaAsfalto()}),0,0);
chao(1.7,new THREE.MeshLambertMaterial({map:texturaPasseio()}),-4.8,0.02);
chao(1.7,new THREE.MeshLambertMaterial({map:texturaPasseio()}),4.8,0.02);
chao(19,M(0x5da244),-15,-0.02);chao(19,M(0x5da244),15,-0.02);
[-4.05,4.05].forEach(function(px){bx(0.28,0.16,235,0xe8e2d2,px,0.08,-97,scene)});
var linhas=[];for(var i=0;i<32;i++)[-1.5,1.5].forEach(function(lx){var l=new THREE.Mesh(new THREE.PlaneGeometry(0.18,3),new THREE.MeshBasicMaterial({color:0xffffff}));l.rotation.x=-Math.PI/2;l.position.set(lx,0.03,-i*7);scene.add(l);linhas.push(l)});
var nuvens=[];for(var i=0;i<10;i++){var n=new THREE.Group();for(var j=0;j<5;j++){var s=new THREE.Mesh(new THREE.SphereGeometry(1.6+Math.random()*1.8,12,10),M(0xffffff));s.position.set(j*2.1-4,Math.random(),Math.random());s.scale.y=0.52;n.add(s)}n.position.set(-42+Math.random()*84,19+Math.random()*9,-35-Math.random()*75);scene.add(n);nuvens.push(n)}
var lojas=['CANTINA','SALÃO','FARMÁCIA','PADARIA','BARBEARIA','LOJA','RESTAURANTE','PAPELARIA'];
var coresLoja=[0xc0392b,0x2471a3,0x1e8449,0x7d3c98,0xd35400];
var predios=[];
for(var i=0;i<17;i++)[-10,10].forEach(function(px,lado){var g=new THREE.Group(),h=10+Math.random()*6;
var corpo=bx(7.5,h,7.5,new THREE.MeshLambertMaterial({color:0xffffff,map:texJ}),0,h/2,0,g);
bx(7.9,0.5,7.9,0x4a4a4a,0,h+0.25,0,g);
bx(1.6,1.1,1.6,0xbdc3c7,-2,h+0.8,-2,g);
var corL=coresLoja[Math.floor(Math.random()*5)];
var loja=placa(lojas[Math.floor(Math.random()*lojas.length)],'#'+corL.toString(16).padStart(6,'0'));loja.scale.set(0.75,0.75,1);
loja.position.set(lado==0?3.78:-3.78,2.9,0);loja.rotation.y=lado==0?Math.PI/2:-Math.PI/2;g.add(loja);
var toldo=bx(1.5,0.12,5.4,corL,lado==0?4.3:-4.3,2.15,0,g);toldo.rotation.z=lado==0?-0.32:0.32;
bx(0.15,1.9,4.6,new THREE.MeshPhongMaterial({color:0x16324f,shininess:130}),lado==0?3.78:-3.78,0.95,0,g);
g.position.set(px,0,-i*13);scene.add(g);predios.push({g:g,lado:lado,corpo:corpo})});
var arvores=[];
for(var i=0;i<16;i++)[-6.2,6.2].forEach(function(px){var g=new THREE.Group();
var t=new THREE.Mesh(new THREE.CylinderGeometry(0.13,0.24,3.6,8),M(0x7a5a3a));t.position.y=1.8;t.castShadow=true;g.add(t);
var copa=new THREE.Group();
[[0,4.5,0,1.55,0x2f9e44],[0.95,3.9,0.3,1.1,0x37b24d],[-0.95,4,-0.2,1.15,0x2b8a3e],[0.2,3.8,0.95,0.95,0x40c057],[-0.3,5.2,-0.4,1,0x2f9e44]].forEach(function(p){
var f=new THREE.Mesh(new THREE.SphereGeometry(p[3],12,10),M(p[4]));f.position.set(p[0],p[1],p[2]);f.castShadow=true;copa.add(f)});
g.add(copa);g.userData.copa=copa;g.position.set(px,0,-i*14-4);scene.add(g);arvores.push(g)});
var postes=[];
for(var i=0;i<10;i++)[-5.6,5.6].forEach(function(px){var g=new THREE.Group();
var p=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.09,5.6,8),M(0x666666));p.position.y=2.8;g.add(p);
bx(1.5,0.1,0.1,0x666666,px<0?0.7:-0.7,5.55,0,g);
var luz=new THREE.Mesh(new THREE.SphereGeometry(0.22,10,8),new THREE.MeshBasicMaterial({color:0xfff3b0}));luz.position.set(px<0?1.4:-1.4,5.45,0);g.add(luz);
bx(1.6,0.12,0.5,0x8d6e63,px<0?-0.4:0.4,0.55,2.2,g);
var caixote=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.3,0.8,10),M(0x1e8449));caixote.position.set(px<0?-0.5:0.5,0.4,-2.4);caixote.castShadow=true;g.add(caixote);
g.position.set(px,0,-i*22-8);scene.add(g);postes.push(g)});
var blocos=[['L',0xf2a679,'futebol'],['Q',0x37b24d,'','26 DE JUNHO'],['X',0x74c0fc,'futebol','I.M.A.G'],['K',0x8a5a33,'basket','ZIMBO'],['W',0x74c0fc,'futebol','NZINGA NKUVO'],['Y',0x74c0fc,'futebol','I.M.I.S'],['A',0xf783ac,'futebol'],['R',0x3b82f6,'futebol','NOSSA SENHORA'],['F',0xd9b48c,'futebol','SAGRADA ESPERANÇA'],['B',0xf7d154,'futebol'],['G',0x3fbf72,'futebol'],['J',0xff9f43,'futebol'],['U',0xa55eea,'futebol'],['P',0xfd79a8,'futebol'],['C',0x00b8d4,'futebol'],['H',0xe17055,'futebol'],['N',0xfdcb6e,'futebol'],['M',0x6c5ce7,'futebol'],['S',0x00b894,'futebol'],['V',0xd63031,'futebol'],['Z',0x0984e3,'futebol']];
function pintar(bi){var bE=blocos[bi],bD=blocos[(bi+1)%blocos.length];
predios.forEach(function(p){p.corpo.material=new THREE.MeshLambertMaterial({color:p.lado==0?bE[1]:bD[1],map:texJ})})}
return {scene:scene,cam:cam,ren:ren,M:M,MP:MP,bx:bx,placa:placa,texJ:texJ,linhas:linhas,nuvens:nuvens,predios:predios,arvores:arvores,postes:postes,blocos:blocos,pintar:pintar};
};
