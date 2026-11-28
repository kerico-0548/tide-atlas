'use strict';
(() => {
  const G=AtlasGame, A=AtlasArt, M=SeaChart;
  const $=id=>document.getElementById(id);
  const paths={
    map:'m2 5 6-2 8 3 6-2v15l-6 2-8-3-6 2zM8 3v15m8-12v15',
    tech:'M12 3v6m0 0H5v6m7-6h7v6M9 3h6v4H9zM2 16h6v5H2zm14 0h6v5h-6z',
    guide:'M3 4q5-2 9 2 4-4 9-2v15q-5-2-9 2-4-4-9-2zM12 6v15',
    settings:'M9 4l1-2h4l1 2 2 1 2-.2 2 3-1 2v3l1 2-2 3-2-.2-2 1-1 2h-4l-1-2-2-1-2 .2-2-3 1-2v-3L3 8l2-3 2 .2zM15 11.5a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
    plus:'M12 5v14M5 12h14',minus:'M5 12h14',center:'M12 2v4m0 12v4M2 12h4m12 0h4M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
    world:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M3 12h18M12 3q8 9 0 18-8-9 0-18',
    coin:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 7l4 5-4 5-4-5z',
    income:'M3 18l6-7 4 3 7-9m-6 0h6v6', town:'M3 20h18M5 20V9l4-4 4 4v11m0-8 3-4 4 4v8M8 20v-5h2v5',
    flag:'M5 21V3m0 1q4-3 8 0t7 0v9q-4 3-8 0t-7 0',
    heart:'M12 21 4 13C-2 5 7 1 12 7c5-6 14-2 8 6z',
    sword:'m4 21 5-5m-5-3 7 7m-3-6L18 3l3-1-1 5-10 10', boot:'m5 4 8 2-1 7 5 1q5 1 4 5H3v-5l2-2z',
    target:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
    arrow:'M4 12h15m-6-6 6 6-6 6',next:'M4 12h13m-5-5 5 5-5 5m8-12v14',
    hint:'M8 15c-4-4-3-11 4-11 6 0 8 7 4 11l-2 3h-4zm2 6h4',
    layer:'m2 9 10-6 10 6-10 6zm0 5 10 6 10-6', journal:'M6 3h13v18H6zM3 7h5m-5 5h5m-5 5h5m2-9h6m-6 4h6',
    clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',x:'m5 5 14 14m0-14L5 19',
    trails:'m2 19 8-14 4 7 2-4 6 11zM8 9l2 2 2-2',sailing:'M3 16h18l-4 5H7zm9-14v13H4zm2 3 6 9h-6z',
    farms:'M5 21 17 6M12 13q-6-1-6-6 6 1 6 6zm-3 4q-6-1-6-6 6 1 6 6zm6-8q-2-5 2-8 2 5-2 8zm-3 5q5-6 9-4-3 6-9 4z',
    bows:'M4 20 20 4m-6 0h6v6M3 3q19 0 18 18z', charts:'m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3z',masonry:'M2 6h20v13H2zM2 12h20M8 6v6m8-6v6m-4 0v7',
    check:'m4 12 5 5L20 6',dice:'M4 4h16v16H4zM8 8h.2m3.8 4h.2m3.8 4h.2',
    chevron:'m9 5 7 7-7 7', trophy:'M7 3h10v7a5 5 0 0 1-10 0zm0 2H3v3q0 5 5 5m9-8h4v3q0 5-5 5m-4 3v4m-5 1h10',
    sun:'M12 2v3m0 14v3M2 12h3m14 0h3M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
    user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21q0-8 8-8t8 8', pin:'M18 9c0 5-6 12-6 12S6 14 6 9a6 6 0 1 1 12 0z'
  };
  const icon=k=>`<svg aria-hidden="true" class="icon" viewBox="0 0 24 24"><path d="${paths[k]||paths.map}"/></svg>`;
  const load=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback;}catch{return fallback;}};
  const prefs=Object.assign({lang:'ru',tips:true,confirm:true},load('tide-atlas.prefs',{}));
  let g=load('tide-atlas.match',null);
  if(!g||g.version!==1||g.board?.length!==G.COLS*G.ROWS||g.players?.length!==2||!Array.isArray(g.units)) g=G.create();
  const t=k=>AtlasWords[k]?.[prefs.lang==='en'?1:0]??k;
  const list=(ru,en)=>prefs.lang==='en'?en:ru;
  const worlds=listNames([['Янтарный архипелаг','Amber Archipelago'],['Берег тихих ветров','Stillwind Coast'],['Острова рассвета','Dawn Isles'],['Серебряный пролив','Silver Strait'],['Залив туманов','Mistwater Bay'],['Край семи ветров','Sevenwind Reach']]);
  function listNames(pairs){return i=>pairs[i%pairs.length][prefs.lang==='en'?1:0];}
  const worldName=seed=>worlds(seed===7319?0:seed%6);
  const townName=i=>listNames([['Вереск','Heatherhold'],['Острог','Highwatch'],['Липовый Брод','Linden Ford'],['Сольвей','Solway'],['Лагуна','Lagoon'],['Маяк','Beacon']])(i);
  const root=$('board'), dlg=$('dialog'), map=$('map');
  const btn=(a,label,ic='',cls='ghost',extra='')=>`<button class="button ${cls}" data-a="${a}" ${extra}>${ic?icon(ic):''}${label}</button>`;
  const icoBtn=(a,label,ic)=>`<button class="icon-button" data-a="${a}" title="${label}" aria-label="${label}">${icon(ic)}</button>`;
  const textBtn=(a,label,ic='chevron')=>`<button class="text-button" data-a="${a}">${label} ${icon(ic)}</button>`;
  const chip=txt=>`<span class="chip">${txt}</span>`;
  const getScout=()=>g.units.find(u=>u.side===0&&!u.used)||g.units.find(u=>u.side===0);
  let focus=getScout()?.pos??G.cities(g,0)[0]?.id??0, unitId=G.at(g,focus)?.uid, modal='', pending=null, setup={}, townMode=false, toastTimer, motion=null;
  const cam={cx:M.W/2,cy:M.H/2,zoom:1}, mobile=()=>window.matchMedia('(max-width:730px)').matches;
  const player=()=>g.players[0], selected=()=>g.units.find(u=>u.uid===unitId&&u.side===0);
  function store() {
    try{localStorage.setItem('tide-atlas.match',JSON.stringify(g));localStorage.setItem('tide-atlas.prefs',JSON.stringify(prefs));}
    catch{notice(t('cannotSave'));}
  }
  function notice(txt){clearTimeout(toastTimer);$('toast').textContent=txt;$('toast').classList.add('on');toastTimer=setTimeout(()=>$('toast').classList.remove('on'),2200);}
  function focusUnit(u){if(u){unitId=u.uid;focus=u.pos;townMode=false;}}
  function freeUnit(){return g.units.filter(u=>u.side===0&&!u.used);}
  function stat(ic,val,word){return `<div class="stat"><strong>${icon(ic)}${val}</strong><small>${t(word)}</small></div>`;}
  function ustat(ic,val,word){return `<div class="unit-stat" aria-label="${t(word)} ${val}" title="${t(word)}">${icon(ic)}${val}</div>`;}
  function chartData(){const u=selected();return {lang:prefs.lang,focus,moves:G.movements(g,u,true),fights:G.attacks(g,u),townName,motion:matchMedia('(prefers-reduced-motion: reduce)').matches?null:motion};}
  function drawMap(){map.innerHTML=M.chart(g,chartData());map.setAttribute('aria-label',t('filterMap'));$('coords').textContent=`${String(G.x(focus)+1).padStart(2,'0')}° E   ${String(G.ROWS-G.y(focus)).padStart(2,'0')}° N`;view();}
  function view(){
    const box=$('viewport').getBoundingClientRect();if(!box.width||!box.height)return;
    const ratio=box.width/box.height, bw=Math.max(M.W,(mobile()?M.H:M.H-36)*ratio),bh=bw/ratio,w=bw/cam.zoom,h=bh/cam.zoom;
    const bound=(v,min,max)=>max<min?(min+max)/2:Math.max(min,Math.min(max,v));
    cam.cx=bound(cam.cx,w/2,M.W-w/2);cam.cy=bound(cam.cy,h/2,M.H-h/2);
    map.setAttribute('viewBox',[cam.cx-w/2,cam.cy-h/2,w,h].join(' '));
    map.style.background='#2b6262';
  }
  function centerCell(){const [x,y]=M.center(focus);cam.cx=x;cam.cy=y;view();}
  function resetView(){cam.zoom=mobile()?1.7:1;cam.cx=M.W/2;cam.cy=M.H/2;if(mobile())centerCell();else view();}
  function renderDetail(){
    const c=g.board[focus],known=player().seen.includes(focus), v=known?G.at(g,focus):null;
    const town=c.town;
    if(v&&!townMode){
      const ours=v.side===0,spec=G.UNITS[v.type];
      $('detail').innerHTML=`<div class="detail-top"><span class="eyebrow">${t(ours?'selected':'enemyUnit')}</span>${icon('flag')}</div>
      <div class="unit-head"><div class="portrait">${A.portrait(v.type,g.players[v.side].tribe)}</div><div><h2>${t(v.type)}</h2><div class="status ${ours?'':'enemy'}"><i class="ready-dot ${v.used?'spent':''}"></i>${t(ours?(v.used?'used':'active'):'rival')}</div></div></div>
      <p class="desc">${t(v.type+'Bio')}</p><div class="unit-stats">${ustat('heart',v.hp+'/'+spec.hp,'hp')}${ustat('sword',spec.power,'power')}${ustat(v.type==='archer'?'target':'boot',v.type==='archer'?spec.range:spec.steps,v.type==='archer'?'range':'steps')}</div>
      ${town&&town.owner===0?textBtn('town',t('moreTown')):ours?textBtn('next',t('nextUnit'),'next'):''}`;
    }else{
      const name=!known?t('frontier'):town?townName(town.name):c.relic?t('relic'):t(c.ground);
      const mark=!known?'world':town?'town':c.relic?'charts':'map';
      let desc=!known?t('fogBio'):town?(town.owner===0?(v?t('occupied'):t('nextReady')):t('fightText').split('. ')[0]):t(c.relic?'cacheBio':c.ground+'Bio');
      if(known&&town&&town.owner!==0)desc=list('Войдите отрядом в свободный город, чтобы занять его.','Move into an empty town to capture it.');
      $('detail').innerHTML=`<div class="detail-top"><span class="eyebrow">${t(known&&town?(town.owner===0?'ourTown':town.owner===1?'enemyTown':'neutral'):'inspect')}</span>${icon(mark)}</div><h2 class="panel-title">${name}</h2><p class="dialog-copy">${desc}</p>${known&&town?.owner===0?(v?textBtn('unit',t('seeUnit')):textBtn('recruits',t('recruit'),'plus')):textBtn('next',t('nextUnit'),'next')}`;
    }
  }
  function logText(e){
    const verb={start:'logStart',capture:'logCapture',cache:'logCache',defeat:'logDefeat',strike:'logStrike',research:'logResearch',recruit:'logRecruit'};
    let v=e.args[0];if(e.key==='capture')v=townName(v);else if(['defeat','research','recruit'].includes(e.key))v=t(v);
    return t(verb[e.key])+(v!==undefined?' · '+v:'');
  }
  const rowLog=e=>`<div class="log-entry"><time>${t('turn')} ${String(e.turn).padStart(2,'0')}</time><span>${t(e.side?'rival':'yours')} · ${logText(e)}</span>${Number.isInteger(e.pos)&&player().seen.includes(e.pos)?`<button class="log-pin" data-a="locate" data-k="${e.pos}" aria-label="${t('center')}">${icon('pin')}</button>`:''}</div>`;
  function render(){
    document.documentElement.lang=prefs.lang;document.title=list('Атлас приливов · Tide Atlas','Tide Atlas · Island Strategy');
    $('nav').innerHTML=['map','tech','guide'].map((n,i)=>`<button data-a="${n}" class="nav-btn ${i===0?'current':''}" title="${t(n)}" aria-label="${t(n)}">${icon(n)}<span>${t(n)}</span></button>`).join('');
    $('settingsButton').innerHTML=`<button class="settings-btn" data-a="settings" title="${t('settings')}" aria-label="${t('settings')}">${icon('settings')}<span>${t('settings')}</span></button>`;
    $('campaign').textContent=t('expedition');$('worldName').textContent=worldName(g.seed);
    $('newWorld').innerHTML=icon('world')+t('newWorld');$('newWorld').dataset.a='new';
    $('mapTitle').innerHTML=icon('map')+t('seaTitle');$('mapStatus').textContent=t(g.result?'over':'live');
    $('mapTools').innerHTML=icoBtn('minus',t('zoomOut'),'minus')+icoBtn('plus',t('zoomIn'),'plus')+icoBtn('center',t('center'),'center');
    const u=selected();const tip=g.turn===1&&u?.type==='scout'&&!u.used?'tipStart':G.attacks(g,u).length?'tipFight':u?(u.used?'tipUsed':'tipReady'):g.board[focus].town?.owner===0?'tipTown':'tipLook';
    $('boardFooter').innerHTML=`<div class="tip">${icon(prefs.tips?'hint':'layer')}<span>${prefs.tips?t(tip):t('mapKey')}</span></div>${icoBtn('legend',t('mapKey'),'layer')}`;
    const tr=player().tribe, f=$('faction');f.className='faction '+tr;
    f.innerHTML=`<div class="crest">${A.crest(tr)}</div><div><div class="eyebrow">${t('tribe')}</div><h2>${t(tr)}</h2></div>`;
    $('economy').innerHTML=stat('coin',player().gold,'gold')+stat('income','+'+G.income(g,0),'income')+stat('town',G.cities(g,0).length,'towns');
    renderDetail();
    $('turnBlock').innerHTML=`<div><span>${icon('sun')}<strong>${t('turn')} ${g.turn}</strong> / ${G.LIMIT}</span><span>${t('influence')} ${G.score(g,0)}</span></div><button class="button primary" data-a="${g.result?'results':'end'}">${t(g.result?'results':'endTurn')}${icon('arrow')}</button>`;
    $('journalHead').innerHTML=`<h2>${icon('journal')}${t('log')}</h2>${textBtn('log',t('history'))}`;
    $('entries').innerHTML=g.log.slice(0,2).map(rowLog).join('');
    $('objective').innerHTML=`<h2>${icon('flag')}${t('goal')}</h2><p>${t('goalText')}</p>`;
    drawMap();
  }
  const head=key=>`<div class="dialog-head"><h2 id="dialogTitle">${t(key)}</h2>${icoBtn('close',t('close'),'x')}</div>`;
  function openModal(name){modal=name;drawModal();if(!dlg.open)dlg.showModal();dlg.scrollTop=0;}
  function closeModal(){if(dlg.open)dlg.close();modal='';pending=null;}
  function drawModal(){
    let html='';
    const p=player();
    if(modal==='settings'){
      html=head('settings')+['tips','confirm'].map(k=>`<div class="row option-row"><div><strong>${t(k)}</strong><small>${t(k+'Sub')}</small></div><button class="switch" role="switch" aria-label="${t(k)}" aria-checked="${prefs[k]}" data-a="toggle" data-k="${k}"></button></div>`).join('')+`<div class="row option-row"><strong>${t('language')}</strong><div class="segmented">${['ru','en'].map((l,i)=>`<button class="${l===prefs.lang?'chosen':''}" data-a="lang" data-k="${l}">${i?'English':'Русский'}</button>`).join('')}</div></div><div class="dialog-actions">${btn('close',t('done'),'check','primary')}</div>`;
    }else if(modal==='tech'){
      const order=['trails','bows','sailing','charts','farms','masonry'];
      html=head('techTree')+`<div class="row dialog-intro"><span>${t('gold')}</span>${chip(p.gold+' '+list('мон.','coins'))}</div>`+order.map(k=>{
        const spec=G.TECH[k],known=G.has(g,0,k),locked=spec.parent&&!G.has(g,0,spec.parent),poor=p.gold<spec.cost;
        const txt=known?t('known'):locked?t('needs')+' · '+t(spec.parent):t('research')+' · '+spec.cost;
        return `<div class="tech-row"><div class="tech-symbol">${icon(k)}</div><div class="meta"><strong>${t(k)}</strong><small>${t(k+'Bio')}</small></div>${known?chip('✓ '+t('known')):btn('learn',txt,'',locked||poor?'ghost':'primary',`data-k="${k}" ${locked||poor||g.result?'disabled':''} title="${poor?t('insufficient'):txt}"`)}</div>`;
      }).join('');
    }else if(modal==='guide'){
      html=head('guide')+[['first','firstText'],['fight','fightText'],['grow','growText'],['goal','goalText'],['influence','scoreRule']].map(([title,body])=>`<div class="guide-item"><h3>${t(title)}</h3><p>${t(body)}</p></div>`).join('');
    }else if(modal==='legend'){
      html=head('mapKey')+['moveMark','attackMark','fogMark'].map((k,i)=>`<div class="legend-row"><i class="legend-swatch ${['','danger','unknown'][i]}"></i>${t(k)}</div>`).join('')+`<p class="dialog-copy">${t('firstText')}</p>`;
    }else if(modal==='new'){
      html=head('worldSetup')+`<div class="setup-meta">${['rounds','duration','enemy'].map(k=>chip(t(k))).join('')}</div><span class="section-label">${t('chooseTribe')}</span><div class="tribes">${G.TRIBES.map(tr=>`<button data-a="tribe" data-k="${tr}" class="tribe-option ${setup.tribe===tr?'chosen':''}" aria-pressed="${setup.tribe===tr}">${A.crest(tr)}${t(tr)}</button>`).join('')}</div><p class="dialog-copy">${t(setup.tribe+'Bio')}</p><span class="section-label">${t('worldType')}</span><div class="segmented">${['coast','isles','uplands'].map(k=>`<button class="${setup.style===k?'chosen':''}" data-a="style" data-k="${k}">${t(k)}</button>`).join('')}</div><label class="section-label" for="seed">${t('seed')}</label><div class="seed-row"><input id="seed" inputmode="numeric" pattern="[0-9]{1,9}" maxlength="9" required value="${setup.seed}">${btn('reroll',t('reroll'),'dice')}</div><p class="dialog-copy">${t('replace')}</p><div class="dialog-actions">${btn('start',t('startGame'),'flag','primary')}</div>`;
    }else if(modal==='end'){
      html=head('confirmTitle')+`<p class="dialog-copy">${t('readyCount')} · <strong>${freeUnit().length}</strong></p><div class="dialog-actions">${btn('close',t('cancel'))}${btn('endNow',t('endTurn'),'arrow','primary')}</div>`;
    }else if(modal==='battle'){
      const u=selected(),v=G.at(g,pending);
      if(!u||!v){closeModal();return;}
      const dmg=G.damage(g,u,v),after={...v,hp:v.hp-dmg};
      const retaliate=after.hp>0&&G.distance(u.pos,v.pos)<=G.UNITS[v.type].range?Math.max(1,Math.floor(G.damage(g,after,u)/2)):0;
      html=head('strikeTitle')+`<div class="unit-head"><div class="portrait">${A.portrait(v.type,g.players[1].tribe)}</div><div><h2>${t(v.type)}</h2><small>${t('hp')} ${v.hp}/${G.UNITS[v.type].hp}</small></div></div><div class="score-table"><div>${t('damage')}<b>${dmg}</b></div><div>${t('counter')}<b>${retaliate}</b></div></div><div class="dialog-actions">${btn('close',t('back'))}${btn('strike',t('attack'),'sword','primary')}</div>`;
    }else if(modal==='recruits'){
      html=head('recruit')+`<p class="dialog-intro">${t('nextReady')} · ${t('gold')} ${p.gold}</p><div class="recruits">${Object.entries(G.UNITS).map(([k,s])=>{
        const lock=k==='archer'&&!G.has(g,0,'bows');return btn('hire',t(k)+' · '+s.cost+' '+list('мон.','coins')+(lock?' · '+t('needs')+' '+t('bows'):''),'plus','ghost',`data-k="${k}" ${lock||p.gold<s.cost||g.result?'disabled':''}`);
      }).join('')}</div>`;
    }else if(modal==='log'){
      html=head('log')+`<div class="all-logs">${g.log.map(rowLog).join('')}</div>`;
    }else if(modal==='results'&&g.result){
      const win=g.result.winner;
      html=head('results')+`<div class="result-crest">${A.crest(g.players[win??0].tribe)}</div><div class="results-title">${t(win===null?'draw':win===0?'victory':'loss')}</div><p class="dialog-copy">${t(g.result.reason==='capital'?'capEnd':'scoreEnd')}</p><div class="score-table">${[0,1].map(s=>`<div><span>${t(s?'rival':'yours')} · ${t(g.players[s].tribe)}</span><b>${G.score(g,s)}</b></div>`).join('')}</div><p class="dialog-copy">${t('scoreRule')}</p><div class="dialog-actions">${btn('close',t('toMap'))}${btn('new',t('newWorld'),'world','primary')}</div>`;
    }
    $('dialogBody').innerHTML=html;dlg.setAttribute('aria-labelledby','dialogTitle');
  }
  function finishAction(msg){store();render();motion=null;if(g.result)openModal('results');else if(msg)notice(msg);}
  function endNow(){
    closeModal();const previous=g.turn;G.endTurn(g);focusUnit(getScout());if(mobile())centerCell();
    const attacks=g.log.filter(e=>e.turn===previous&&e.side===1&&e.key==='strike').length;
    finishAction(t('newTurn')+' · '+g.turn+(attacks?' · '+list('Атаки соперника','Rival attacks')+' '+attacks:''));
  }
  function chooseCell(pos){
    const u=selected();
    if(u && G.attacks(g,u).includes(pos)){pending=pos;openModal('battle');return;}
    if(u && G.movements(g,u,true).includes(pos)){
      const before=g.log[0];motion={uid:u.uid,from:u.pos};G.move(g,u,pos);focusUnit(u);const msg=g.log[0]!==before?logText(g.log[0]):t('moveDone');finishAction(msg);return;
    }
    focus=pos;townMode=false;const v=G.at(g,pos);unitId=v?.side===0?v.uid:null;render();
  }
  function nextUnit(){
    const all=g.units.filter(u=>u.side===0);
    const ready=freeUnit(),pool=ready.length?ready:all;
    if(!pool.length)return;
    const i=pool.findIndex(u=>u.uid===unitId);focusUnit(pool[(i+1)%pool.length]);if(cam.zoom>1)centerCell();render();
  }
  const randSeed=()=>1+Math.floor(Math.random()*99999999);
  function perform(a,k){
    switch(a){
      case 'map':closeModal();root.scrollIntoView({block:'start'});break;
      case 'new':setup={seed:randSeed(),tribe:prefs.lastTribe||player().tribe,style:'coast'};openModal('new');break;
      case 'guide':case 'tech':case 'settings':case 'legend':case 'log':case 'recruits':case 'results':openModal(a);break;
      case 'close':closeModal();break;
      case 'toggle':prefs[k]=!prefs[k];store();render();drawModal();break;
      case 'lang':prefs.lang=k;store();render();drawModal();break;
      case 'tribe':setup.tribe=k;drawModal();break;
      case 'style':setup.style=k;drawModal();break;
      case 'reroll':setup.seed=randSeed();drawModal();break;
      case 'start':{
        if(!$('seed').reportValidity())break;
        prefs.lastTribe=setup.tribe;g=G.create(Number(setup.seed),setup.tribe,setup.style);focusUnit(getScout());closeModal();resetView();finishAction();break;
      }
      case 'learn':if(G.research(g,0,k)){store();render();drawModal();notice(t('learned')+' · '+t(k));}break;
      case 'end':if(prefs.confirm)openModal('end');else endNow();break;
      case 'endNow':endNow();break;
      case 'strike':{const u=selected(),v=G.at(g,pending);if(!u||!v)break;const effect={uid:u.uid,from:u.pos,hit:pending,dmg:G.damage(g,u,v)};if(G.attack(g,u,pending)){motion=effect;focus=u.pos;if(!g.units.includes(u))unitId=null;closeModal();finishAction(t('battled'));}break;}
      case 'locate':closeModal();focus=Number(k);unitId=G.at(g,focus)?.side===0?G.at(g,focus).uid:null;townMode=false;cam.zoom=Math.max(cam.zoom,1.35);centerCell();render();$('viewport').scrollIntoView({block:'nearest'});break;
      case 'next':nextUnit();break;
      case 'town':townMode=true;unitId=null;render();break;
      case 'unit':focusUnit(G.at(g,focus));render();break;
      case 'hire':if(G.recruit(g,0,focus,k)){focusUnit(G.at(g,focus));closeModal();finishAction(t('hired'));}break;
      case 'plus':cam.zoom=Math.min(3.2,cam.zoom*1.25);view();break;
      case 'minus':cam.zoom=Math.max(1,cam.zoom/1.25);view();break;
      case 'center':if(cam.zoom<1.2)cam.zoom=mobile()?1.7:1.35;centerCell();break;
    }
  }
  document.addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(b&&!b.disabled)perform(b.dataset.a,b.dataset.k);});
  dlg.addEventListener('input',e=>{if(e.target.id==='seed'){e.target.value=e.target.value.replace(/\D/g,'').slice(0,9);setup.seed=e.target.value;}});
  dlg.addEventListener('click',e=>{if(e.target===dlg)closeModal();});
  dlg.addEventListener('close',()=>{if(!dlg.open){modal='';pending=null;}});
  // Single pointer pan and two-finger zoom share the same camera as the buttons.
  const pointers=new Map();let gesture=null,span=0,hadPinch=false;
  const gap=()=>{const [a,b]=[...pointers.values()];return Math.hypot(a.x-b.x,a.y-b.y);};
  map.addEventListener('pointerdown',e=>{
    if(e.button!==0)return;
    const pt={x:e.clientX,y:e.clientY};pointers.set(e.pointerId,pt);
    if(pointers.size===1){gesture={...pt,cx:cam.cx,cy:cam.cy,pos:e.target.dataset.pos,drag:false};hadPinch=false;}
    if(pointers.size===2){span=gap();hadPinch=true;}
    map.setPointerCapture(e.pointerId);
  });
  map.addEventListener('pointermove',e=>{
    if(!pointers.has(e.pointerId)||!gesture)return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pointers.size===2){const next=gap();if(span>1)cam.zoom=Math.min(3.2,Math.max(1,cam.zoom*next/span));span=next;view();return;}
    if(hadPinch)return;
    const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
    if(Math.hypot(dx,dy)>5)gesture.drag=true;
    if(gesture.drag){const units=map.viewBox.baseVal.width/map.getBoundingClientRect().width;cam.cx=gesture.cx-dx*units;cam.cy=gesture.cy-dy*units;view();map.classList.add('dragging');}
  });
  function release(e,cancelled){
    if(!pointers.has(e.pointerId))return;pointers.delete(e.pointerId);
    if(!pointers.size){if(!cancelled&&!hadPinch&&gesture&&!gesture.drag&&gesture.pos!==undefined)chooseCell(Number(gesture.pos));gesture=null;map.classList.remove('dragging');}
  }
  map.addEventListener('pointerup',e=>release(e,false));map.addEventListener('pointercancel',e=>release(e,true));
  let cursor=focus;
  map.addEventListener('keydown',e=>{
    if(e.key==='Enter'||e.key===' '){e.preventDefault();chooseCell(cursor);return;}
    const step={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key];if(!step)return;
    e.preventDefault();const x=Math.max(0,Math.min(G.COLS-1,G.x(cursor)+step[0])),y=Math.max(0,Math.min(G.ROWS-1,G.y(cursor)+step[1]));
    cursor=y*G.COLS+x;focus=cursor;drawMap();if(cam.zoom>1)centerCell();
  });
  render();resetView();store();new ResizeObserver(()=>view()).observe($('viewport'));
  if(g.result)openModal('results');
})();
