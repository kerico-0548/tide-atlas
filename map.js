'use strict';
const SeaChart = (() => {
  const G=AtlasGame, R=32, W=750, H=486;
  const center=p=>[82+Math.sqrt(3)*R*(G.x(p)+(G.y(p)%2)/2),67+1.5*R*G.y(p)];
  const corners=(cx,cy,r=R)=>Array.from({length:6},(_,i)=>{const a=(60*i-30)*Math.PI/180;return [cx+r*Math.cos(a),cy+r*Math.sin(a)];});
  const pts=arr=>arr.map(v=>v.map(k=>k.toFixed(2)).join(',')).join(' ');
  const hex=(cx,cy,r=R)=>pts(corners(cx,cy,r));
  const colors={pine:'#15695d',ember:'#a64735',tide:'#365c91'};
  const glyphs={
    fir:'<path d="M-1 1v5h3V0" fill="#806f4a"/><path d="M0-22l-6 12 3-1-6 10 6-2-2 4L8-1 4-8l3 1z" fill="#397c67" stroke="#365f4e" stroke-width="1.1" stroke-linejoin="round"/><path d="M0-20l-4 10 4-2-3 8 4-2" fill="#7eab80"/>',
    oak:'<path d="M-1 1v5h3V0" fill="#806344"/><path d="M-6 1c-7-2-6-10-2-12-1-6 6-11 11-7 5 0 8 5 6 9 5 5-1 12-7 9z" fill="#8eaa62" stroke="#57754e" stroke-width="1.2"/><path d="M-7-11q1-7 7-6" fill="none" stroke="#c1cb81" stroke-width="2"/>',
    hill:'<path d="M-14 3l9-13 4 4 5-10L18 3z" fill="#99a184" stroke="#637966" stroke-linejoin="round"/><path d="M4-14L2 1l5-6 7 7" fill="#ccca9f"/>',
    mountain:'<path d="M-23 5l13-23 6 6 9-20L24 5z" fill="#a1aaa1" stroke="#526e65" stroke-width="1.4" stroke-linejoin="round"/><path d="M5-31L1-7l5-5 5 6-1-10 9 14L7-26z" fill="#748b83"/><path d="M-2-17l7-14 8 15-5-3-2 3-4-6zM-15-9l5-8 4 8-4-3z" fill="#f2e9ca"/><path d="M-20 3l7-11m-3 12 3-5M9-5l5 8" fill="none" stroke="#63796e" stroke-width="1.15"/>',
    grass:'<path d="M-11 1l-2-4m4 3 1-6m2 6 3-3m13 4 2-3" fill="none" stroke="#849654" stroke-width="1.4" stroke-linecap="round"/>',
    reef:'<path d="M-12 3q5 2 10 0t11 0M-7 7q4 1 8 0" fill="none" stroke="#bad8bf" opacity=".67" stroke-width="1.2"/>',
    relic:'<path d="M-9 3l2-12 6-3 6 3 4 12z" fill="#c39a5b" stroke="#675d41" stroke-width="1.4"/><path d="M-2-11L-3 2h8L3-9z" fill="#e7ca84"/><path d="M0-7l3 2-3 3-2-2z" fill="#6f8c75"/>',
    fog:'<path d="M-11 1h12m-4-4h12m-9 8h5" fill="none" stroke="#a9c6b4" opacity=".66" stroke-width="1.1" stroke-linecap="round"/>',
    cloud:'<path d="M-28 3c2-4 6-5 10-5 0-5 6-8 11-6 3-8 14-8 18 0 6-3 12 1 13 6 5 0 9 2 11 5-12 4-52 5-63 0z" fill="#aec8b6" fill-opacity=".6" stroke="#c3d4be" stroke-width="1.2"/><path d="M-19 0q5-3 9-1m9-8q8-3 12 4m-27 13h23m7-1h12" fill="none" stroke="#759e94" stroke-width="1.1" stroke-linecap="round"/>'
  };
  const use=(key,x,y,s=1)=>'<use href="#tile-'+key+'" transform="translate('+x+' '+y+') scale('+s+')"/>';
  const rose=(cx,cy,s)=>'<g transform="translate('+cx+' '+cy+') scale('+s+')" stroke="#cae0c9" fill="none" opacity=".82"><circle r="19" stroke-width=".8"/><circle r="14" stroke-dasharray="1 4"/>'+[0,45,90,135,180,225,270,315].map((a,i)=>'<g transform="rotate('+a+') scale('+(i%2?.56:1)+')"><path d="M0-24L4 0H0z" fill="#cbdabb"/><path d="M0-24L-4 0H0z" fill="#376661"/></g>').join('')+'<circle r="2.2" fill="#cbdabb"/><text y="-31" fill="#d4dec7" stroke="none" text-anchor="middle" font-family="Georgia" font-size="9">N</text></g>';
  function ornaments(){
    let waves='';
    for(let r=0;r<18;r++)for(let c=0;c<22;c++){
      const k=(r*821+c*463)%31;
      if(k<14) waves+='<path d="M'+(c*39+(r%2)*16)+' '+(r*30+k)+'q4 2 8 0t8 0" />';
    }
    return '<defs><radialGradient id="ocean"><stop stop-color="#438782"/><stop offset="1" stop-color="#285e61"/></radialGradient><pattern id="grid" width="43" height="43" patternUnits="userSpaceOnUse"><path d="M43 0H0V43" fill="none" stroke="#b5c9a7" stroke-opacity=".11" stroke-width=".7"/></pattern>'+Object.entries(glyphs).map(([k,v])=>'<g id="tile-'+k+'">'+v+'</g>').join('')+'</defs><rect width="750" height="486" fill="url(#ocean)"/><rect width="750" height="486" fill="url(#grid)"/><g fill="none" stroke="#a9d5bf" stroke-width=".9" opacity=".29">'+waves+'</g><g fill="none" stroke="#bacbb1" opacity=".16" stroke-width=".8"><path d="M-30 450 690 39 133 540M-20 248 690 39 777 260M690 39 751 0"/><circle cx="690" cy="39" r="220" stroke-dasharray="3 6"/></g>';
  }
  function ground(c,seen){
    const [cx,cy]=center(c.id);
    const palette=c.ground==='forest'?['#a4b778','#afc082','#a2b481']:c.ground==='peak'?['#b9b999','#b2b69a']:['#c1ca8f','#c9ce93','#ced199','#c3c98e'];
    if(!seen) return '<polygon points="'+hex(cx,cy,R+.25)+'" fill="'+(c.ground==='sea'?'#639389':'#97b5a2')+'" fill-opacity="'+(c.ground==='sea'?'.25':'.57')+'" stroke="#bad1ba" stroke-opacity=".18" stroke-width=".8"/>';
    if(c.ground==='sea') return '<polygon points="'+hex(cx,cy)+'" fill="#74aea1" fill-opacity=".12" stroke="#accab7" stroke-opacity=".15"/>';
    return '<polygon points="'+hex(cx,cy,R+.2)+'" fill="'+palette[c.detail%palette.length]+'" stroke="#808e63" stroke-opacity=".55" stroke-width=".85"/>';
  }
  function coasts(g,c,seen){
    if(!seen.has(c.id)||c.ground==='sea') return '';
    const [cx,cy]=center(c.id),v=corners(cx,cy), adj=G.neighbors(c.id);
    let out='';
    for(let i=0;i<6;i++){
      const a=v[i], b=v[(i+1)%6], tx=a[0]+b[0]-cx,ty=a[1]+b[1]-cy;
      const n=adj.find(n=>{const [nx,ny]=center(n);return Math.abs(nx-tx)<1 && Math.abs(ny-ty)<1;});
      if (n!==undefined && seen.has(n) && g.board[n].ground!=='sea') continue;
      const sea=n===undefined||g.board[n].ground==='sea';
      if(!sea && !seen.has(n)) continue;
      out+='M'+a[0].toFixed(2)+','+a[1].toFixed(2)+'L'+b[0].toFixed(2)+','+b[1].toFixed(2);
    }
    return out;
  }
  function terrain(c,seen,unit){
    const [cx,cy]=center(c.id);
    if(!seen) {
      const sketch=c.ground==='peak'?use('mountain',cx,cy+7,.92):c.ground==='forest'?use('fir',cx-6,cy+2,.7)+use('fir',cx+4,cy+5,.85):'';
      return '<g opacity=".26">'+sketch+'</g>'+(c.detail%8===1?use('cloud',cx,cy,1.02):c.detail%3?use('fog',cx,cy+2,.8):'');
    }
    if(c.ground==='sea')return c.detail%3?use('reef',cx,cy,.7):'';
    let out='';
    if(c.ground==='peak')out=use('hill',cx-9,cy-3,.67)+use('mountain',cx+1,cy+6)+use('grass',cx-5,cy+14,.6);
    else if(c.ground==='forest'){
      const coords=[[-10,-2,.71],[9,-1,.88],[-1,7,.99],[-16,8,.6],[12,10,.64]];
      out=coords.slice(0,unit?2:4+c.detail%2).map(([dx,dy,s],i)=>use((c.detail+i)%5?'fir':'oak',cx+dx,cy+dy,s)).join('');
    }else{
      out=use('grass',cx-11,cy+7,.72)+use('grass',cx+10,cy-6,.58);
      if(c.detail%5===0&&!unit&&!c.town&&!c.relic) out+=use(c.detail%3?'oak':'hill',cx,cy+3,.76);
    }
    if(c.relic&&!c.town) out+=use('relic',cx+5,cy+2);
    return out;
  }
  function chart(g,ui){
    const seen=new Set(g.players[0].seen), moving=new Set(ui.moves), fighting=new Set(ui.fights);
    const l=ui.lang==='ru';
    let out=ornaments()+rose(697,57,.86);
    const shoreline=g.board.map(c=>coasts(g,c,seen)).join('');
    out+='<g>'+g.board.map(c=>ground(c,seen.has(c.id))).join('')+'</g><g fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="'+shoreline+'" stroke="#8bb9a7" stroke-width="8"/><path d="'+shoreline+'" stroke="#f2df9f" stroke-width="4.2"/><path d="'+shoreline+'" stroke="#abb079" stroke-width=".75"/></g>';
    for(const c of g.board){
      const [cx,cy]=center(c.id);
      if(moving.has(c.id))out+='<polygon points="'+hex(cx,cy,R-2)+'" fill="#fff1a3" fill-opacity=".37" stroke="#f6e8a4" stroke-width="1.7" stroke-dasharray="4 3"/>';
      if(fighting.has(c.id))out+='<polygon points="'+hex(cx,cy,R-2)+'" fill="#bf5845" fill-opacity=".33" stroke="#ffca96" stroke-width="2.6"/>';
      if(c.id===ui.focus)out+='<polygon points="'+hex(cx,cy,R-2)+'" fill="#ffeca4" fill-opacity=".16" stroke="#fff5bb" stroke-width="3"/>';
    }
    for(const c of g.board){
      const known=seen.has(c.id), unit=known?G.at(g,c.id):null,[cx,cy]=center(c.id);
      out+=terrain(c,known,unit);
      if(known && c.town){
        const tr=c.town.owner===null?'neutral':g.players[c.town.owner].tribe;
        out+='<g transform="translate('+(cx+(unit?-8:0))+' '+(cy+(unit?-5:3))+') scale('+(unit?.73:.92)+')">'+AtlasArt.town(tr,c.town.capital)+'</g>';
      }
      if(unit){
        const tr=g.players[unit.side].tribe, ux=cx+(c.town?7:0),uy=cy+(c.town?8:3);
        let travel='';
        if(ui.motion?.uid===unit.uid){
          const [px,py]=center(ui.motion.from);
          travel='<animateTransform attributeName="transform" type="translate" from="'+(px-cx)+' '+(py-cy)+'" to="0 0" dur=".26s" fill="freeze"/>';
        }
        out+='<g transform="translate('+ux+' '+uy+')"><g>'+travel+'<ellipse cy="1" rx="14" ry="4.7" fill="'+colors[tr]+'" stroke="#fff0c5" stroke-width="1.2"/>'+AtlasArt.unit(unit.type,tr,c.ground==='sea')+
          '<g transform="translate(9 -26)"><rect x="-5.5" y="-5.5" width="13" height="11" rx="4" fill="'+(unit.side?'#8d483c':'#254c45')+'" stroke="#ebdcb7" stroke-width="1"/><text x="1" y="2.8" fill="#fff4d6" text-anchor="middle" font-family="Arial" font-size="8" font-weight="bold">'+unit.hp+'</text></g></g></g>';
      }
      if(known && c.town && c.town.capital){
        const name=ui.townName(c.town.name),tw=name.length*4.65+12;
        out+='<g transform="translate('+cx+' '+(cy+19)+')"><rect x="'+(-tw/2)+'" y="-6.4" width="'+tw+'" height="12.8" rx="2" fill="#294d43" stroke="#e5d7a4" stroke-width=".8"/><text y="2.7" fill="#fff1c9" text-anchor="middle" font-family="Georgia" font-size="8.5">'+name+'</text></g>';
      }
      if(moving.has(c.id) && !unit) out+='<circle cx="'+cx+'" cy="'+(cy+14)+'" r="3.1" fill="#ffefac" stroke="#536b4b" stroke-width="1"/>';
    }
    out+='<g text-anchor="middle" fill="#c1d8bc" opacity=".7" font-family="Georgia" font-style="italic"><text x="181" y="28" font-size="11" letter-spacing="3">'+(l?'Северные воды':'Northern Waters')+'</text><text x="396" y="466" font-size="13" letter-spacing="4">'+(l?'Пролив ветров':'Windward Strait')+'</text></g>';
    if(AtlasArt.ship)out+='<g transform="translate(697 279) scale(.91)" opacity=".73">'+AtlasArt.ship()+'</g>';
    if(AtlasArt.whale)out+='<g transform="translate(85 435) scale(.8)" opacity=".72">'+AtlasArt.whale()+'</g>';
    // Hit regions sit above illustrations, so tapping a flag or figure selects its hex.
    if(ui.motion?.hit!==undefined){
      const [px,py]=center(ui.motion.hit);
      out+='<g transform="translate('+px+' '+(py-17)+')"><g><animate attributeName="opacity" values="1;1;0" dur=".9s" fill="freeze"/><animateTransform attributeName="transform" type="translate" from="0 0" to="0 -19" dur=".9s" fill="freeze"/><circle r="11" fill="#984f42"/><text y="3.5" text-anchor="middle" font-size="10" font-weight="bold" font-family="Arial" fill="#fff8dc">−'+ui.motion.dmg+'</text></g></g>';
    }
    out+='<g class="hit-regions">'+g.board.map(c=>{const [cx,cy]=center(c.id);return '<polygon points="'+hex(cx,cy)+'" data-pos="'+c.id+'" fill="transparent"/>';}).join('')+'</g>';
    return out;
  }
  return {chart,center,W,H};
})();
