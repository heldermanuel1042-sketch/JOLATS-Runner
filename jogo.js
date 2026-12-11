window.iniciar=function(){
var W=window.criarMundo(),scene=W.scene,cam=W.cam,ren=W.ren,M=W.M,MP=W.MP,bx=W.bx,placa=W.placa,texJ=W.texJ,blocos=W.blocos;
document.getElementById('info').innerHTML='Fase 1: KILAMBA<br>◀ ▶ muda de faixa &nbsp; ⬆ SALTA<br>🚛 Sobe a rampa do camião!<br>🧲 Íman &nbsp; 🫧 Bolha &nbsp; x2 Hora de ponta';
var col=JSON.parse(localStorage.getItem('cr_col')||'{"quadras":[],"escolas":[]}');
var mis=JSON.parse(localStorage.getItem('cr_mis')||'{"moedas":0,"pass":0,"saltos":0,"poderes":0}');
function guarda(){localStorage.setItem('cr_col',JSON.stringify(col));localStorage.setItem('cr_mis',JSON.stringify(mis))}
function mostraCol(){document.getElementById('col').innerHTML='⚽ '+col.quadras.length+'/20 &nbsp; 🏫 '+col.escolas.length+'/7'}mostraCol();
function misHTML(){var m=[['Apanha 400 moedas',mis.moedas,400],['Leva 50 passageiros',mis.pass,50],['Salta 30 buracos e cones',mis.saltos,30],['Apanha 10 poderes',mis.poderes,10]];
return m.map(function(x){return '<div class="missao">'+x[0]+(x[1]>=x[2]?' ✅':'')+'<br>'+Math.min(x[1],x[2])+' / '+x[2]+'<div class="barra"><div style="width:'+Math.min(100,x[1]/x[2]*100)+'%"></div></div></div>'}).join('')}
var pausado=false,jogando=false;
function abre(t,h){document.getElementById('pTitulo').textContent=t;document.getElementById('pCorpo').innerHTML=h;document.getElementById('painel').style.display='flex';if(jogando)pausado=true}
document.getElementById('mMiss').onclick=function(){abre('MISSÕES',misHTML())};
document.getElementById('mCol').onclick=function(){abre('COLEÇÃO','<div class="missao">⚽ Quadras: '+(col.quadras.join(', ')||'nenhuma')+'<br>'+col.quadras.length+' / 20</div><div class="missao">🏫 Escolas: '+(col.escolas.join(', ')||'nenhuma')+'<br>'+col.escolas.length+' / 7</div>')};
document.getElementById('mLoja').onclick=function(){abre('LOJA','<div class="missao">🚕 Táxi JOLATS azul e branco ✅</div><div class="missao">🔒 Táxi dourado: completa as missões</div>')};
document.getElementById('pausaBtn').onclick=function(){if(jogando)abre('PAUSA',misHTML())};
document.getElementById('retomar').onclick=function(){document.getElementById('painel').style.display='none';pausado=false};
document.getElementById('sair').onclick=function(){document.getElementById('painel').style.display='none';pausado=false;if(jogando)fim(true)};
// pessoas detalhadas com cara, roupa e sapatos
var animP=[];
function pessoa(cor,calcas){var g=new THREE.Group();calcas=calcas||0x2c3e66;
bx(0.56,0.72,0.34,cor,0,1.02,0,g);
bx(0.58,0.16,0.36,0xffffff,0,0.72,0,g);
var cab=new THREE.Mesh(new THREE.SphereGeometry(0.28,16,12),M(0x6b4226));cab.position.y=1.66;cab.castShadow=true;g.add(cab);
var cabelo=new THREE.Mesh(new THREE.SphereGeometry(0.295,16,10,0,Math.PI*2,0,1.5),M(0x141414));cabelo.position.y=1.71;g.add(cabelo);
[-0.1,0.1].forEach(function(px){var olho=new THREE.Mesh(new THREE.SphereGeometry(0.045,8,8),new THREE.MeshBasicMaterial({color:0xffffff}));olho.position.set(px,1.7,0.25);g.add(olho);
var pupila=new THREE.Mesh(new THREE.SphereGeometry(0.022,8,8),new THREE.MeshBasicMaterial({color:0x111111}));pupila.position.set(px,1.7,0.29);g.add(pupila)});
bx(0.16,0.035,0.02,0x3a2415,0,1.52,0.27,g);
g.userData.b=[];g.userData.p=[];
[-0.38,0.38].forEach(function(px){var o=new THREE.Group();o.position.set(px,1.32,0);
var b=new THREE.Mesh(new THREE.CylinderGeometry(0.095,0.085,0.72,10),M(cor));b.position.y=-0.34;b.castShadow=true;o.add(b);
var mao=new THREE.Mesh(new THREE.SphereGeometry(0.1,10,8),M(0x6b4226));mao.position.y=-0.74;o.add(mao);
g.add(o);g.userData.b.push(o)});
[-0.15,0.15].forEach(function(px){var a=new THREE.Group();a.position.set(px,0.66,0);
var p=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.1,0.58,10),M(calcas));p.position.y=-0.28;p.castShadow=true;a.add(p);
bx(0.2,0.11,0.36,0xf5f5f5,0,-0.6,0.06,a);
g.add(a);g.userData.p.push(a)});
g.userData.f=Math.random()*10;animP.push(g);return g}
// veículos detalhados
function veiculo(cb,cc){var g=new THREE.Group();g.userData.rodas=[];
bx(1.95,0.66,3.7,MP(cb,100),0,0.68,0,g);
bx(1.8,0.22,3.5,MP(cb,100),0,0.42,0,g);
bx(1.99,0.18,3.74,MP(0xffffff,70),0,0.94,0,g);
bx(1.7,0.66,2.05,MP(cc,100),0,1.38,-0.08,g);
bx(1.74,0.44,2.09,MP(0x16324f,160),0,1.42,-0.08,g);
bx(1.5,0.1,0.5,MP(cc,100),0,1.74,-0.08,g);
[-1.86,1.86].forEach(function(pz){bx(2,0.3,0.18,0x2b2b2b,0,0.44,pz,g)});
bx(1.1,0.28,0.06,0x222222,0,0.66,-1.87,g);
[-0.68,0.68].forEach(function(px){
var farol=new THREE.Mesh(new THREE.CylinderGeometry(0.17,0.17,0.08,14),new THREE.MeshBasicMaterial({color:0xfff6c9}));farol.rotation.x=Math.PI/2;farol.position.set(px,0.82,-1.87);g.add(farol);
bx(0.44,0.18,0.08,new THREE.MeshBasicMaterial({color:0xff2a2a}),px,0.84,1.87,g);
bx(0.1,0.26,0.42,0x222222,px<0?-1.06:1.06,1.36,-0.85,g);
bx(0.04,0.5,0.04,0x333333,px<0?-1.0:1.0,0.78,0.55,g)});
[[-0.88,1.25],[0.88,1.25],[-0.88,-1.25],[0.88,-1.25]].forEach(function(p){var roda=new THREE.Group();
var r=new THREE.Mesh(new THREE.CylinderGeometry(0.38,0.38,0.27,18),M(0x141414));r.rotation.z=Math.PI/2;r.castShadow=true;roda.add(r);
var cal=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.29,14),MP(0xe6edf5,130));cal.rotation.z=Math.PI/2;roda.add(cal);
for(var k=0;k<3;k++){var raio=bx(0.3,0.64,0.09,new THREE.MeshBasicMaterial({color:0x9fb3c8}),0,0,0,roda);raio.rotation.y=Math.PI/2;raio.rotation.x=k*Math.PI/3}
roda.position.set(p[0],0.38,p[1]);g.add(roda);g.userData.rodas.push(roda)});
return g}
function camiao(){var g=new THREE.Group();g.userData.rodas=[];
bx(2.5,2.7,11,MP(0xd35400,50),0,2.1,-1,g);
bx(2.54,0.3,11.04,0x7e5109,0,3.5,-1,g);
var logo=placa('JOLATS CARGO','#7e5109');logo.scale.set(0.42,0.42,1);logo.position.set(0,2.6,4.56);g.add(logo);
var cab=veiculo(0x2471a3,0x2471a3);cab.scale.set(1.25,1.35,1);cab.position.set(0,0.25,-8.6);g.add(cab);
var rampa=bx(2.3,0.18,5.2,0x8d6e63,0,1.55,6.6,g);rampa.rotation.x=0.52;
[-1.05,1.05].forEach(function(px){[3.4,-3.4].forEach(function(pz){var r=new THREE.Mesh(new THREE.CylinderGeometry(0.55,0.55,0.35,18),M(0x141414));r.rotation.z=Math.PI/2;r.position.set(px,0.55,pz);g.add(r);g.userData.rodas.push(r)})});
return g}
var taxi=veiculo(0x1e6fd9,0xf5f7fa);
var letreiro=placa('JOLATS','#ff8c00');letreiro.scale.set(0.24,0.24,1);letreiro.position.set(0,2.02,-0.08);taxi.add(letreiro);
var matricula=placa('LU-00-45-KB','#f2f2f2');matricula.scale.set(0.17,0.17,1);matricula.position.set(0,0.7,1.97);taxi.add(matricula);
var bolha=new THREE.Mesh(new THREE.SphereGeometry(2.15,20,16),new THREE.MeshPhongMaterial({color:0xff6bdf,transparent:true,opacity:0.26,shininess:150}));bolha.position.y=1.1;bolha.visible=false;taxi.add(bolha);
scene.add(taxi);
var condutor=pessoa(0xff8c00);condutor.position.set(2.1,0,1.2);condutor.rotation.y=-0.4;scene.add(condutor);
var fiscal=pessoa(0x1e8449,0x145a32);fiscal.scale.set(1.28,1.28,1.28);fiscal.userData.corre=true;
var chapeu=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.4,0.24,14),M(0x145a32));chapeu.position.y=1.98;fiscal.add(chapeu);
bx(0.5,0.06,0.3,0x145a32,0,1.88,0.32,fiscal);
var cao=new THREE.Group();bx(0.44,0.46,1,0xf5f5f5,0,0.52,0,cao);
var cabC=new THREE.Mesh(new THREE.SphereGeometry(0.28,12,10),M(0xf5f5f5));cabC.position.set(0,0.82,-0.58);cao.add(cabC);
[-0.14,0.14].forEach(function(px){bx(0.12,0.3,0.06,0xd5d5d5,px,1.05,-0.55,cao);
[0.32,-0.32].forEach(function(pz){bx(0.13,0.5,0.13,0xf5f5f5,px,0.25,pz,cao)})});
var coleira=new THREE.Mesh(new THREE.TorusGeometry(0.25,0.06,8,16),new THREE.MeshBasicMaterial({color:0xff2222}));coleira.position.set(0,0.76,-0.44);cao.add(coleira);
var rabo=bx(0.1,0.5,0.1,0xf5f5f5,0,0.85,0.55,cao);rabo.rotation.x=-0.7;
fiscal.visible=false;cao.visible=false;scene.add(fiscal);scene.add(cao);
var poeira=[];for(var i=0;i<34;i++){var p=new THREE.Mesh(new THREE.SphereGeometry(0.17,8,6),new THREE.MeshLambertMaterial({color:0xe0d0aa,transparent:true,opacity:0.5}));p.visible=false;scene.add(p);poeira.push({m:p,vida:0})}
var vento=[];for(var i=0;i<26;i++){var v=new THREE.Mesh(new THREE.BoxGeometry(0.035,0.035,2.8),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.5}));v.visible=false;scene.add(v);vento.push(v)}
function escola(nome){var g=new THREE.Group();bx(11,4.6,6.5,new THREE.MeshLambertMaterial({color:0xfff3d6,map:texJ}),0,2.3,0,g);bx(11.7,0.6,7.2,0xd63031,0,4.9,0,g);
var p=placa('🏫 '+nome,'#c0392b');p.position.set(0,6.1,3.4);g.add(p);
for(var i=0;i<5;i++){var a=pessoa(0xffffff,0x2471a3);a.position.set(-4+i*2,0,4.6);g.add(a)}
var mastro=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,6.5,8),M(0xcccccc));mastro.position.set(6.2,3.25,3.4);g.add(mastro);
var band=placa('🇦🇴','#1a1a1a');band.scale.set(0.36,0.36,1);band.position.set(7.4,5.8,3.4);g.add(band);g.userData.band=band;return g}
function quadra(tipo,q){var g=new THREE.Group();
var campo=new THREE.Mesh(new THREE.PlaneGeometry(9.5,12.5),M(tipo=='basket'?0xe67e22:0x27ae60));campo.rotation.x=-Math.PI/2;campo.position.y=0.03;campo.receiveShadow=true;g.add(campo);
var p=placa(tipo=='basket'?'🏀 QUADRA K':'⚽ QUADRA '+q,tipo=='basket'?'#d35400':'#1e8449');p.position.set(0,3.6,-6.2);g.add(p);
for(var i=0;i<6;i++){var j=pessoa([0xff4757,0x2ed573,0x1e90ff,0xffa502,0xeccc68,0xff6b81][i]);j.position.set(-3.5+Math.random()*7,0,-4.5+Math.random()*9);j.userData.corre=true;g.add(j)}
if(tipo=='basket'){var poste=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.08,3.6,8),M(0x888888));poste.position.set(0,1.8,-5.2);g.add(poste);bx(1.7,1.05,0.1,0xffffff,0,3.6,-5.2,g);
var aro=new THREE.Mesh(new THREE.TorusGeometry(0.32,0.045,8,18),new THREE.MeshBasicMaterial({color:0xff5500}));aro.rotation.x=Math.PI/2;aro.position.set(0,3.15,-4.8);g.add(aro)}
else{[-5.2,5.2].forEach(function(pz){var bal=new THREE.Mesh(new THREE.BoxGeometry(3.2,1.5,0.12),new THREE.MeshBasicMaterial({color:0xffffff,wireframe:true}));bal.position.set(0,0.75,pz);g.add(bal)})}
var bola=new THREE.Mesh(new THREE.SphereGeometry(0.3,14,12),M(tipo=='basket'?0xe67e22:0xffffff));bola.castShadow=true;g.add(bola);g.userData.bola=bola;return g}
function cone(){var g=new THREE.Group();var c=new THREE.Mesh(new THREE.ConeGeometry(0.42,1,14),M(0xff6b1a));c.position.y=0.5;c.castShadow=true;g.add(c);
var f=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.36,0.22,14),new THREE.MeshBasicMaterial({color:0xffffff}));f.position.y=0.52;g.add(f);bx(0.85,0.1,0.85,0xd35400,0,0.05,0,g);return g}
function kupapata(){var g=new THREE.Group();g.userData.rodas=[];bx(0.55,0.55,1.9,MP(0xc0392b,80),0,0.62,0,g);
bx(0.5,0.3,0.7,0x222222,0,0.95,0.55,g);
var c1=pessoa(0x2c3e66);c1.scale.set(0.85,0.85,0.85);c1.position.set(0,0.55,0.25);g.add(c1);
var c2=pessoa(0xf39c12);c2.scale.set(0.85,0.85,0.85);c2.position.set(0,0.6,0.95);g.add(c2);
[-0.8,0.8].forEach(function(pz){var r=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.34,0.14,16),M(0x141414));r.rotation.z=Math.PI/2;r.position.set(0,0.34,pz);g.add(r);g.userData.rodas.push(r)});return g}
function poderMesh(tipo){var g=new THREE.Group();var coresP={iman:0x3498db,bolha:0xff6bdf,x2:0x2ed573};
var s=new THREE.Mesh(new THREE.SphereGeometry(0.62,18,14),MP(coresP[tipo],150));s.position.y=1.2;s.castShadow=true;g.add(s);
var anel=new THREE.Mesh(new THREE.TorusGeometry(0.85,0.06,8,24),new THREE.MeshBasicMaterial({color:0xffffff}));anel.position.y=1.2;anel.rotation.x=Math.PI/2.4;g.add(anel);g.userData.anel=anel;
var p=placa(tipo=='iman'?'🧲':tipo=='bolha'?'🫧':'x2','#222222');p.scale.set(0.16,0.16,1);p.position.set(0,1.2,0.65);g.add(p);g.userData.esf=s;return g}
var lane=0,alvo=0,vel=0.45,dist=0,kwz=0,pass=0,ents=[],spawn=0,bi=0,bd=0,marco=null,tempo=0,saltoY=0,saltoV=0,abana=0,combo=0,baseY=0,giro=0;
var imanT=0,x2T=0,bolhaOn=false,invuln=0,fiscalT=0;
function laneX(l){return l*3}
function aviso(t){var m=document.getElementById('msg');m.textContent=t;setTimeout(function(){m.textContent=''},2400)}
function ganha(v){kwz+=v*(x2T>0?2:1)}
function novoMarco(){if(marco){scene.remove(marco.g);marco=null}var b=blocos[bi];
if(b[3]&&Math.random()<0.05){var g=escola(b[3]);g.position.set(14,0,-100);scene.add(g);marco={g:g,tipo:'escola',nome:b[3],contado:false};return}
if(b[2]&&Math.random()<0.06){var g2=quadra(b[2],b[0]);g2.position.set(14,0,-100);scene.add(g2);marco={g:g2,tipo:b[2],q:b[0],contado:false}}}
function start(){jogando=true;pausado=false;lane=alvo=0;vel=0.45;dist=0;kwz=0;pass=0;combo=0;bi=0;bd=0;saltoY=0;saltoV=0;baseY=0;giro=0;imanT=0;x2T=0;bolhaOn=false;bolha.visible=false;invuln=0;fiscalT=300;taxi.rotation.set(0,0,0);taxi.position.set(0,0,0);condutor.visible=false;fiscal.visible=true;cao.visible=true;fiscal.position.set(0.8,0,5.2);cao.position.set(-0.9,0,5.6);ents.forEach(function(e){scene.remove(e.g)});ents=[];W.pintar(bi);document.getElementById('tela').style.display='none';document.getElementById('menu').style.display='none';aviso('👮 O FISCAL! FOGE!')}
function bater(){if(invuln>0)return;if(bolhaOn){bolhaOn=false;bolha.visible=false;invuln=150;abana=12;aviso('🫧 A BOLHA SALVOU-TE!');return}fim()}
function fim(saiu){jogando=false;pausado=false;abana=16;taxi.rotation.z=0.35;fiscal.visible=false;cao.visible=false;condutor.visible=true;guarda();document.getElementById('tela').style.display='flex';document.getElementById('menu').style.display='flex';document.getElementById('info').innerHTML=(saiu?'🏁 Corrida terminada':'💥 '+(fiscalT>0?'O FISCAL APANHOU-TE!':'Bateste!'))+'<br>Distância: '+Math.floor(dist)+' m<br>💰 '+kwz+' Kz &nbsp; 🧍 '+pass;document.getElementById('btn').textContent='↻ OUTRA VEZ';mostraCol()}
document.getElementById('btn').onclick=start;
function saltar(){if(jogando&&!pausado&&saltoY<=0.01){saltoV=0.36;giro=0.001;aviso('⬆ SALTO!')}}
var tx=0,ty=0;addEventListener('touchstart',function(e){tx=e.touches[0].clientX;ty=e.touches[0].clientY});
addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;
if(dy<-45&&Math.abs(dy)>Math.abs(dx))saltar();
else if(dx>30)alvo=Math.min(1,alvo+1);else if(dx<-30)alvo=Math.max(-1,alvo-1);
else if(jogando)alvo=e.changedTouches[0].clientX<innerWidth/2?Math.max(-1,alvo-1):Math.min(1,alvo+1)});
addEventListener('keydown',function(e){if(e.key=='ArrowLeft')alvo=Math.max(-1,alvo-1);if(e.key=='ArrowRight')alvo=Math.min(1,alvo+1);if(e.key=='ArrowUp'||e.key==' ')saltar()});
addEventListener('resize',function(){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();ren.setSize(innerWidth,innerHeight)});
var cores=[0xe74c3c,0xf39c12,0x9b59b6,0x1abc9c,0xecf0f1,0x34495e,0xff6b81,0x2ed573];
function moeda(l,z,alto){var g=new THREE.Group();var m=new THREE.Mesh(new THREE.TorusGeometry(0.46,0.17,12,24),new THREE.MeshPhongMaterial({color:0xffd700,shininess:150,emissive:0x886600}));m.position.y=alto?4.1:1.05;m.castShadow=true;g.add(m);g.position.set(laneX(l),0,z);scene.add(g);ents.push({g:g,lane:l,tipo:'kwz',done:false,alto:!!alto})}
function moverMundo(v){W.linhas.forEach(function(l){l.position.z+=v;if(l.position.z>12)l.position.z-=224});
W.predios.forEach(function(p){p.g.position.z+=v;if(p.g.position.z>20)p.g.position.z-=221});
W.arvores.forEach(function(a){a.position.z+=v;if(a.position.z>15)a.position.z-=224});
W.postes.forEach(function(p){p.position.z+=v;if(p.position.z>15)p.position.z-=220})}
function loop(){requestAnimationFrame(loop);if(pausado){ren.render(scene,cam);return}tempo+=0.016;
W.nuvens.forEach(function(n,i){n.position.x+=0.012*(i%3+1);if(n.position.x>52)n.position.x=-52});
W.arvores.forEach(function(a,i){a.userData.copa.rotation.z=Math.sin(tempo*1.7+i)*0.05;a.userData.copa.position.x=Math.sin(tempo*1.7+i)*0.07});
animP.forEach(function(p){var f=p.userData.f;
if(p.userData.corre){var s=Math.sin(tempo*12+f);
p.userData.b[0].rotation.x=s*1.05;p.userData.b[1].rotation.x=-s*1.05;
p.userData.b[0].rotation.z=0.18;p.userData.b[1].rotation.z=-0.18;
p.userData.p[0].rotation.x=-s*1.0;p.userData.p[1].rotation.x=s*1.0;
p.rotation.x=0.14;if(p!==fiscal)p.position.y=Math.abs(Math.cos(tempo*12+f))*0.17}
else{p.userData.b[1].rotation.z=-2.75+Math.sin(tempo*7.5+f)*0.6;
p.userData.b[0].rotation.x=Math.sin(tempo*2.4+f)*0.3;
p.userData.p[0].rotation.x=Math.sin(tempo*2.4+f)*0.14;p.userData.p[1].rotation.x=-Math.sin(tempo*2.4+f)*0.14;
p.rotation.y=Math.sin(tempo*1.4+f)*0.16;
if(p!==condutor)p.position.y=Math.abs(Math.sin(tempo*3.6+f))*0.08}});
if(marco&&marco.g.userData.bola){var b=marco.g.userData.bola;b.position.y=0.3+Math.abs(Math.sin(tempo*4.5))*1.2;b.position.x=Math.sin(tempo*1.8)*2.4;b.rotation.x+=0.22}
if(marco&&marco.g.userData.band)marco.g.userData.band.rotation.y=Math.sin(tempo*3.4)*0.3;
if(bolha.visible){var s2=1+Math.sin(tempo*6)*0.05;bolha.scale.set(s2,s2,s2)}
if(jogando){vel=0.45+dist/2600;dist+=vel*1.4;bd+=vel;
if(imanT>0)imanT--;if(x2T>0)x2T--;if(invuln>0)invuln--;
if(fiscalT>0){fiscalT--;if(fiscalT<=180){fiscal.position.z+=0.055;cao.position.z+=0.055;if(fiscalT==180)aviso('😎 Despistas-te o fiscal!')}
fiscal.position.x+=(taxi.position.x+0.8-fiscal.position.x)*0.12;cao.position.x+=(taxi.position.x-0.9-cao.position.x)*0.12;
fiscal.position.y=Math.abs(Math.cos(tempo*12))*0.2;cao.position.y=Math.abs(Math.sin(tempo*14))*0.15;cao.rotation.x=Math.sin(tempo*14)*0.13;rabo.rotation.z=Math.sin(tempo*16)*0.6;
if(fiscalT<=0){fiscal.visible=false;cao.visible=false}}
if(bd>520){bd=0;bi=(bi+1)%blocos.length;W.pintar(bi);novoMarco();aviso('Quarteirão '+blocos[bi][0])}
moverMundo(vel);
if(marco){marco.g.position.z+=vel;
if(marco.g.position.z>-6&&!marco.contado){marco.contado=true;
if(marco.tipo=='escola'){if(col.escolas.indexOf(marco.nome)<0){col.escolas.push(marco.nome);aviso('🏫 ESCOLA RARA: '+marco.nome+'! +500')}else aviso('🏫 '+marco.nome+' +500');ganha(500)}
else{var id=marco.q+(marco.tipo=='basket'?'-BASKET':'');if(col.quadras.indexOf(id)<0){col.quadras.push(id);aviso(marco.tipo=='basket'?'🏀 QUADRA K! +300':'⚽ Quadra do '+marco.q+'! +200')}else aviso('⚽ Quadra do '+marco.q);ganha(marco.tipo=='basket'?300:200)}
guarda()}
if(marco.g.position.z>28){scene.remove(marco.g);marco=null}}
if(--spawn<=0){spawn=Math.max(26,52-vel*26);var r=Math.random(),l=Math.floor(Math.random()*3)-1,g;
if(r<0.16){g=pessoa(cores[Math.floor(Math.random()*8)]);g.position.set(laneX(l),0,-100);scene.add(g);ents.push({g:g,lane:l,tipo:'pass',done:false})}
else if(r<0.36){for(var i=0;i<5;i++)moeda(l,-100-i*4)}
else if(r<0.54){g=veiculo(cores[Math.floor(Math.random()*8)],0x222222);g.rotation.y=Math.PI;g.position.set(laneX(l),0,-100);scene.add(g);ents.push({g:g,lane:l,tipo:'carro',done:false})}
else if(r<0.64){g=kupapata();g.rotation.y=Math.PI;g.position.set(laneX(l),0,-100);scene.add(g);ents.push({g:g,lane:l,tipo:'mota',done:false})}
else if(r<0.76){g=cone();g.position.set(laneX(l),0,-100);scene.add(g);ents.push({g:g,lane:l,tipo:'cone',done:false})}
else if(r<0.84){g=new THREE.Group();var bb=new THREE.Mesh(new THREE.CircleGeometry(1.05,20),new THREE.MeshBasicMaterial({color:0x121212}));bb.rotation.x=-Math.PI/2;bb.position.y=0.04;g.add(bb);
var bd2=new THREE.Mesh(new THREE.RingGeometry(1.05,1.32,20),new THREE.MeshBasicMaterial({color:0x6b5a44}));bd2.rotation.x=-Math.PI/2;bd2.position.y=0.035;g.add(bd2);
g.position.set(laneX(l),0,-100);scene.add(g);ents.push({g:g,lane:l,tipo:'buraco',done:false});for(var i=0;i<3;i++)moeda(l,-94-i*4)}
else if(r<0.90){var pt=['iman','bolha','x2'][Math.floor(Math.random()*3)];g=poderMesh(pt);g.position.set(laneX(l),0,-100);scene.add(g);ents.push({g:g,lane:l,tipo:'poder',poder:pt,done:false})}
else if(r<0.96){g=camiao();g.position.set(laneX(l),0,-112);scene.add(g);ents.push({g:g,lane:l,tipo:'camiao',done:false});for(var i=0;i<6;i++)moeda(l,-106-i*3.4,true);aviso('🚛 CAMIÃO! Sobe a rampa!')}
else{for(var i=0;i<5;i++)moeda(l,-100-i*4)}}
var alvoBase=0;
ents=ents.filter(function(e){e.g.position.z+=vel*(e.tipo=='camiao'?0.55:1)+((e.tipo=='carro'||e.tipo=='mota')?vel*0.4:0);
if(e.g.userData.rodas)e.g.userData.rodas.forEach(function(r){r.rotation.x-=vel*1.5});
if(e.tipo=='carro')e.g.position.y=Math.abs(Math.sin(tempo*19+e.g.position.z))*0.04;
if(e.tipo=='mota'){e.g.rotation.z=Math.sin(tempo*9+e.g.position.z)*0.1;e.g.position.y=Math.abs(Math.sin(tempo*25+e.g.position.z))*0.055}
if(e.tipo=='poder'){e.g.use
