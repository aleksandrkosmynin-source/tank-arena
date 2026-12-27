const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, 'index.html');
let html = fs.readFileSync(file, 'utf8');
// Магазин отключён по просьбе пользователя; ангар и игровой интерфейс остаются без изменений.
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
