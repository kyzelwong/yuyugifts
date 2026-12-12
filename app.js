'use strict';
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const imageData = $('#image-data');
const embeddedImages = imageData ? JSON.parse(imageData.textContent) : null;
const imageSource = name => embeddedImages?.[name] ?? `assets/${name}.webp`;
$$('[data-image]').forEach(image => {
  image.setAttribute('src', imageSource(image.dataset.image));
});
const paths = {
  star:'m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z',
  home:'m3 11 9-8 9 8M5 10v11h14V10M9 21v-7h6v7',
  gift:'M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8C5 8 4 6 6 4c2-2 6 4 6 4Zm0 0s4-6 6-4c2 2 1 4-6 4Z',
  heart:'M20 5c-3-3-6-1-8 1-2-2-5-4-8-1-5 5 3 11 8 15 5-4 13-10 8-15Z',
  letter:'M3 5h18v14H3ZM3 5l9 8 9-8M3 19l6-7M21 19l-6-7',
  sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M18 18l1.5 1.5M5 19l1.5-1.5M18 6l1.5-1.5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z',
  shield:'M12 3 3 6v6c0 5 9 9 9 9s9-4 9-9V6ZM8 12l3 3 5-6',
  drop:'M12 2C9 7 4 11 4 15a8 8 0 0 0 16 0c0-4-5-8-8-13ZM8 15c0 3 2 4 4 4',
  moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12ZM17 2v4M15 4h4',
  train:'M6 17l-2 5m14-5 2 5M5 3h14v15H5ZM5 10h14M12 3v7M8 14h.01M16 14h.01M4 21h16',
  money:'M2 6h20v12H2ZM6 6a4 4 0 0 1-4 4m20 0a4 4 0 0 1-4-4M2 14a4 4 0 0 1 4 4m12 0a4 4 0 0 1 4-4M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  door:'M5 22V3l13-1v20M2 22h20M15 12h.01M18 3h3v19',
  box:'m3 7 9-4 9 4v11l-9 4-9-4ZM3 7l9 4 9-4M12 11v11M7 5l10 4v5',
  cart:'M2 3h3l3 13h11l3-10H6M10 20h.01M18 20h.01',
  lift:'M3 2h18v20H3ZM7 12v7m5-7v7m5-7v7M7 7l2-2 2 2m2-2 2 2 2-2',
};
const icon = (name, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]||paths.star}"/></svg>`;
$$('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
const systemMotion = matchMedia('(prefers-reduced-motion: reduce)');
let motionChoice = null;
try {
  motionChoice = localStorage.getItem('yuyu-motion')
} catch {
}
let reduced = motionChoice===null?systemMotion.matches:motionChoice==='off';
function applyMotion() {
  document.documentElement.classList.toggle('reduce-motion', reduced);
  $('#motion-toggle').textContent = '动画：'+(reduced?'关':'开');
  $('#motion-toggle').setAttribute('aria-pressed', String(reduced));
  $('#motion-toggle').setAttribute('aria-label', reduced?'开启动画':'关闭动画')
}
applyMotion();
$('#motion-toggle').addEventListener('click', () => {
  reduced = !reduced;
  motionChoice = reduced?'off':'on';
  try {
    localStorage.setItem('yuyu-motion', motionChoice)
  } catch {
  }
  applyMotion();
  finishTyping()
});
systemMotion.addEventListener('change', e => {
  if (motionChoice===null) {
    reduced = e.matches;
    applyMotion();
    finishTyping()
  }
});
function celebrate(target, count = 18) {
  if (reduced)return;
  const rect = target.getBoundingClientRect();
  const layer = $('#celebration');
  for (let i = 0;i<count;i++) {
    const p = document.createElement('span');
    p.className = 'particle';
    p.textContent = i%4===0?'♡':'✦';
    p.style.left = (rect.left+rect.width/2)+'px';
    p.style.top = (rect.top+rect.height/2)+'px';
    p.style.setProperty('--dx', (Math.random()-.5)*300+'px');
    p.style.setProperty('--dy', -30-Math.random()*190+'px');
    p.style.fontSize = 12+Math.random()*15+'px';
    layer.append(p);
    setTimeout(() => p.remove(), 1400)
  }
}
$('#gift-box').addEventListener('click', () => {
  const opened = $('#gift-box').getAttribute('aria-expanded')!=='true';
  $('#gift-box').setAttribute('aria-expanded', String(opened));
  $('#gift-box').setAttribute('aria-label', opened?'合上圣诞礼盒':'打开圣诞礼盒');
  $('.unbox-stage').classList.toggle('open', opened);
  $('#unbox-message').textContent = opened?'四份小心意，都是为了让你舒服一点。':'一点滋润，一点保护，还有一点可爱。';
  if (opened)celebrate($('#gift-box'), 30)
});
const products = {
  rosken: {
    title:'小手的温柔补给',
    brand:'Rosken · AD Probiotic Cream · 75mL',
    image:'rosken',
    color:'#eee2dc',
    text:'给容易干燥的小手指，准备的一点滋润。清洁双手后，将适量护理霜轻轻涂抹在干燥的完整皮肤上，让它自然吸收；根据需要使用。',
    note:'皮肤完整且能够耐受时使用。若涂抹后发痒、刺痛或红肿加重，停用并咨询医生或药剂师。不自行用橡胶指套做封闭护理。',
    link:'#care',
    linkText:'看看日常护理'
  },
  aesop: {
    title:'忙碌中的小小停顿',
    brand:'Aēsop · Eleos Aromatique Hand Balm · 75mL',
    image:'aesop',
    color:'#e9e4ef',
    text:'希望你忙着生活的时候，也能留一点时间给自己。洗手擦干后，按包装说明将适量护手霜轻轻涂抹于双手，照顾日常的干燥。',
    note:'这是一款带香氛的日常护手霜。敏感、发痒或皮肤发炎时，香氛可能刺激皮肤；优先使用自己能够耐受的无香保湿产品。出现不适就停用。',
    link:'#care',
    linkText:'看看日常护理'
  },
  daiso: {
    title:'小手指的保护衣',
    brand:'DAISO Finger Cot · 天然橡胶 · M码 · 内径约18毫米 · 22个装',
    image:'daiso',
    color:'#e2e9db',
    text:'给小手指穿上一件保护衣。外出或日常活动时，如果手指有需要额外保护的位置，可以在合适情况下短时间使用。有小伤口时，先适当清洁并用合适的干净敷料覆盖。',
    note:'仅限没有乳胶过敏、尺寸合适且不会压迫伤口的情况。不是无菌敷料，不用于感染治疗，不搭配护理霜自行封闭，不戴着睡觉，也不能保证避免感染。',
    link:'#steps',
    linkText:'一起看五个使用步骤'
  },
  pin: {
    title:'你的小鸭医生',
    brand:'SANDY · TRUST ME, I’M A DUCKTOR',
    image:'pin',
    color:'#e1ebed',
    text:'第四份礼物，是一位认真又可爱的小鸭医生。蓝色小制服，随身听诊器，还有一句让人忍不住多看一眼的“TRUST ME, I’M A DUCKTOR”。希望它能陪你度过普通又可爱的每一天。',
    note:'胸针扣针较尖，佩戴和取下时请小心，收好针扣。它负责带来快乐，真正的身体不适仍然要咨询医生。',
    link:'#doctor',
    linkText:'和小鸭医生说句话'
  },
};
const dialog = $('#product-dialog');
let lastProductButton = null;
$$('[data-product]').forEach(button => button.addEventListener('click', () => {
  lastProductButton = button;
  const p = products[button.dataset.product];
  $('#product-dialog-content').innerHTML = `<div class="dialog-layout"><div class="dialog-image" style="background:${p.color}"><img src="${imageSource(p.image)}" alt="${p.brand}"></div><div class="dialog-body"><p class="eyebrow">A LITTLE GIFT FOR YOU</p><h2 id="dialog-title">${p.title}</h2><p class="dialog-brand">${p.brand}</p><p>${p.text}</p><p class="dialog-note">${p.note}</p><a class="text-link dialog-link" href="${p.link}">${p.linkText}</a></div></div>`;
  dialog.setAttribute('aria-labelledby','dialog-title');
  dialog.showModal();
  document.body.style.overflow = 'hidden';
  $('.dialog-link', dialog).addEventListener('click', () => dialog.close())
}));
$('#close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => {
  if (e.target===dialog) {
    const r = dialog.getBoundingClientRect();
    if (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
  }
});
dialog.addEventListener('close', () => {
  document.body.style.overflow = '';
  lastProductButton?.focus( {
    preventScroll:true
  })
});
const scenes = {
  mrt: {
    title:'搭地铁，出发啦。',
    label:'ON THE MRT',
    role:'diver',
    bubble:'出门搭地铁啦！有需要保护的小手指，记得先穿好保护衣哦！',
    text:'乘搭地铁、轻轨或公共交通时，可能需要接触扶手、吊环或其他公共设施。如果手指有小伤口，应提前使用合适的敷料保护。',
    tip:'如尺寸合适、没有乳胶过敏，可根据需要用指套进行短时间额外保护。活动结束后取下，清洁双手。',
    action:'完成地铁出行保护准备',
    visual:'<div class="rail"></div><div class="train"><div class="train-windows"><i></i><i></i><i></i><i></i></div><span class="train-route">MRT · CHRISTMAS LINE</span></div><div class="train-strap"></div>'
  },
  money: {
    title:'认真数钱，也照顾自己。',
    label:'LITTLE EVERYDAY MOMENTS',
    role:'glasses',
    bubble:'认真数钱的小朋友，也别忘记照顾自己的小手指呀！',
    text:'数钱、整理纸币或接触硬币时，记得保持手部清洁。如果手指有破皮，应先使用合适的敷料覆盖伤口。',
    tip:'符合使用条件时，可用指套减少该部位与物品的直接接触。整理完毕记得洗手。',
    action:'完成数钱前的保护准备',
    visual:'<div class="money-desk"></div><div class="banknote"></div><div class="banknote note2"></div><div class="coin"></div><div class="coin coin2"></div>'
  },
  public: {
    title:'公共物品，按需保护。',
    label:'OUT IN THE WORLD',
    role:'doctor',
    bubble:'门把手、电梯、购物车……点一下，看看小鸭的提醒。',
    text:'公共门把手、电梯按钮、购物车、公共桌面和公共设备，都是日常会遇见的物品。手指有需要额外保护的位置时，可在合适情况下短时间佩戴指套。',
    tip:'正常完整皮肤不需要每次接触公共物品都戴指套。接触后注意手部清洁即可。',
    action:'完成公共物品保护准备',
    visual:'<div class="public-controls"><button data-object="door">'+icon('door')+'门把手</button><button data-object="lift">'+icon('lift')+'电梯按钮</button><button data-object="cart">'+icon('cart')+'购物车</button></div>'
  },
  work: {
    title:'忙着做事，也别忘了小手。',
    label:'TAKE CARE WHILE YOU WORK',
    role:'diver',
    bubble:'把小物品整理好，也把自己照顾好！',
    text:'整理物品、接触容易弄脏手指的物件，或者需要减少局部摩擦时，可以根据实际需要短时间使用指套。',
    tip:'指套不能替代专业防护手套。涉及机器、化学品或专业工作时，请遵守相应的防护要求。',
    action:'完成整理物品前的保护准备',
    visual:'<div class="work-shelf"><div class="work-parcel"></div><div class="work-parcel"></div><div class="work-parcel"></div></div>'
  },
};
const objectTips = {
  door:'开门以后，记得在合适的时候清洁双手；完整皮肤不需要每次都戴指套。',
  lift:'轻轻按下按钮就好。有小伤口时先用敷料保护，不把指套当作无菌敷料。',
  cart:'推好购物车，也照顾好自己。结束购物后洗手，局部额外保护按实际需要使用。'
};
function setScene(key) {
  const p = scenes[key];
  $$('[data-scene]').forEach(b => {
    const active = b.dataset.scene===key;
    b.classList.toggle('active', active);
    b.setAttribute('aria-pressed', String(active));
    if (active) {
      b.classList.remove('spring');
      void b.offsetWidth;
      b.classList.add('spring')
    }
  });
  const panel = $('#scene-panel');
  panel.setAttribute('aria-label', p.title);
  panel.innerHTML = `<div class="scene-visual ${key==='mrt'?'mrt-scene':key+'-scene'}">${p.visual}<img class="scene-duck" src="${imageSource(p.role)}" alt="${p.role==='diver'?'潜水鸭':p.role==='glasses'?'绿眼镜玩偶':'小鸭医生'}陪你${key==='mrt'?'搭地铁':key==='money'?'数钱':key==='public'?'使用公共物品':'整理物品'}"><div class="scene-bubble" aria-live="polite">${p.bubble}</div><div class="scene-shield">${icon('shield')}</div><button class="scene-action" aria-label="${p.action}" aria-pressed="false">${icon('shield')}</button></div><div class="scene-story"><p class="eyebrow">${p.label}</p><h3>${p.title}</h3><p>${p.text}</p><p class="scene-tip">${p.tip}</p></div>`;
  $('.scene-action', panel).addEventListener('click', e => {
    const button = e.currentTarget;
    button.classList.add('done');
    button.setAttribute('aria-pressed','true');
    $('.scene-bubble', panel).textContent = '小手指的保护任务完成啦！忙完记得洗手，再给小手一点滋润。';
    celebrate(button)
  });
  $$('[data-object]', panel).forEach(b => b.addEventListener('click', () => {
    $$('[data-object]', panel).forEach(x => x.classList.remove('selected'));
    b.classList.add('selected');
    $('.scene-bubble', panel).textContent = objectTips[b.dataset.object];
    celebrate(b, 9)
  }))
}
$$('[data-scene]').forEach(button => button.addEventListener('click', () => setScene(button.dataset.scene)));
setScene('mrt');
const hand = '<path d="M48 79V40c0-10 13-10 13 0v21l6-14c4-9 14-4 11 3l-8 31c-2 12-25 17-31 3l-9-18c-4-8 6-13 10-6l8 12" fill="#edc6a5" stroke="#b78d71" stroke-width="2" stroke-linejoin="round"/>';
const art = {
  wash:'<path d="M27 18h33v9H40v7H29V18m20 0v-7" fill="none" stroke="#72958c" stroke-width="4" stroke-linecap="round"/><g class="bubble-drop" fill="#91bbc1"><path d="M33 36c-8 10-8 13-3 15 7 2 8-3 3-15Z"/><circle cx="26" cy="62" r="4"/><circle cx="20" cy="72" r="3"/><circle cx="39" cy="54" r="3"/></g>'+hand,
  dress:hand+'<rect x="48" y="47" width="14" height="25" rx="3" fill="#f9f5dd" stroke="#c4bc8d" transform="rotate(-9 55 59)"/><path d="M52 58h7m-3-3v6" stroke="#bdad77" stroke-width="1.3"/><g class="art-star" fill="#baaa6a"><path d="m22 29 2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/></g>',
  cot:hand+'<path d="M47 63V39c0-12 16-12 16 0v24Z" fill="#fff7ddcc" stroke="#b5af82" stroke-width="1.7"/><path d="M46 64h18v4H46Z" fill="#e7ddb5" stroke="#b5af82"/><path d="m79 26 2 5 5 1-5 2-2 5-2-5-5-2 5-1Z" fill="#b5aa6a" class="art-star"/>',
  go:'<rect x="19" y="28" width="60" height="52" rx="8" fill="#f6efda" stroke="#a5b29b" stroke-width="2"/><rect x="26" y="37" width="17" height="18" rx="3" fill="#c1d4cf"/><rect x="52" y="37" width="17" height="18" rx="3" fill="#c1d4cf"/><path d="M20 65h58M29 79l-5 11m45-11 5 11" stroke="#9c9f7c" stroke-width="3"/><g class="art-star"><path d="m78 9 16 5v12c0 10-16 16-16 16S62 36 62 26V14Z" fill="#d5dfba" stroke="#869570"/><path d="m70 25 5 5 10-11" fill="none" stroke="#758b61" stroke-width="2"/></g>',
  air:hand+'<g fill="none" stroke="#8ba99d" stroke-width="2" stroke-linecap="round"><path d="M16 28h20c10 0 10-11 3-11M13 38h18M72 22h10c9 0 9 10 2 10"/></g><path d="m85 56 2 5 6 2-6 2-2 6-2-6-6-2 6-2Z" fill="#b7ab6d" class="art-star"/>',
};
$$('[data-step-art]').forEach(el => el.innerHTML = `<svg viewBox="0 0 110 110" role="img" aria-label="${{wash:'洗手和水滴',dress:'为手指覆盖干净敷料',cot:'将指套轻轻套上手指',go:'短时间外出保护',air:'取下指套，让手指透气'}[el.dataset.stepArt]}">${art[el.dataset.stepArt]}</svg>`);
const sayings = ['嘎嘎！渝渝，今天记得保护好小手哦！',
'要搭 MRT 啦！有需要保护的小手指，记得提前做好准备。',
'数钱的时候也别忘记照顾自己！',
'小手指的保护任务完成啦！',
'忙完记得洗手，再给小手一点滋润。',
'小手指痒痒的时候，不要偷偷抓哦！',
'今天也辛苦啦，记得好好休息！',
'小鸭医生送你一颗闪闪的圣诞星星。'];
let lastSaying = 0;
let typingTimer = null;
let typingText = sayings[0];
function finishTyping() {
  if (typingTimer!==null) {
    clearInterval(typingTimer);
    typingTimer = null;
    $('#doctor-bubble').textContent = typingText;
    $('#doctor-bubble').setAttribute('aria-busy','false')
  }
}
function talk() {
  finishTyping();
  const offset = 1+Math.floor(Math.random()*(sayings.length-1));
  lastSaying = (lastSaying+offset)%sayings.length;
  typingText = sayings[lastSaying];
  const bubble = $('#doctor-bubble');
  if (reduced) {
    bubble.textContent = typingText
  } else {
    bubble.textContent = '';
    bubble.setAttribute('aria-busy','true');
    let n = 0;
    typingTimer = setInterval(() => {
      bubble.textContent = typingText.slice(0, ++n);
      if (n>=typingText.length)finishTyping()
    }
    , 38)
  }
  const button = $('#doctor-button');
  button.classList.remove('doctor-jump');
  void button.offsetWidth;
  button.classList.add('doctor-jump');
  celebrate(button, 24)
}
$('#doctor-button').addEventListener('click', talk);
$('#doctor-talk').addEventListener('click', talk);
$('#envelope').addEventListener('click', () => {
  const open = $('#envelope').getAttribute('aria-expanded')!=='true';
  $('#envelope').setAttribute('aria-expanded', String(open));
  $('#envelope').classList.toggle('open', open);
  $('#christmas-letter').hidden = !open;
  $('.envelope-label').textContent = open?'收好这封信 · 再点一下合上':'轻轻打开 · 来自 Kyzel';
  if (open)celebrate($('#envelope'), 28)
});
const navObserver = new IntersectionObserver(entries => {
  const visible = entries.filter(e => e.isIntersecting).sort((a, b) => b.intersectionRatio-a.intersectionRatio)[0];
  if (!visible)return;
  const id = visible.target.id;
  const group = ['home','unbox'].includes(id)?'home':id==='gifts'?'gifts':['care','places','steps','doctor'].includes(id)?'care':'letter';
  $$('.bottom-nav a').forEach(a => {
    const active = a.hash==='#'+group;
    a.classList.toggle('active', active);
    if (active)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current')
  })
}
, {
  rootMargin:'-10% 0px -35% 0px', threshold:[0, .1, .3, .6]
});
$$('main>section').forEach(s => navObserver.observe(s));
