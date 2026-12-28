const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, 'index.html');
let html = fs.readFileSync(file, 'utf8');

// Магазин не добавляется. Обновляется только небоевой экран ангара.
if (!html.includes('id="referenceHangarUI"')) {
  html = html.replace('const player=makeTank(0x9a7951);', 'const player=makeTank(0x626b3b);');
  html = html.replace(
    'const player=makeTank(0x626b3b);player.position.set(0,0,0);player.rotation.y=-.28;',
    'const player=makeTank(0x626b3b);player.position.set(0,0,0);player.rotation.y=-.28;window.__garageDisplay={player,camera};'
  );

  const ui = [
    '<div id="referenceHangarUI">',
    '<div class="refProfile"><div class="refAvatar">A<span>5</span></div><div><b>aleksandr_kosm</b> <strong>[1-A-1]</strong></div></div>',
    '<div class="refWallet"><span>0</span><span>60</span><span>1 670 130</span><span>16 547</span></div>',
    '<div class="refTopCenter"><div class="refMode">Соло-игра<br><small>Создать взвод</small></div><div class="refDrop">⌄</div><button class="refBattle" disabled>В БОЙ!</button><div class="refMode">Обычный бой<br><small>Сменить режим</small></div></div>',
    '<nav class="refLeft"><div>Новости</div><div>Танки</div><div>Задачи</div><div>Хранилище</div><div>Чат</div><div>Кланы</div><div>Турниры</div><div>Сообщества</div><div>Настройки</div></nav>',
    '<div class="refEvents"><div>Розыгрыш<br>«Мегаразморозка»<small>3д 24ч</small></div><div>Тайник рыцаря<small>27д 23ч</small></div></div>',
    '<div class="refTools"><span>Экипаж</span><span>Улучшения</span><span>Камуфляж</span><span>Снаряжение</span><span>Амуниция</span><span>Боекомплект</span><span>Оборудование</span></div>',
    '<div class="refTankStrip"><div>AC IV Sentinel</div><div>Bassotto</div><div>Type T-34</div><div>МБ-43 Ньютон</div><div>M5A1 Stuart</div><div>БТ-2</div><div>Cruiser III</div><div>10TP</div><div>Cruiser II</div><div>Восст...</div></div>',
    '</div>'
  ].join('');
  html = html.replace('</div>\n\n<div id="treeOverlay">', ui + '\n</div>\n\n<div id="treeOverlay">');

  const css = [
    '#overlay{background:transparent!important;pointer-events:none}',
    '#garageTop,#wallet,#mapPicker,#garageLeft,#garageCaption,#garageHelp,#garageTools,#garageBottom{display:none!important}',
    '#referenceHangarUI{position:absolute;inset:0;pointer-events:none;color:#fff;font-family:Arial,sans-serif;text-shadow:0 1px 3px #000}',
    '.refProfile{position:absolute;left:8px;top:7px;display:flex;align-items:center;gap:12px;font-size:15px}.refProfile strong{color:#ffb72f}',
    '.refAvatar{width:62px;height:62px;border:3px solid #d6ad46;border-radius:50%;background:radial-gradient(circle at 50% 35%,#e0c58c,#60412c 62%,#211b19);display:grid;place-items:center;font-size:23px;font-weight:bold;position:relative}.refAvatar span{position:absolute;right:-5px;top:-5px;background:#df3434;padding:1px 5px;border-radius:3px;font-size:13px}',
    '.refWallet{position:absolute;right:85px;top:7px;display:flex;gap:18px;font-size:14px;font-weight:bold}.refWallet span{white-space:nowrap}.refWallet span:before{content:"◆";color:#e6c45d;margin-right:6px}',
    '.refTopCenter{position:absolute;top:60px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:12px}.refMode{font-size:14px;font-weight:bold;line-height:1.25}.refMode small{font-size:11px}.refDrop{background:#e5a84c;color:#17202a;padding:8px 12px;border-radius:4px;font-size:21px}.refBattle{background:#a6e53c;color:#243015;font-size:22px;font-weight:900;padding:10px 32px;border-radius:4px;box-shadow:0 3px 0 #537b1d;pointer-events:none}',
    '.refLeft{position:absolute;left:0;top:82px;bottom:102px;width:82px;background:linear-gradient(90deg,#172b3bdc,#172b3b99);display:flex;flex-direction:column;justify-content:space-around;text-align:center;padding:8px 3px;font-size:11px;font-weight:bold}.refLeft div{padding:9px 0;border-bottom:1px solid #ffffff13}.refLeft div:before{content:"";display:block;width:24px;height:20px;margin:0 auto 5px;border:2px solid #e8eeee;border-radius:4px;opacity:.9}',
    '.refEvents{position:absolute;right:8px;top:112px;width:190px;display:grid;gap:14px}.refEvents div{padding:10px;background:linear-gradient(110deg,#243748dd,#5b4b42dd);border:1px solid #c6b16b;border-radius:4px;font-size:12px;font-weight:bold}.refEvents small{display:block;margin-top:8px;font-size:11px}',
    '.refTools{position:absolute;left:31%;right:25%;bottom:108px;display:flex;justify-content:center;gap:18px;white-space:nowrap;font-size:12px;font-weight:bold}.refTools span{padding:4px 3px}',
    '.refTankStrip{position:absolute;left:82px;right:0;bottom:0;height:100px;background:linear-gradient(0deg,#101923f5,#1b2b35df);border-top:1px solid #c4a44b;display:flex;gap:5px;align-items:stretch;padding:7px 8px;overflow:hidden}.refTankStrip div{flex:1;min-width:105px;border:1px solid #71808a;background:linear-gradient(145deg,#59604e,#17232c);padding:56px 5px 4px;font-size:11px;font-weight:bold;position:relative;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.refTankStrip div:before{content:"";position:absolute;left:12px;right:12px;top:12px;height:34px;background:linear-gradient(145deg,#c1b59a,#6d705f);clip-path:polygon(5% 60%,20% 28%,70% 22%,96% 55%,88% 82%,12% 82%)}',
    '#game{cursor:grab}',
    '@media(max-width:900px){.refWallet{right:8px;top:54px;gap:8px;font-size:11px}.refTopCenter{top:94px}.refEvents{display:none}.refTools{left:60px;right:10px;gap:5px;font-size:10px}.refTankStrip{left:58px}.refLeft{width:58px}.refTankStrip div{min-width:92px}}'
  ].join('\n');
  html = html.replace('</style>', css + '\n</style>');

  const interaction = [
    '<script>(function(){',
    'const canvas=document.getElementById("game");let drag=false,lastX=0;',
    'canvas.addEventListener("pointerdown",e=>{if(document.body.classList.contains("in-battle"))return;drag=true;lastX=e.clientX;canvas.setPointerCapture(e.pointerId);canvas.style.cursor="grabbing";});',
    'canvas.addEventListener("pointermove",e=>{if(!drag||!window.__garageDisplay)return;window.__garageDisplay.player.rotation.y+=(e.clientX-lastX)*.009;lastX=e.clientX;});',
    'const stop=()=>{drag=false;canvas.style.cursor="grab";};canvas.addEventListener("pointerup",stop);canvas.addEventListener("pointercancel",stop);',
    'canvas.addEventListener("wheel",e=>{if(document.body.classList.contains("in-battle")||!window.__garageDisplay)return;e.preventDefault();const d=window.__garageDisplay,target=new THREE.Vector3(0,1,0),offset=d.camera.position.clone().sub(target);offset.multiplyScalar(e.deltaY>0?1.08:.92);const len=offset.length();if(len>7&&len<30){d.camera.position.copy(target.add(offset));d.camera.lookAt(0,1,0);}},{passive:false});',
    '})();</script>'
  ].join('');
  html = html.replace('</body>', interaction + '\n</body>');
}

if (!html.includes('id="tankArenaUpdatePanel"')) {
  const updaterUi = String.raw\`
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
</script>\`;
  html = html.replace('</body>', updaterUi + '\n</body>');
}
fs.writeFileSync(file, html, 'utf8');
console.log('Patched Tank Arena with the reference hangar UI; shop remains disabled.');
