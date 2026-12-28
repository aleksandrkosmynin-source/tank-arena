(() => {
 if(document.getElementById('equipmentReferenceScreen')) return;
 const css = \`
#equipmentReferenceScreen{display:none;position:fixed;inset:0;z-index:10030;color:#fff;font:14px Arial;background:radial-gradient(ellipse at 50% 35%,#55504b9c,#14191fdd 75%);backdrop-filter:blur(8px);text-shadow:0 1px 3px #000}
#equipmentReferenceScreen.open{display:block}
#equipmentReferenceScreen .eq-top{height:46px;display:flex;align-items:center;padding:0 22px;gap:14px;background:#1118208c}
#equipmentReferenceScreen .eq-back{border:0;background:transparent;color:#fff;font-size:27px;cursor:pointer}
#equipmentReferenceScreen .eq-title{font-size:15px;font-weight:bold}
#equipmentReferenceScreen .eq-tabs{position:absolute;top:58px;left:50%;transform:translateX(-50%);display:flex;gap:24px;white-space:nowrap}
#equipmentReferenceScreen .eq-tab{background:transparent;border:0;color:#eee;padding:0 0 8px;font-size:13px;font-weight:bold;text-align:center;min-width:72px}
#equipmentReferenceScreen .eq-tab small{display:block;font-size:19px;color:#b5df39;margin-top:3px}
#equipmentReferenceScreen .eq-tab.active{border-bottom:3px solid #a6e53c}
#equipmentReferenceScreen .eq-wallet{position:absolute;right:18px;top:12px;display:flex;gap:16px;font-weight:bold;font-size:13px}
#equipmentReferenceScreen .eq-instruction{position:absolute;top:35%;left:0;right:0;text-align:center}
#equipmentReferenceScreen .eq-slots{position:absolute;top:41%;left:50%;transform:translateX(-50%);display:flex;gap:54px}
#equipmentReferenceScreen .eq-slot{width:103px;height:104px;border:1px solid #c5c5c5;border-radius:8px;background:#ffffff0b;display:flex;align-items:center;justify-content:center;position:relative}
#equipmentReferenceScreen .eq-icon{font-size:42px}
#equipmentReferenceScreen .eq-slot b{position:absolute;bottom:-12px;color:#ffbd79}
#equipmentReferenceScreen .eq-items{position:absolute;top:63%;left:50%;transform:translateX(-50%);display:flex;gap:5px}
#equipmentReferenceScreen .eq-item{position:relative;width:112px;height:139px;padding:22px 8px 8px;border:1px solid #7d8587;border-radius:7px;background:#777b7b88;text-align:center;cursor:grab}
#equipmentReferenceScreen .discount{position:absolute;left:-1px;top:-1px;background:#168e9b;padding:4px 5px;font-weight:bold}
#equipmentReferenceScreen .info{position:absolute;right:8px;top:6px}
#equipmentReferenceScreen .item-icon{display:block;font-size:40px;height:67px;padding-top:5px}
#equipmentReferenceScreen .price{font-weight:bold;font-size:14px;margin-top:4px}
#equipmentReferenceScreen .owned{position:absolute;right:0;bottom:-10px;background:#f2f2f2;color:#333;border:2px solid #333;border-radius:50%;width:22px;height:22px;line-height:18px}
#equipmentReferenceScreen .eq-auto{position:absolute;top:88%;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:9px;font-weight:bold}
#equipmentReferenceScreen .eq-switch{width:42px;height:21px;border:0;border-radius:2px;background:#85d83c;position:relative;cursor:pointer}
#equipmentReferenceScreen .eq-switch:after{content:'';position:absolute;right:3px;top:3px;width:15px;height:15px;background:#fff;border-radius:2px}
#equipmentReferenceScreen .eq-switch.off{background:#626b6d}
#equipmentReferenceScreen .eq-switch.off:after{right:auto;left:3px}
@media(max-width:850px){#equipmentReferenceScreen .eq-tabs{top:55px;gap:5px;flex-wrap:wrap;width:95%}#equipmentReferenceScreen .eq-tab{min-width:60px;font-size:10px}#equipmentReferenceScreen .eq-wallet{top:12px;font-size:9px;gap:5px}#equipmentReferenceScreen .eq-slots{top:40%;gap:16px}#equipmentReferenceScreen .eq-slot{width:80px;height:88px}#equipmentReferenceScreen .eq-items{top:61%;gap:3px;width:98%;justify-content:center}#equipmentReferenceScreen .eq-item{width:16%;min-width:48px;height:125px;padding:24px 2px 4px}#equipmentReferenceScreen .item-icon{font-size:29px}#equipmentReferenceScreen .price{font-size:10px}}
\`;
 const style=document.createElement('style');style.textContent=css;document.head.appendChild(style);
 const root=document.createElement('div');root.id='equipmentReferenceScreen';
 root.innerHTML=\`
 <header class="eq-top"><button class="eq-back" id="closeEquipment">←</button><div class="eq-title">Hetzer / <span style="color:#aeb8bb;font-weight:normal">Снаряжение</span></div></header>
 <div class="eq-wallet"><span>22ч 59м 🟡</span><span>60 🟡</span><span>2 149 380 ◈</span><span>36 147 ✚</span></div>
 <nav class="eq-tabs"><div class="eq-tab">Экипаж<small>◉</small></div><div class="eq-tab">Улучшения<small>✦ 0</small></div><div class="eq-tab">Камуфляж<small>＋</small></div><div class="eq-tab active">Снаряжение<small>🧯 ◉ 🛠</small></div><div class="eq-tab">Амуниция<small>＋</small></div><div class="eq-tab">Боекомплект<small>⚒ ＋</small></div><div class="eq-tab">Оборудование<small>◉ ◇ ◉</small></div></nav>
 <div class="eq-instruction">Чтобы установить снаряжение, перетаскивай его в слоты</div>
 <div class="eq-slots"><div class="eq-slot"><span class="eq-icon">🧯</span><b>4</b></div><div class="eq-slot"><span class="eq-icon">⏱️</span><b>5</b></div><div class="eq-slot"><span class="eq-icon">🛠️</span><b>6</b></div></div>
 <div class="eq-items">
 <div class="eq-item" draggable="true"><span class="discount">-10%</span><span class="info">ℹ</span><span class="item-icon">🛠️</span><div class="price">450 ◈</div><span class="owned">✓</span></div>
 <div class="eq-item" draggable="true"><span class="discount">-10%</span><span class="info">ℹ</span><span class="item-icon">🧰</span><div class="price">225 ◈</div><span class="owned">✓</span></div>
 <div class="eq-item" draggable="true"><span class="discount">-10%</span><span class="info">ℹ</span><span class="item-icon">⏱️</span><div class="price">225 ◈</div><span class="owned">✓</span></div>
 <div class="eq-item" draggable="true"><span class="discount">-10%</span><span class="info">ℹ</span><span class="item-icon">⚙️</span><div class="price">135 ◈</div></div>
 <div class="eq-item" draggable="true"><span class="discount">-10%</span><span class="item-icon">🧳</span><div class="price">135 ◈</div></div>
 <div class="eq-item" draggable="true"><span class="discount">-10%</span><span class="item-icon">🧯</span><div class="price">135 ◈</div></div></div>
 <div class="eq-auto"><button class="eq-switch" id="equipmentAutoFill" aria-pressed="true"></button><span>Автопополнение</span></div>\`;
 document.body.appendChild(root);
 const opener=[...document.querySelectorAll('#garageTools button')].find(b=>b.textContent.includes('Снаряжение'));
 opener?.addEventListener('click',()=>root.classList.add('open'));
 root.querySelector('#closeEquipment').addEventListener('click',()=>root.classList.remove('open'));
 let dragged=null;
 root.querySelectorAll('.eq-item').forEach(item=>item.addEventListener('dragstart',()=>dragged=item));
 root.querySelectorAll('.eq-slot').forEach(slot=>{slot.addEventListener('dragover',e=>e.preventDefault());slot.addEventListener('drop',e=>{e.preventDefault();if(!dragged)return;slot.querySelector('.eq-icon').textContent=dragged.querySelector('.item-icon').textContent;dragged=null;});});
 const toggle=root.querySelector('#equipmentAutoFill');toggle.addEventListener('click',()=>{const off=toggle.classList.toggle('off');toggle.setAttribute('aria-pressed',String(!off));});
})();