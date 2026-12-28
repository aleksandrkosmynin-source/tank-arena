const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, 'index.html');
let html = fs.readFileSync(file, 'utf8');

// Магазин не добавляется. Обновляется только небоевой экран ангара.
if (!html.includes('id="referenceHangarUI"')) {
  html = html.replace('const player=makeTank(0x9a7951);', 'const player=makeTank(0x626b3b);');
  html = html.replace(
    'const player=makeTank(0x626b3b);player.position.set(0,0,0);player.rotation.y=-.28;',
    'const player=makeTank(0x626b3b);player.position.set(0,0,0);player.rotation.y=-.28;window.__garageDisplay={player,camera,scene};'
  );

  const ui = [
    '<div id="referenceHangarUI">',
    '<div class="refProfile"><div class="refAvatar">A<span>5</span></div><div><b>aleksandr_kosm</b> <strong>[1-A-1]</strong></div></div>',
    '<div class="refWallet"><span>0</span><span>60</span><span>1 670 130</span><span>16 547</span></div>',
    '<div class="refTopCenter"><div class="refMode">Соло-игра<br><small>Создать взвод</small></div><button class="refDrop" id="refSquad" type="button">⌄</button><button class="refBattle" id="refBattle" type="button">В БОЙ!</button><button class="refMode refModeButton" id="refMode" type="button">Обычный бой<br><small>Сменить режим</small></button></div>',
    '<nav class="refLeft"><button type="button" data-ref-nav="Новости">✉<small>Новости</small></button><button type="button" id="openTreeFromNav">♟<small>Танки</small></button><button type="button" data-ref-nav="Задачи">☑<small>Задачи</small></button><button type="button" data-ref-nav="Хранилище">⬡<small>Хранилище</small></button><button type="button" data-ref-nav="Чат">▤<small>Чат</small></button><button type="button" data-ref-nav="Кланы">♧<small>Кланы</small></button><button type="button" data-ref-nav="Турниры">🏆<small>Турниры</small></button><button type="button" data-ref-nav="Сообщества">●<small>Сообщества</small></button><button type="button" data-ref-nav="Настройки">⚙<small>Настройки</small></button></nav>',
    '<div class="refEvents"><div>Розыгрыш<br>«Мегаразморозка»<small>3д 24ч</small></div><div>Тайник рыцаря<small>27д 23ч</small></div></div>',
    '<div class="refTools"><button type="button" data-ref-tool="Экипаж">👨‍✈️<small>Экипаж</small></button><button type="button" id="refUpgrades">⚙<small>Улучшения</small></button><button type="button" id="refCamo">🎨<small>Камуфляж</small></button><button type="button" id="refEquipment">🧰<small>Снаряжение</small></button><button type="button" data-ref-tool="Амуниция">◉<small>Амуниция</small></button><button type="button" data-ref-tool="Боекомплект">⚒<small>Боекомплект</small></button><button type="button" id="refWarehouse">◈<small>Оборудование</small></button></div>',
    '<div class="refTankStrip"><button type="button" class="refTankCard active">AC IV Sentinel</button><button type="button" class="refTankCard">Bassotto</button><button type="button" class="refTankCard">Type T-34</button><button type="button" class="refTankCard">МБ-43 Ньютон</button><button type="button" class="refTankCard">M5A1 Stuart</button><button type="button" class="refTankCard">БТ-2</button><button type="button" class="refTankCard">Cruiser III</button><button type="button" class="refTankCard">10TP</button><button type="button" class="refTankCard">Cruiser II</button><button type="button" class="refTankCard">Восстановить</button></div>',
    '</div>'
  ].join('');
  html = html.replace('<div id="treeOverlay">', ui + '\n<div id="treeOverlay">');

  const css = [
    '#overlay{background:transparent!important;pointer-events:none}',
    '#garageTop,#wallet,#mapPicker,#garageLeft,#garageCaption,#garageHelp,#garageTools,#garageBottom{display:none!important}',
    '#referenceHangarUI{position:absolute;inset:0;pointer-events:none;color:#fff;font-family:Arial,sans-serif;text-shadow:0 1px 3px #000}',
    '.refProfile{position:absolute;left:8px;top:7px;display:flex;align-items:center;gap:12px;font-size:15px}.refProfile strong{color:#ffb72f}',
    '.refAvatar{width:62px;height:62px;border:3px solid #d6ad46;border-radius:50%;background:radial-gradient(circle at 50% 35%,#e0c58c,#60412c 62%,#211b19);display:grid;place-items:center;font-size:23px;font-weight:bold;position:relative}.refAvatar span{position:absolute;right:-5px;top:-5px;background:#df3434;padding:1px 5px;border-radius:3px;font-size:13px}',
    '.refWallet{position:absolute;right:85px;top:7px;display:flex;gap:18px;font-size:14px;font-weight:bold}.refWallet span{white-space:nowrap}.refWallet span:before{content:"◆";color:#e6c45d;margin-right:6px}',
    '.refTopCenter{position:absolute;top:60px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:12px}.refMode{font-size:14px;font-weight:bold;line-height:1.25}.refMode small{font-size:11px}.refDrop{background:#e5a84c;color:#17202a;padding:8px 12px;border-radius:4px;font-size:21px}.refBattle{background:#a6e53c;color:#243015;font-size:22px;font-weight:900;padding:10px 32px;border-radius:4px;box-shadow:0 3px 0 #537b1d;pointer-events:auto}',
    '.refLeft{position:absolute;left:0;top:82px;bottom:102px;width:82px;background:linear-gradient(90deg,#172b3bdc,#172b3b99);display:flex;flex-direction:column;justify-content:space-around;text-align:center;padding:8px 3px;font-size:11px;font-weight:bold;pointer-events:auto}.refLeft button{display:block;width:100%;padding:8px 1px;border:0;border-bottom:1px solid #ffffff13;background:transparent;color:#fff;font-size:11px;cursor:pointer}.refLeft button small{display:block;margin-top:3px;font-size:10px}',
    '.refEvents{position:absolute;right:8px;top:112px;width:190px;display:grid;gap:14px}.refEvents div{padding:10px;background:linear-gradient(110deg,#243748dd,#5b4b42dd);border:1px solid #c6b16b;border-radius:4px;font-size:12px;font-weight:bold}.refEvents small{display:block;margin-top:8px;font-size:11px}',
    '.refTools{position:absolute;left:25%;right:20%;bottom:108px;display:flex;justify-content:center;gap:12px;white-space:nowrap;font-size:12px;font-weight:bold;pointer-events:auto}.refTools button{background:#111b25a8;color:#fff;border:0;padding:4px 5px;font-size:12px;cursor:pointer;pointer-events:auto}.refTools small{display:block;font-size:12px;margin-top:3px}',
    '.refTankStrip{position:absolute;left:82px;right:0;bottom:0;height:100px;background:linear-gradient(0deg,#101923f5,#1b2b35df);border-top:1px solid #c4a44b;display:flex;gap:5px;align-items:stretch;padding:7px 8px;overflow:hidden;pointer-events:auto}.refTankStrip button{flex:1;min-width:105px;border:1px solid #71808a;background:linear-gradient(145deg,#59604e,#17232c);padding:56px 5px 4px;font-size:11px;font-weight:bold;position:relative;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#fff;cursor:pointer}.refTankStrip button.active{border:2px solid #b7df57;background:linear-gradient(145deg,#6e8055,#243a32)}.refTankStrip button:before{content:"";position:absolute;left:12px;right:12px;top:12px;height:34px;background:linear-gradient(145deg,#c1b59a,#6d705f);clip-path:polygon(5% 60%,20% 28%,70% 22%,96% 55%,88% 82%,12% 82%)}',
    '#game{cursor:grab}',
    'body:not(.in-battle) #modulePanel,body:not(.in-battle) #killFeed,body:not(.in-battle) #combatControls{display:none!important}',
    '@media(max-width:900px){.refWallet{right:8px;top:54px;gap:8px;font-size:11px}.refTopCenter{top:94px}.refEvents{display:none}.refTools{left:60px;right:10px;gap:5px;font-size:10px}.refTankStrip{left:58px}.refLeft{width:58px}.refTankStrip div{min-width:92px}}'
  ].join('\n');
  html = html.replace('</style>', css + '\n</style>');

  const loader = String.raw`<script type="module">
(async()=>{
 try {
  const {GLTFLoader}=await import('https://esm.sh/three@0.160.0/examples/jsm/loaders/GLTFLoader.js?bundle');
  const api=window.tankArenaAssets;const display=window.__garageDisplay;
  if(!api?.loadModel||!display?.scene||!display?.player) throw new Error('Не удалось подключить загрузчик 3D-моделей');
  const gltfLoader=new GLTFLoader();
  const load=async name=>{
   const bytes=await api.loadModel(name);
   if(!bytes||!bytes.byteLength) throw new Error('Файл модели пуст: '+name);
   const buffer=bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength);
   return await new Promise((resolve,reject)=>gltfLoader.parse(buffer,'',g=>resolve(g.scene),reject));
  };
  const [room,tank]=await Promise.all([load('scene'),load('tank')]);
  const T=window.THREE;
  room.name='ImportedHangarScene';
  room.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
  const rb=new T.Box3().setFromObject(room),rs=rb.getSize(new T.Vector3()),rc=rb.getCenter(new T.Vector3());
  const roomScale=70/Math.max(rs.x,rs.z,1);
  room.scale.setScalar(roomScale);
  room.position.set(-rc.x*roomScale,-rb.min.y*roomScale,-rc.z*roomScale);
  // Оливково-зелёная палитра ангара: перекрашиваем только окружение, не модель танка.
  room.traverse(o=>{
   if(!o.isMesh)return;
   const wasArray=Array.isArray(o.material);
   const mats=wasArray?o.material:[o.material];
   const tag=((o.name||'')+' '+mats.map(m=>m?.name||'').join(' ')).toLowerCase();
   const recolored=mats.map(m=>{
    if(!m)return m;
    const mat=m.clone();
    if(/floor|ground|concrete|platform/.test(tag)){
     mat.color?.set('#4b5056');
     if('roughness' in mat)mat.roughness=.92;
    }else if(/ceiling|beam|metal|steel|door|frame/.test(tag)){
     mat.color?.set('#737a82');
     if('roughness' in mat)mat.roughness=.78;
    }else if(!/light|lamp|emiss|screen|monitor/.test(tag)){
     mat.color?.set('#92989e');
     if('roughness' in mat)mat.roughness=.86;
    }
    mat.needsUpdate=true;
    return mat;
   });
   o.material=wasArray?recolored:recolored[0];
  });
  display.scene.add(room);
  room.visible=!document.body.classList.contains('in-battle');
  window.__importedHangar=room;
  if(display.hangar)display.hangar.visible=false;
  if(display.ground)display.ground.visible=false;
  if(display.grid)display.grid.visible=false;
  // Собираем все детали GLB в один узел, сохраняя исходные мировые координаты.
  // Это объединяет корпус, гусеницы и колёса в одну модель без перестановки деталей.
  tank.updateMatrixWorld(true);
  const tankParts=[];
  tank.traverse(o=>{if(o.isMesh)tankParts.push(o);});
  if(!tankParts.length)throw new Error('В модели танка не найдены детали');
  const assembledTank=new T.Group();
  assembledTank.name='AssembledTankModel';
  tankParts.forEach(part=>{
   assembledTank.attach(part);
   part.visible=true;
   part.castShadow=true;
   part.receiveShadow=true;
  });
  const tb=new T.Box3().setFromObject(assembledTank),ts=tb.getSize(new T.Vector3()),tc=tb.getCenter(new T.Vector3());
  const tankScale=4.2/Math.max(ts.x,ts.y,ts.z,1);
  assembledTank.scale.setScalar(tankScale);
  assembledTank.position.set(-tc.x*tankScale,-tb.min.y*tankScale,-tc.z*tankScale);
  // Разворачиваем собранную модель целиком для правильного отображения в ангаре.
  assembledTank.rotation.y=Math.PI;
  display.player.children.forEach(o=>{o.visible=false;});
  display.player.add(assembledTank);
  display.player.position.set(0,0,0);
  display.player.rotation.y=-.28;
  const target=new T.Vector3(0,1.35,0);
  display.camera.position.set(0,7.5,17);
  display.camera.lookAt(target);
  window.__tankModelsLoaded=true;
  const status=document.getElementById('centerMsg');
  if(status){status.textContent='Ангар загружен';status.style.opacity='1';setTimeout(()=>{status.style.opacity='0';},1800);}
 } catch(e) {
  console.error('Ошибка загрузки 3D-моделей:',e);
  const m=document.getElementById('centerMsg');
  if(m){m.textContent='Не удалось загрузить ангар: '+e.message;m.style.opacity='1';}
 }
})();
</script>`;
const binds = String.raw`<script>
(function(){
 const click=id=>document.getElementById(id)?.click();
 document.getElementById('refBattle')?.addEventListener('click',()=>click('start'));
 document.getElementById('openTreeFromNav')?.addEventListener('click',()=>click('openTree'));
 document.getElementById('refUpgrades')?.addEventListener('click',()=>click('openUpgrades'));
 document.getElementById('refCamo')?.addEventListener('click',()=>click('openCamo'));
 document.getElementById('refWarehouse')?.addEventListener('click',()=>click('openWarehouse'));
 document.getElementById('refEquipment')?.addEventListener('click',()=>{const b=[...document.querySelectorAll('#garageTools button')].find(x=>/Снаряжение/.test(x.textContent));b?.click();});
 document.getElementById('refMode')?.addEventListener('click',()=>{const s=document.getElementById('gameModeSelect');if(s){s.value=s.value==='classic'?'bigboss':'classic';s.dispatchEvent(new Event('change',{bubbles:true}));}});
 document.querySelectorAll('.refTankCard').forEach(b=>b.addEventListener('click',()=>document.querySelectorAll('.refTankCard').forEach(x=>x.classList.toggle('active',x===b))));
 document.querySelectorAll('[data-ref-nav],[data-ref-tool]').forEach(b=>b.addEventListener('click',()=>{const n=b.dataset.refNav||b.dataset.refTool;const m=document.getElementById('centerMsg');if(m){m.textContent=n+' — раздел интерфейса';m.style.opacity='1';setTimeout(()=>m.style.opacity='0',1500);}}));
})();
</script>`;

  const interaction = [
    '<script>(function(){',
    'const canvas=document.getElementById("game");let drag=false,lastX=0,lastY=0,yaw=0,pitch=.32,distance=18;const target=new THREE.Vector3(0,1.35,0);const camera=window.__garageDisplay.camera;',
    'canvas.addEventListener("pointerdown",e=>{if(document.body.classList.contains("in-battle"))return;drag=true;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(e.pointerId);canvas.style.cursor="grabbing";});',
    'canvas.addEventListener("pointermove",e=>{if(!drag)return;yaw-=(e.clientX-lastX)*.008;pitch=Math.max(.08,Math.min(1.05,pitch+(e.clientY-lastY)*.005));lastX=e.clientX;lastY=e.clientY;camera.position.set(target.x+distance*Math.sin(yaw)*Math.cos(pitch),target.y+distance*Math.sin(pitch),target.z+distance*Math.cos(yaw)*Math.cos(pitch));camera.lookAt(target);});',
    'const stop=()=>{drag=false;canvas.style.cursor="grab";};canvas.addEventListener("pointerup",stop);canvas.addEventListener("pointercancel",stop);',
    'canvas.addEventListener("wheel",e=>{if(document.body.classList.contains("in-battle"))return;e.preventDefault();distance=Math.max(7,Math.min(28,distance*(e.deltaY>0?1.08:.92)));camera.position.set(target.x+distance*Math.sin(yaw)*Math.cos(pitch),target.y+distance*Math.sin(pitch),target.z+distance*Math.cos(yaw)*Math.cos(pitch));camera.lookAt(target);},{passive:false});',
    '})();</script>'
  ].join('');
  html = html.replace('</body>', interaction + '\n' + loader + '\n' + binds + '\n</body>');
  html = html.replace('</body>', '<script>document.getElementById("openTreeFromNav")?.addEventListener("click",()=>document.getElementById("openTree")?.click());</script>\\n</body>');
}


/* Немецкое дерево техники: только уровни IV–X, по референсному скриншоту. */
if (!html.includes('id="germanyTreeReference"')) {
  const germanyTree = String.raw`
<div id="treeOverlay"><div id="germanyTreeReference">
  <header class="gtr-head"><button id="closeTree" class="gtr-back" type="button">←</button><b>Дерево танков / Германия</b><div class="gtr-currency"><span>23ч 40м</span><span>60</span><span>2 230 130</span><span>36 147</span></div></header>
  <aside class="gtr-countries"><div>🇷🇺<small>СССР</small></div><div>🇺🇸<small>США</small></div><div class="active">🇩🇪<small>Германия</small></div><div>🇬🇧<small>Британия</small></div><div>🇯🇵<small>Япония</small></div><div>🇨🇳<small>Китай</small></div><div>🇫🇷<small>Франция</small></div><div>🇪🇺<small>Сборная Европа</small></div><div>🌐<small>Сборная нация</small></div></aside>
  <main class="gtr-scroll"><div class="gtr-columns">
    <section><h3>IV</h3><article>Hetzer <b>80.7k</b><small>IV</small></article><article>Pz. IV D <b>80.7k</b><small>IV</small></article></section>
    <section><h3>V</h3><article>StuG III G <b>380k</b><small>V · 13.1k ★</small></article><article>Pz. IV G <b>380k</b><small>V · 2 516 ★</small></article><article>Leopard <b>380k</b><small>V · 6 047 ★</small></article></section>
    <section><h3>VI</h3><article>Nashorn <b>859k</b><small>VI · 32 ★</small></article><article>Jg.Pz. IV <b>864k</b><small>VI · 1 907 ★</small></article><article>VK 30.01 P <b>874k</b><small>VI</small></article><article>VK 36.01 H <b>888k</b><small>VI · 102 ★</small></article><article>VK 30.01 D <b>30k</b><small>VI</small></article><article>VK 28.01 <b>30k</b><small>VI</small></article></section>
    <section><h3>VII</h3><article>St. Emil <b>1.23M</b><small>VII</small></article><article>JPanther <b>45.9k</b><small>VII · -25%</small></article><article>Tiger (P) <b>18.5k</b><small>VII</small></article><article>Tiger I <b>1.32M</b><small>VII · 28.2k ★</small></article><article>Panther <b>37.8k</b><small>VII · -25%</small></article><article>VK 30.02 D <b>41.4k</b><small>VII</small></article><article>SP I C <b>38.1k</b><small>VII</small></article></section>
    <section><h3>VIII</h3><article>Rhm.-B. WT <b>2.16M</b><small>VIII · -10%</small></article><article>JPanther II <b>58.1k</b><small>VIII · -25%</small></article><article>Ferdinand <b>112k</b><small>VIII · -25%</small></article><article>VK 45.02 A <b>67.5k</b><small>VIII</small></article><article>VK 100.01… <b>2.2M</b><small>VIII · 80.4k ★</small></article><article>Tiger II <b>2.2M</b><small>VIII · 28.2k ★</small></article><article>Panther II <b>66.3k</b><small>VIII</small></article><article>Indien-Pz. <b>60.8k</b><small>VIII</small></article><article>Ru 251 <b>69.5k</b><small>VIII</small></article></section>
    <section><h3>IX</h3><article>WT auf Pz. IV <b>16.2k</b><small>IX</small></article><article>Jagd(tiger) <b>160k</b><small>IX</small></article><article>VK 45.02 B <b>168k</b><small>IX</small></article><article>Mäuschen <b>160k</b><small>IX</small></article><article>E 75 <b>3.3M</b><small>IX</small></article><article>E 50 <b>161k</b><small>IX</small></article><article>Leopard PTA <b>172k</b><small>IX</small></article></section>
    <section><h3>X</h3><article>Grille 15 <b>192k</b><small>X · -25%</small></article><article>Jg.Pz. E 100 <b>203k</b><small>X</small></article><article>VK 72.01 K <b>183k</b><small>X</small></article><article>Maus <b>184k</b><small>X</small></article><article>E 100 <b>220k</b><small>X</small></article><article>E 50 M <b>190k</b><small>X · -25%</small></article><article>Leopard 1 <b>202k</b><small>X</small></article></section>
  </div></main>
  <footer class="gtr-levels">IV <span>V</span><span>VI</span><span>VII</span><span>VIII</span><span>IX</span><span>X</span></footer>
  <div id="legacyTreeControls" hidden><span id="selectedTank">Hetzer · IV</span><button id="researchModule" type="button"></button><button id="researchTank" type="button"></button><button id="buyTank" type="button"></button><button id="treeBattle" type="button"></button></div>
</div></div>
<style>
#germanyTreeReference{position:fixed;inset:0;background:linear-gradient(115deg,#18232beF,#303337f2);color:#f4f4f4;font:14px Arial,sans-serif;z-index:9}
.gtr-head{height:88px;border-bottom:2px solid #d7d7d7;display:flex;align-items:flex-start;padding:12px 28px;gap:18px}
.gtr-head>b{font-size:16px;padding-top:3px}.gtr-back{background:transparent;color:#fff;padding:0 12px;font-size:28px}.gtr-currency{margin-left:auto;display:flex;gap:24px;font-weight:bold}
.gtr-countries{position:absolute;left:0;top:88px;bottom:0;width:82px;background:#152733d9;display:flex;flex-direction:column;justify-content:space-around;text-align:center;padding:8px 3px}
.gtr-countries div{font-size:22px;padding:4px 0}.gtr-countries small{display:block;font-size:11px;font-weight:bold}.gtr-countries .active{background:#465b51;border-left:4px solid #a6c85b}
.gtr-scroll{position:absolute;left:82px;right:0;top:89px;bottom:42px;overflow:auto;padding:14px 18px}
.gtr-columns{display:grid;grid-template-columns:repeat(7,minmax(170px,1fr));gap:22px;min-width:1250px;align-items:start}
.gtr-columns section{display:flex;flex-direction:column;gap:14px;position:relative}
.gtr-columns h3{margin:0 0 2px;padding:0 8px 8px;border-bottom:1px solid #9c9c9c;color:#eee}
.gtr-columns article{position:relative;min-height:72px;border:1px solid #b9b9b9;border-radius:4px;background:linear-gradient(135deg,#596068d9,#30343bdc);padding:36px 8px 7px;font-size:13px;font-weight:bold;box-shadow:0 2px 6px #0005}
.gtr-columns article:before{content:"";position:absolute;top:7px;left:50%;transform:translateX(-50%);width:74px;height:29px;background:linear-gradient(145deg,#c5c8c8,#72787b);clip-path:polygon(5% 60%,20% 28%,70% 22%,96% 55%,88% 82%,12% 82%)}
.gtr-columns article b{float:right;font-size:12px}.gtr-columns article small{display:block;color:#e0e0e0;font-size:10px;margin-top:3px}
.gtr-levels{position:absolute;left:82px;right:0;bottom:0;height:42px;background:#111a20d9;display:flex;justify-content:space-around;align-items:center;font-weight:bold}
@media(max-width:700px){.gtr-head{padding:10px}.gtr-currency{gap:7px;font-size:10px}.gtr-countries{width:58px}.gtr-scroll{left:58px}.gtr-levels{left:58px}}
</style>
`;
  html = html.replace(/<div id="treeOverlay">[\s\S]*?<div id="scopeHUD">/, germanyTree + '\n<div id="scopeHUD">');
}


/* Hetzer reference flow: static garage screens, no combat controls. */
if (!html.includes('id="hetzerReferenceScreens"')) {
 const markup = String.raw`<div id="hetzerReferenceScreens">
 <section id="hzUpgrade" class="hzView"><header><button data-back="tree">←</button><b>Hetzer <small>IV · Германия</small></b><button class="hzInspect">ОСМОТР</button></header>
 <main><div><h2>Модули</h2><div class="hzModules">
 <button class="selected" data-module="Орудие">Орудие</button><button data-module="Башня">Башня</button><button data-module="Ходовая">Ходовая</button><button data-module="Двигатель">Двигатель</button><button data-module="Радиостанция">Радиостанция</button></div><p id="hzSelected">Выбран модуль: Орудие</p><p class="hzModuleHint">Выбери модуль, чтобы увидеть его изменения характеристик.</p></div>
 <aside><b>Характеристики</b><div id="hzStatText">Изменения выбранного модуля отображаются здесь.</div><strong>Купи танк, чтобы установить модуль</strong></aside></main>
 <footer><span>Hetzer · IV</span><button class="hzInspect">ОСМОТР ТАНКА</button></footer></section>
 <section id="hzPreview" class="hzView" hidden><header><button data-back="upgrade">←</button><b>Hetzer <small>IV · Германия</small></b></header>
 <aside class="hzPreviewStats"><b>Характеристики</b><p>Панель характеристик остаётся справа при осмотре.</p></aside><footer><span>Hetzer · IV</span><button id="hzReturn">В АНГАР</button></footer></section></div>`;
 html=html.replace('</body>',markup+'\\n</body>');
 const css=String.raw`
#hetzerReferenceScreens{display:none;position:fixed;inset:0;z-index:30;color:#fff;font:14px Arial;text-shadow:0 1px 3px #000}#hetzerReferenceScreens.open{display:block}
#hetzerReferenceScreens .hzView{position:absolute;inset:0;background:linear-gradient(90deg,#111b22e8,#111b2277 55%,#111b22e8)}#hetzerReferenceScreens [hidden]{display:none!important}
.hzView header{height:74px;display:flex;align-items:center;gap:16px;padding:10px 24px;background:#111b25c9;border-bottom:1px solid #d2b45e}.hzView header b{font-size:21px}.hzView header small{display:block;font-size:12px;color:#ddd}.hzView button{cursor:pointer;border:1px solid #aeb8a9;border-radius:3px;padding:10px 17px;font-weight:bold;background:#a5dc43;color:#18220d}.hzView header button:first-child{background:#34434b;color:white;font-size:22px}
.hzView header button:last-child{margin-left:auto}.hzView main{position:absolute;left:8%;right:5%;top:105px;bottom:100px;display:grid;grid-template-columns:1fr 280px;gap:24px;align-items:center}.hzModules{display:grid;grid-template-columns:repeat(2,minmax(140px,1fr));gap:12px;max-width:560px;position:relative}.hzModules:before{content:"";position:absolute;left:25%;top:14%;bottom:14%;width:2px;background:#a6aeb0;opacity:.65;pointer-events:none}.hzModules button{position:relative;z-index:1;min-height:70px;text-align:left;background:#263a43;color:#fff;border:1px solid #87939a}.hzModules button.selected{border:2px solid #8ed34a;box-shadow:inset 0 0 0 1px #8ed34a}.hzModuleHint{color:#cbd5d8;font-size:12px}.hzView aside{background:#111c25e8;border:1px solid #bca45b;padding:18px;min-height:210px}.hzView aside #hzStatText{color:#d9e0e2;line-height:1.5;min-height:54px}.hzView aside strong{display:block;color:#9be65a;margin-top:22px}
.hzView footer{position:absolute;left:82px;right:0;bottom:0;height:88px;background:#101923f5;border-top:1px solid #c4a44b;display:flex;align-items:center;justify-content:space-between;padding:12px 26px;font-weight:bold}
#hzPreview{background:linear-gradient(90deg,#10192344,#10192322 58%,#101923d9)}#hzPreview .hzPreviewStats{position:absolute;right:28px;top:110px;width:255px;min-height:240px}
@media(max-width:700px){.hzView main{left:10px;right:10px;top:90px;bottom:85px;grid-template-columns:1fr;gap:8px}.hzModules{grid-template-columns:repeat(2,minmax(100px,1fr))}.hzModules button{min-height:50px}.hzView aside{min-height:100px;padding:10px}.hzView footer{left:58px;height:76px;padding:8px}}
`;
 html=html.replace('</style>',css+'\\n</style>');
 const js=String.raw`<script>(function(){
 const root=document.getElementById('hetzerReferenceScreens'),up=document.getElementById('hzUpgrade'),pv=document.getElementById('hzPreview');if(!root)return;
 function show(which){root.classList.add('open');up.hidden=which!=='upgrade';pv.hidden=which!=='preview';}
 function close(){root.classList.remove('open');}
 document.querySelectorAll('#germanyTreeReference article').forEach(el=>{if(el.textContent.includes('Hetzer')){el.style.cursor='pointer';el.addEventListener('click',()=>show('upgrade'));}});
 document.querySelectorAll('.hzModules button').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.hzModules button').forEach(x=>x.classList.toggle('selected',x===btn));document.getElementById('hzSelected').textContent='Выбран модуль: '+btn.dataset.module;document.getElementById('hzStatText').textContent='Выбран модуль: '+btn.dataset.module+'. Числовые значения пока не добавлены, потому что на просмотренном экране они не были подтверждены.';}));
 document.querySelectorAll('.hzInspect').forEach(btn=>btn.addEventListener('click',()=>show('preview')));
 document.querySelector('[data-back="tree"]').addEventListener('click',()=>{close();document.getElementById('treeOverlay').style.display='block';});
 document.querySelector('[data-back="upgrade"]').addEventListener('click',()=>show('upgrade'));
 document.getElementById('hzReturn').addEventListener('click',close);
})();</script>`;
 html=html.replace('</body>',js+'\\n</body>');
}

if (!html.includes('id="tankArenaUpdatePanel"')) {
  const updaterUi = String.raw`
<div id="tankArenaUpdatePanel" style="position:fixed;z-index:10020;right:18px;bottom:18px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;max-width:min(560px,calc(100vw - 36px));padding:10px 12px;border:1px solid #477487;border-radius:12px;background:#101c27ed;color:#eaf5fb;font:13px Arial;box-shadow:0 8px 30px #0009">
 <button id="tankArenaUpdateCheck" type="button" style="border:0;border-radius:8px;padding:10px 13px;background:#3a9dc2;color:#07141b;font-weight:bold;cursor:pointer">↻ Проверить обновления</button>
 <button id="tankArenaUpdateDownload" type="button" hidden style="border:0;border-radius:8px;padding:10px 13px;background:#e6b45c;color:#17120a;font-weight:bold;cursor:pointer">Скачать обновление</button>
 <button id="tankArenaUpdateInstall" type="button" hidden style="border:0;border-radius:8px;padding:10px 13px;background:#83d89b;color:#07140b;font-weight:bold;cursor:pointer">Перезапустить и установить</button>
 <span id="tankArenaUpdateStatus" role="status" style="min-width:150px;color:#c5d8e5">Проверяй обновления здесь</span>
</div>
<script>
(function(){
 const api=window.tankArenaUpdates;
 const panel=document.getElementById('tankArenaUpdatePanel');
 if(!api){panel.style.display='none';return;}
 const check=document.getElementById('tankArenaUpdateCheck');
 const download=document.getElementById('tankArenaUpdateDownload');
 const install=document.getElementById('tankArenaUpdateInstall');
 const status=document.getElementById('tankArenaUpdateStatus');
 function show(s){if(!s)return;status.textContent=s.message||'';download.hidden=s.state!=='available';install.hidden=s.state!=='downloaded';check.disabled=s.state==='checking'||s.state==='downloading';check.style.opacity=check.disabled?'.55':'1';}
 api.onStatus(show);
 check.addEventListener('click',async()=>{show({state:'checking',message:'Проверяем обновления…'});const r=await api.check();if(r&&!r.ok)show({state:'error',message:r.message});});
 download.addEventListener('click',async()=>{const r=await api.download();if(r&&!r.ok)show({state:'error',message:r.message});});
 install.addEventListener('click',()=>api.install());
})();
</script>`;
  html = html.replace('</body>', updaterUi + '\n</body>');
}

/* Confirmed reference data: camouflage categories and legendary behavior. */
if (!html.includes('id="camoTypeGuide"')) {
  const guide = '<p id="camoTypeGuide" style="color:#d8e0e4;line-height:1.55">Типы камуфляжей: <b>обычный</b>, <b>редкий</b>, <b>эпический</b> и <b>легендарный</b>. Легендарный камуфляж предназначен для определённого танка и меняет его название в бою.</p>';
  const anchor = '<p>Выбери камуфляж — он сразу применится к выбранному танку.</p>';
  if (html.includes(anchor)) html = html.replace(anchor, anchor + guide);
}

// Publish hangar references only after their const declarations have executed.
html = html.replace('showGarageScene();', 'showGarageScene();window.__garageDisplay.hangar=hangar;window.__garageDisplay.ground=ground;window.__garageDisplay.grid=grid;');


/* Перенос ангара в отдельную зону вне боевых карт. */
html = html.replace(
 'function showGarageScene(){cityMap.visible=false;desertMap.visible=false;riverMap.visible=false;moonMap.visible=false;hangar.visible=true;scene.background.setHex(0x26323b);scene.fog.color.setHex(0x26323b);scene.fog.near=120;scene.fog.far=260;}',
 'function showGarageScene(){cityMap.visible=false;desertMap.visible=false;riverMap.visible=false;moonMap.visible=false;hangar.visible=true;if(window.__importedHangar)window.__importedHangar.visible=true;hangar.position.x=1000;player.position.set(1000,0,0);camera.position.set(1010,7,17);camera.lookAt(1000,2.2,-4);scene.background.setHex(0x26323b);scene.fog.color.setHex(0x26323b);scene.fog.near=120;scene.fog.far=260;}'
);
html = html.replace(
 'function showBattleScene(){hangar.visible=false;const gravity=document.querySelector(\'#gameModeSelect\').value===\'gravity\';setMap(gravity?\'moon\':document.querySelector(\'#mapSelect\').value);}',
 'function showBattleScene(){hangar.visible=false;if(window.__importedHangar)window.__importedHangar.visible=false;hangar.position.x=0;const gravity=document.querySelector(\'#gameModeSelect\').value===\'gravity\';setMap(gravity?\'moon\':document.querySelector(\'#mapSelect\').value);}'
);
html = html.replace(
 'room.position.set(-rc.x*roomScale,-rb.min.y*roomScale,-rc.z*roomScale);',
 'room.position.set(1000-rc.x*roomScale,-rb.min.y*roomScale,-rc.z*roomScale);'
);
html = html.replace(
 'const target=new THREE.Vector3(0,1.35,0);const camera=window.__garageDisplay.camera;',
 'const target=new THREE.Vector3(1000,1.35,0);const camera=window.__garageDisplay.camera;'
);

fs.writeFileSync(file, html, 'utf8');
console.log('Patched Tank Arena with the reference hangar UI; shop remains disabled.');
