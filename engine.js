'use strict';
// The simulation owns positions and resources. Rendering never mutates a match.
const AtlasGame = (() => {
  const COLS = 11, ROWS = 8, LIMIT = 18;
  const TRIBES = ['pine', 'ember', 'tide'];
  const UNITS = {
    scout: { hp: 7, power: 3, range: 1, steps: 2, cost: 3 },
    guard: { hp: 10, power: 5, range: 1, steps: 1, cost: 4 },
    archer: { hp: 6, power: 4, range: 2, steps: 1, cost: 5 }
  };
  const TECH = {
    trails: { cost: 4 }, sailing: { cost: 5 }, farms: { cost: 5 },
    bows: { cost: 6, parent: 'trails' }, charts: { cost: 7, parent: 'sailing' },
    masonry: { cost: 7, parent: 'farms' }
  };
  const initialTech = { pine: 'trails', ember: 'farms', tide: 'sailing' };
  const id = (x, y) => y * COLS + x;
  const x = p => p % COLS, y = p => Math.floor(p / COLS);
  const axial = p => [x(p) - Math.floor(y(p) / 2), y(p)];
  function distance(a, b) {
    const [q, r] = axial(a), [s, t] = axial(b);
    return (Math.abs(q-s) + Math.abs(r-t) + Math.abs(q+r-s-t)) / 2;
  }
  function neighbors(p) {
    const c=x(p), r=y(p), s=r%2;
    return [[c+1,r],[c+s,r+1],[c+s-1,r+1],[c-1,r],[c+s-1,r-1],[c+s,r-1]]
      .filter(([i,j])=>i>=0 && i<COLS && j>=0 && j<ROWS).map(([i,j])=>id(i,j));
  }
  function random(seed) {
    let a=seed>>>0;
    return () => {
      a=(a+0x6d2b79f5)>>>0;
      let v=Math.imul(a^(a>>>15),a|1);
      v^=v+Math.imul(v^(v>>>7),v|61);
      return ((v^(v>>>14))>>>0)/4294967296;
    };
  }
  const cities = (g,side) => g.board.filter(c=>c.town && c.town.owner===side);
  const at = (g,p) => g.units.find(u=>u.pos===p);
  const has = (g,side,tech) => g.players[side].tech.includes(tech);
  const income = (g,side) => cities(g,side).reduce((sum,c)=>sum+2+(c.town.capital?1:0)+(has(g,side,'farms')?1:0),0);
  const score = (g,side) => cities(g,side).length*5+g.players[side].tech.length*3+Math.floor(g.players[side].seen.length/4)+g.players[side].wins*2;
  function event(g,key,side,args=[],pos=null) {
    g.log.unshift({turn:g.turn,key,side,args,pos});
    g.log.length=Math.min(50,g.log.length);
  }
  function discover(g,side,pos,radius) {
    const seen=new Set(g.players[side].seen);
    for (const cell of g.board) if (distance(cell.id,pos)<=radius) seen.add(cell.id);
    g.players[side].seen=[...seen];
  }
  function addUnit(g,side,type,pos) {
    const unit={uid:g.nextId++,side,type,pos,hp:UNITS[type].hp,used:false};
    g.units.push(unit);
    return unit;
  }
  function create(seed=7319, tribe='pine',style='coast') {
    const rng=random(seed), opponent=TRIBES.filter(t=>t!==tribe)[Math.floor(rng()*2)];
    const upper=1+Math.floor(rng()*2), lower=4+Math.floor(rng()*2);
    const mirror=seed!==7319&&rng()<.5, flip=seed!==7319&&rng()<.5;
    const place=(col,row)=>id(mirror?COLS-1-col:col,flip?ROWS-1-row:row);
    const west=seed===7319?2:1+Math.floor(rng()*2),east=seed===7319?8:8+Math.floor(rng()*2);
    const home=place(west,lower), rival=place(east,upper);
    const sites=[home,rival,place(west+1,lower-2),place(4,2+Math.floor(rng()*2)),place(6,4+Math.floor(rng()*2)),place(east-1,upper+2)];
    const board=Array.from({length:COLS*ROWS},(_,p)=>{
      const d=Math.min(...sites.slice(0,5).map(s=>distance(p,s)));
      let ground='sea';
      if (d<=1 || (d===2 && rng()<(style==='isles'?.36:style==='uplands'?.79:.61)) || (d===3 && rng()<.12)) {
        const k=rng();
        ground=k<(style==='uplands'?.30:.13)?'peak':k<.53?'forest':'plain';
      }
      return {id:p,ground,detail:Math.floor(rng()*9999),town:null,relic:false};
    });
    // An overland route always links the two starting regions, even on island maps.
    for (const [a,b] of [[home,sites[2]],[sites[2],sites[3]],[sites[3],rival],[sites[3],sites[4]],[rival,sites[5]]]) {
      let p=a;
      while (p!==b) {
        p=neighbors(p).filter(n=>distance(n,b)<distance(p,b)).sort((i,j)=>board[i].detail-board[j].detail)[0];
        if (['sea','peak'].includes(board[p].ground)) board[p].ground='plain';
      }
    }
    sites.forEach((p,i)=>{
      board[p].town={owner:i<2?i:null,capital:i<2,seat:i<2?i:null,name:i};
      board[p].ground='plain';
    });
    const scouts=[home,rival].map((p,i)=>{
      const opts=neighbors(p).filter(n=>!board[n].town).sort((a,b)=>distance(a,sites[3])-distance(b,sites[3]));
      const start=opts.find(n=>board[n].ground==='plain'||board[n].ground==='forest')??opts[0];
      board[start].ground='plain';
      return start;
    });
    const candidates=board.filter(c=>!c.town && !scouts.includes(c.id) && ['plain','forest'].includes(c.ground)).sort((a,b)=>a.detail-b.detail);
    const first=candidates.find(c=>distance(c.id,scouts[0])<3);
    if(first) first.relic=true;
    for(const cell of candidates.filter(c=>!c.relic).slice(0,4)) cell.relic=true;
    const g={version:1,seed,style,turn:1,board,units:[],nextId:1,result:null,log:[],players:[tribe,opponent].map(t=>({tribe:t,gold:8,tech:[initialTech[t]],seen:[],wins:0}))};
    for(let s=0;s<2;s++){
      addUnit(g,s,'scout',scouts[s]); addUnit(g,s,'guard',sites[s]);
      discover(g,s,sites[s],3); discover(g,s,scouts[s],3);
    }
    event(g,'start',0);
    return g;
  }
  function passable(g,side,p) {
    const land=g.board[p].ground;
    return land==='sea'?has(g,side,'sailing'):land==='peak'?has(g,side,'trails'):true;
  }
  function movements(g,u,knownOnly=false) {
    if (!u || u.used || g.result) return [];
    const steps=UNITS[u.type].steps+(has(g,u.side,'charts') && g.board[u.pos].ground==='sea'?1:0);
    const visited=new Set([u.pos]), found=[], queue=[[u.pos,0]];
    for(let i=0;i<queue.length;i++) {
      const [p,d]=queue[i];
      if(d>=steps || (d>0 && g.board[p].town && g.board[p].town.owner!==u.side)) continue;
      for(const n of neighbors(p)) {
        if(visited.has(n)||!passable(g,u.side,n)||at(g,n)||(knownOnly&&!g.players[u.side].seen.includes(n))) continue;
        visited.add(n); found.push(n); queue.push([n,d+1]);
      }
    }
    return found;
  }
  function attacks(g,u) {
    if(!u || u.used || g.result) return [];
    return g.units.filter(v=>v.side!==u.side && g.players[u.side].seen.includes(v.pos) && distance(v.pos,u.pos)<=UNITS[u.type].range).map(v=>v.pos);
  }
  function settle(g,u) {
    const c=g.board[u.pos];
    if(c.town && c.town.owner!==u.side) {
      c.town.owner=u.side;
      event(g,'capture',u.side,[c.town.name],u.pos);
      if(c.town.capital && c.town.seat!==u.side) g.result={winner:u.side,reason:'capital'};
    }
    if(c.relic){ c.relic=false; g.players[u.side].gold+=3; event(g,'cache',u.side,[],u.pos); }
    discover(g,u.side,u.pos,(u.type==='scout'?2:1)+(has(g,u.side,'charts')?1:0));
  }
  function move(g,u,p) {
    if(!movements(g,u,true).includes(p)) return false;
    u.pos=p; u.used=true; settle(g,u); return true;
  }
  function damage(g,u,v) {
    const c=g.board[v.pos];
    const cover=(c.ground==='forest'||c.ground==='peak'?1:0)+(c.town && c.town.owner===v.side && has(g,v.side,'masonry')?2:0);
    return Math.max(1,UNITS[u.type].power+(g.board[u.pos].ground==='peak'?1:0)-cover-(u.hp<=2?1:0));
  }
  function remove(g,u,killer) {
    g.units=g.units.filter(v=>v.uid!==u.uid);
    g.players[killer].wins++; event(g,'defeat',killer,[u.type],u.pos);
  }
  function attack(g,u,p) {
    if(!attacks(g,u).includes(p)) return false;
    const v=at(g,p), hit=damage(g,u,v);
    u.used=true; v.hp-=hit; event(g,'strike',u.side,[hit],p);
    if(v.hp<=0) {
      remove(g,v,u.side);
      if(UNITS[u.type].range===1 && passable(g,u.side,p)){ u.pos=p; settle(g,u); }
    } else if(distance(u.pos,v.pos)<=UNITS[v.type].range){
      u.hp-=Math.max(1,Math.floor(damage(g,v,u)/2));
      if(u.hp<=0) remove(g,u,v.side);
    }
    return true;
  }
  function research(g,s,key) {
    const t=TECH[key],player=g.players[s];
    if(g.result || !t || has(g,s,key)||player.gold<t.cost||(t.parent&&!has(g,s,t.parent))) return false;
    player.gold-=t.cost; player.tech.push(key); event(g,'research',s,[key]);
    if(key==='charts') for(const u of g.units.filter(u=>u.side===s)) discover(g,s,u.pos,u.type==='scout'?3:2);
    return true;
  }
  function recruit(g,s,p,type) {
    const spec=UNITS[type],town=g.board[p]?.town;
    if(g.result || !spec || !town || town.owner!==s || at(g,p)||g.players[s].gold<spec.cost || (type==='archer' && !has(g,s,'bows'))) return false;
    g.players[s].gold-=spec.cost; addUnit(g,s,type,p).used=true; event(g,'recruit',s,[type],p); return true;
  }
  function refresh(g,s) {
    g.players[s].gold+=income(g,s);
    for(const u of g.units.filter(u=>u.side===s)){
      if(g.board[u.pos].town?.owner===s) u.hp=Math.min(UNITS[u.type].hp,u.hp+2);
      u.used=false;
    }
  }
  function ai(g,s) {
    const targetSide=1-s, player=g.players[s];
    const hostile=g.board.find(c=>c.town?.seat===targetSide).id;
    const men=g.units.filter(u=>u.side===s);
    for(const u of [...men].sort((a,b)=>UNITS[b.type].range-UNITS[a.type].range)){
      if(g.result || !g.units.includes(u)) continue;
      const fights=attacks(g,u).sort((a,b)=>at(g,a).hp-at(g,b).hp);
      if(fights.length){attack(g,u,fights[0]); continue;}
      const options=movements(g,u,true);
      if(!options.length) continue;
      const nearby=g.units.some(v=>v.side!==s && distance(v.pos,u.pos)<=3);
      if(u.type==='guard' && g.board[u.pos].town?.seat===s && nearby) continue;
      const goals=g.board.filter(c=>c.town && c.town.owner!==s && player.seen.includes(c.id));
      const uncharted=g.board.filter(c=>!player.seen.includes(c.id));
      function value(p){
        const immediate=goals.find(c=>c.id===p);
        const close=goals.length?Math.min(...goals.map(c=>distance(p,c.id))):distance(p,hostile);
        return (immediate?(immediate.town.capital?100:38):0)-close*4-distance(p,hostile)*1.3
          +uncharted.filter(c=>distance(p,c.id)<=2).length*.7+(g.board[p].relic?4:0)
          +(g.board[p].ground==='forest'?.3:0)+g.board[p].detail/100000;
      }
      options.sort((a,b)=>value(b)-value(a));
      if(value(options[0])>=value(u.pos)-1 || g.board[u.pos].town?.owner===s) move(g,u,options[0]);
    }
    if(g.result) return;
    const open=cities(g,s).filter(c=>!at(g,c.id)).sort((a,b)=>distance(a.id,hostile)-distance(b.id,hostile));
    if(open.length && men.length<Math.min(6,cities(g,s).length+2)) recruit(g,s,open[0].id,has(g,s,'bows') && men.length%2===0?'archer':'guard');
    const plan=['farms','trails','bows','sailing','masonry','charts'];
    const next=plan.find(k=>!has(g,s,k));
    if(next) research(g,s,next);
  }
  function endTurn(g) {
    if(g.result) return false;
    refresh(g,1); ai(g,1);
    if(!g.result && g.turn===LIMIT){
      const a=score(g,0), b=score(g,1);
      g.result={winner:a===b?null:a>b?0:1,reason:'score'};
    }
    if(!g.result){g.turn++;refresh(g,0);}
    return true;
  }
  return {COLS,ROWS,LIMIT,TRIBES,UNITS,TECH,initialTech,create,x,y,neighbors,distance,random,at,cities,income,score,has,movements,attacks,move,attack,damage,research,recruit,endTurn,ai,refresh};
})();
if(typeof module!=='undefined') module.exports=AtlasGame;
