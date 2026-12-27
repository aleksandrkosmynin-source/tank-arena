const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, 'index.html');
let html = fs.readFileSync(file, 'utf8');
const marker = "let chosenTank='СТ-1 Универсал',chosenClass='Средний танк';applyTankIdentity(player,chosenTank);applyCamo();";
const shopAlreadyInstalled = html.includes('object2684ShopInstalled');
if (!shopAlreadyInstalled) {
  if (!html.includes(marker)) throw new Error('Could not find the garage initialization marker; game file was not changed.');
  const importMap = '<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js"}}</script>\\n';
  const threeTag = '<script src="https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js"';
  if (!html.includes(threeTag)) throw new Error('Three.js script tag was not found.');
  html = html.replace(threeTag, importMap + threeTag);
  const patch = String.raw`
/* === Object 268.4 premium garage shop === */
(function object2684ShopInstalled(){
 const SHOP_KEY='tankArenaObject2684Owned';
 let owned=localStorage.getItem(SHOP_KEY)==='1';
 const nav=document.querySelector('#garageLeft');
 const shopBtn=document.createElement('button');
 shopBtn.className='garageNav';shopBtn.type='button';
 shopBtn.innerHTML='<b>🛒</b>Магазин';
 shopBtn.style.cssText='cursor:pointer;color:#f5d46d;border:1px solid #b99a50;background:#172a36;border-radius:7px';
 nav.appendChild(shopBtn);
 const panel=document.createElement('div');
 panel.id='object2684ShopPanel';
 panel.style.cssText='display:none;position:fixed;z-index:10001;inset:8% 7%;overflow:auto;background:linear-gradient(145deg,#172b36f7,#0b141dfb);border:2px solid #55b9dc;border-radius:16px;padding:22px;color:#fff;font:15px Arial;box-shadow:0 18px 70px #000c';
 panel.innerHTML='<button id="o2684Close" style="float:right;background:#59666c;color:#fff">Закрыть ✕</button><h2 style="color:#75d8f4;margin-top:0">МАГАЗИН ТАНКОВ</h2><div style="display:flex;gap:20px;align-items:center;flex-wrap:wrap"><div style="flex:1;min-width:220px"><div style="font-size:22px;font-weight:bold">Объект 268.4</div><p>Коллекционная ПТ-САУ. Модель из файла Object2684.glb.</p><p style="font-size:19px;color:#7fe3ff">Цена: 7500 🟡 золота</p><p id="o2684OwnedText" style="color:#a8e8ad"></p><button id="o2684Buy" style="background:linear-gradient(#72dafa,#2784ad);color:#06151d">Купить за 7500 🟡</button><button id="o2684Select" style="display:none;background:#8ee05b;color:#142313">Выбрать в ангаре</button></div><div style="flex:1;min-width:180px;padding:18px;border:1px solid #477487;border-radius:12px;background:#0d1b25"><div style="font-size:48px;text-align:center">🛡️</div><div style="text-align:center;color:#b9dbe8">ПТ-САУ · Объект 268.4</div><p style="font-size:12px;color:#aabdc7">После покупки танк останется в коллекции на этом устройстве.</p></div></div><div id="o2684Status" style="margin-top:14px;color:#b9dbe8"></div>';
 document.body.appendChild(panel);
 const buy=panel.querySelector('#o2684Buy'),select=panel.querySelector('#o2684Select'),ownedText=panel.querySelector('#o2684OwnedText'),status=panel.querySelector('#o2684Status');
 function refresh(){owned=localStorage.getItem(SHOP_KEY)==='1';ownedText.textContent=owned?'✓ Уже куплен и сохранён в ангаре':'';buy.style.display=owned?'none':'inline-block';select.style.display=owned?'inline-block':'none';}
 shopBtn.onclick=()=>{panel.style.display='block';refresh();};
 panel.querySelector('#o2684Close').onclick=()=>panel.style.display='none';
 buy.onclick=()=>{if(wallet.gold<7500){status.textContent='Недостаточно золота. Нужно 7500 🟡.';return;}wallet.gold-=7500;saveWallet();localStorage.setItem(SHOP_KEY,'1');owned=true;refresh();status.textContent='Покупка успешна! Объект 268.4 добавлен в ангар.';};
 const originalReset=reset;
 reset=function(){
  originalReset();
  if(chosenTank==='Объект 268.4'){
   Object.assign(player.userData.stats,{hp:1800,armor:240,speed:30/3.6,turn:.72,damage:650,reload:8.5,penetration:310,ammoCapacity:5});
   player.userData.maxHp=1800;player.userData.hp=1800;player.userData.armor=240;
   playerHp=1800;playerArmor=240;
   document.querySelector('#hp').textContent='1800';
   document.querySelector('#armor').textContent='240';
  }
 };
 let glbModel=null,originalChildren=null,modelLoading=false;
 async function loadModel(){
  if(glbModel)return glbModel;
  if(modelLoading)throw new Error('Модель уже загружается, подожди немного.');
  modelLoading=true;
  try{
   const {GLTFLoader}=await import('https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/GLTFLoader.js');
   const loader=new GLTFLoader();
   const gltf=await new Promise((resolve,reject)=>loader.load('https://raw.githubusercontent.com/aleksandrkosmynin-source/tank-arena/main/Object2684.glb',resolve,undefined,reject));
   glbModel=gltf.scene;
   glbModel.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
   const box=new THREE.Box3().setFromObject(glbModel),size=box.getSize(new THREE.Vector3()),center=box.getCenter(new THREE.Vector3());
   glbModel.position.sub(center);
   const maxDim=Math.max(size.x,size.y,size.z)||1;
   glbModel.scale.setScalar(4.1/maxDim);
   glbModel.position.y+=.05;
   return glbModel;
  }finally{modelLoading=false;}
 }
 async function selectObject2684(){
  if(!owned){status.textContent='Сначала купи танк.';return;}
  status.textContent='Загружаю 3D-модель…';
  try{
   const model=await loadModel();
   if(!originalChildren)originalChildren=Array.from(player.children);
   originalChildren.forEach(o=>o.visible=false);
   if(model.parent)model.parent.remove(model);
   player.add(model);
   player.userData.object2684Model=model;
   chosenTank='Объект 268.4';chosenClass='ПТ-САУ';
   applyClass(player,chosenClass);
   Object.assign(player.userData.stats,{hp:1800,armor:240,speed:30/3.6,turn:.72,damage:650,reload:8.5,penetration:310,ammoCapacity:5});
   player.userData.maxHp=1800;player.userData.hp=1800;player.userData.armor=240;
   if(player.userData.barrelPivot)player.userData.barrelPivot.visible=false;
   droneMount.visible=false;document.body.classList.remove('twin-selected');
   document.querySelectorAll('.tankCard').forEach(c=>c.classList.remove('active'));
   document.querySelector('#garageSelected').textContent='Объект 268.4';
   document.querySelector('#selectedTank').textContent='Объект 268.4 · коллекционная ПТ-САУ';
   status.textContent='Объект 268.4 выбран в ангаре. Нажми «В БОЙ!» для игры.';
   panel.style.display='none';
  }catch(e){status.textContent='Не удалось загрузить модель: '+e.message;console.error(e);}
 }
 select.onclick=selectObject2684;
 ['#exclusiveTank','#twinTank','#grilleTank','#rocketTank','#droneTank'].forEach(sel=>{const b=document.querySelector(sel);if(b)b.addEventListener('click',()=>{if(originalChildren){if(glbModel&&glbModel.parent)glbModel.parent.remove(glbModel);originalChildren.forEach(o=>o.visible=true);originalChildren=null;}});});
 refresh();
})();
`;
  html = html.replace(marker, marker + patch);
}

// The in-app updater is injected on every build, including rebuilds of an already patched game.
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
 function show(s){
  if(!s)return;
  status.textContent=s.message||'';
  download.hidden=s.state!=='available';
  install.hidden=s.state!=='downloaded';
  check.disabled=s.state==='checking'||s.state==='downloading';
  check.style.opacity=check.disabled?'.55':'1';
 }
 api.onStatus(show);
 check.addEventListener('click',async()=>{show({state:'checking',message:'Проверяем обновления…'});const r=await api.check();if(r&&!r.ok)show({state:'error',message:r.message});});
 download.addEventListener('click',async()=>{const r=await api.download();if(r&&!r.ok)show({state:'error',message:r.message});});
 install.addEventListener('click',()=>api.install());
})();
</script>
`;
  html = html.replace('</body>', updaterUi + '\\n</body>');
}
fs.writeFileSync(file, html, 'utf8');
console.log('Patched tank_arena_windows/index.html with Object 268.4 shop.');
