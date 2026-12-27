import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BriefcaseBusiness, Car, House, Trophy, ShoppingBag, MapPin, Coins, Star, ChevronRight, X, Clock3, Target, Shield, Shirt, Activity, Users, Crown, Goal } from 'lucide-react';
import './styles.css';

const jobs=[
 {id:'courier',name:'Kurye',icon:'🛵',pay:180,exp:20,duration:'3 dk',desc:'Şehirde paket dağıt'},
 {id:'taxi',name:'Taksi Şoförü',icon:'🚕',pay:260,exp:25,duration:'5 dk',desc:'Yolcuları taşımak'},
 {id:'cafe',name:'Kafe Personeli',icon:'☕',pay:220,exp:22,duration:'4 dk',desc:'Müşteri servisleri'},
 {id:'developer',name:'Yazılımcı',icon:'💻',pay:480,exp:40,duration:'8 dk',desc:'Freelance proje'},
];
const teams=[
 {name:'Neonspor',short:'NEO',color:'#d9ff43',dark:'#546d12',logo:'N'},
 {name:'Marmara FC',short:'MAR',color:'#54a7ff',dark:'#1d4e89',logo:'M'},
 {name:'Anadolu United',short:'ANA',color:'#ff8055',dark:'#923f24',logo:'A'},
 {name:'Boğaz 1903',short:'BOG',color:'#ef476f',dark:'#8d2941',logo:'B'},
 {name:'Yıldız SK',short:'YLD',color:'#ffd166',dark:'#927020',logo:'Y'},
 {name:'Sahilspor',short:'SAH',color:'#38d6bd',dark:'#1a7567',logo:'S'},
];
const initialStandings=teams.map((t,i)=>({team:t,p: i===0?7:i===1?6:i===2?4:i===3?4:i===4?3:1,w:i===0?2:i===1?2:i===2?1:i===3?1:i===4?1:0,d:i===0?1:i===1?0:i===2?1:i===3?1:i===4?0:1,l:i===0?0:i===1?1:i===2?1:i===3?1:i===4?2:1,gf:[6,5,4,3,2,2][i],ga:[1,2,3,3,5,6][i]})).sort((a,b)=>b.p-a.p);

function App(){
 const [tab,setTab]=useState('harita');
 const [money,setMoney]=useState(2480); const [reputation,setReputation]=useState(38); const [xp,setXp]=useState({});
 const [activeJob,setActiveJob]=useState(null); const [jobLeft,setJobLeft]=useState(0);
 const [owned,setOwned]=useState([]); const [ownedHomes,setOwnedHomes]=useState([]); const [modal,setModal]=useState(null);
 const [standings,setStandings]=useState(initialStandings); const [team,setTeam]=useState(null);
 const [goals,setGoals]=useState([{name:'K. Yılmaz',team:'Neonspor',goals:6},{name:'E. Kaya',team:'Marmara FC',goals:5},{name:'L. Demir',team:'Anadolu United',goals:4}]);
 const [assists,setAssists]=useState([{name:'M. Çelik',team:'Boğaz 1903',assists:5},{name:'A. Arslan',team:'Neonspor',assists:4},{name:'D. Şahin',team:'Sahilspor',assists:3}]);
 const [matches,setMatches]=useState([{h:'Neonspor',a:'Sahilspor',hs:3,as:0,status:'FT'},{h:'Marmara FC',a:'Anadolu United',hs:2,as:1,status:'FT'},{h:'Boğaz 1903',a:'Yıldız SK',hs:1,as:1,status:'FT'}]);

 useEffect(()=>{ if(!jobLeft) { if(activeJob){const j=jobs.find(x=>x.id===activeJob);setMoney(m=>m+j.pay);setXp(x=>({...x,[activeJob]: (x[activeJob]||0)+j.exp}));setReputation(r=>r+2);setActiveJob(null);} return;} const t=setTimeout(()=>setJobLeft(v=>v-1),1000); return()=>clearTimeout(t)},[jobLeft,activeJob]);
 const level=id=>Math.floor((xp[id]||0)/100)+1;
 const carList=[{name:'Mini Volt',price:4200,icon:'🚗'},{name:'Neon Coupe',price:7800,icon:'🏎️'},{name:'City SUV',price:12500,icon:'🚙'}];
 const homes=[{name:'Çırağan Stüdyo',area:'Merkez',price:8500,icon:'🏠'},{name:'Kadıköy Loft',area:'Anadolu Yakası',price:14500,icon:'🏡'},{name:'Boğaz Villa',area:'Sahil',price:32000,icon:'🏰'}];

 const playMatch=()=>{ const hs=Math.floor(Math.random()*4),as=Math.floor(Math.random()*3); const won=hs>as,drew=hs===as; setMatches(m=>[{h:team?.name||'Neonspor',a:teams[(teams.findIndex(t=>t.name===team?.name)+1)%teams.length].name,hs,as,status:'FT'},...m].slice(0,6)); setStandings(s=>s.map(row=>row.team.name===team?.name?{...row,p:row.p+(won?3:drew?1:0),w:row.w+(won?1:0),d:row.d+(drew?1:0),l:row.l+(won||drew?0:1),gf:row.gf+hs,ga:row.ga+as}:row)); const playerGoals=hs>0?Math.floor(Math.random()*(hs+1)):0; setMoney(m=>m+(200+playerGoals*150)); setReputation(r=>r+(won?8:drew?4:2)); if(playerGoals){setGoals(g=>{const c=[...g];const i=c.findIndex(x=>x.name==='Sen'); i>=0?(c[i]={...c[i],goals:c[i].goals+playerGoals}):c.unshift({name:'Sen',team:team?.name||'Neonspor',goals:playerGoals});return c.sort((a,b)=>b.goals-a.goals)}); } setModal({kind:'match',hs,as,playerGoals}); };

 const nav=[['harita',MapPin,'Şehir'],['meslekler',BriefcaseBusiness,'Meslekler'],['mağaza',ShoppingBag,'Mağaza'],['evler',House,'Evler'],['lig',Trophy,'Lig']];
 return <div className="app">
  <aside className="sidebar">
   <div className="brand"><div className="brand-mark"><Goal size={21}/></div><div><b>METROPOL</b><span>ŞEHİR & LIG</span></div></div>
   <nav>{nav.map(([id,Icon,label])=><button key={id} className={tab===id?'active':''} onClick={()=>setTab(id)}><Icon size={20}/><span>{label}</span>{id==='lig'&&<i>!</i>}</button>)}</nav>
   <div className="profile"><div className="avatar">KY</div><div><strong>Kaan Yılmaz</strong><small>Seviye {Math.floor(reputation/20)+1} • Oyuncu</small></div></div>
  </aside>

  <main>
   <header><div><p>PAZAR, 14:30</p><h1>{tab==='harita'?'Şehire Hoş Geldin':tab==='meslekler'?'Meslek Merkezi':tab==='mağaza'?'Şehir Marketi':tab==='evler'?'Gayrimenkul': 'Futbol Ligi'}</h1></div><div className="stats"><div><Coins size={18}/><span><small>BAKİYE</small><b>₺{money.toLocaleString('tr-TR')}</b></span></div><div><Star size={18}/><span><small>İTİBAR</small><b>{reputation}</b></span></div></div></header>
   {tab==='harita'&&<section className="view"><div className="map">
    <div className="road r1"></div><div className="road r2"></div><div className="road r3"></div>
    <div className="district d1"><span>VADI İŞ MERKEZİ</span></div><div className="district d2"><span>SAHİL MAH.</span></div><div className="district d3"><span>GECE PAZARI</span></div>
    <button className="pin pin-job" onClick={()=>setTab('meslekler')}><BriefcaseBusiness/><b>İş Bul</b><span>4 açık iş</span></button>
    <button className="pin pin-home" onClick={()=>setTab('evler')}><House/><b>Evler</b><span>{homes.length} ilan</span></button>
    <button className="pin pin-store" onClick={()=>setTab('mağaza')}><ShoppingBag/><b>Market</b><span>Açık</span></button>
    <button className="pin pin-football" onClick={()=>setTab('lig')}><Trophy/><b>Neon Arena</b><span>Maç günü</span></button>
    <div className="player"><div>KY</div><span>Kaan</span></div>
   </div><div className="city-feed"><div className="feed-head"><b>ŞEHİR DUYURULARI</b><small>Canlı</small></div><article><i className="green">İŞ</i><div><b>Akşam vardiyası başladı</b><span>Kafe ve taksi işlerinde %20 ek prim</span></div><time>12 dk</time></article><article><i className="blue">EV</i><div><b>Merkezde yeni ilan</b><span>Çırağan Stüdyo satışa çıktı</span></div><time>28 dk</time></article><article><i className="yellow">LIG</i><div><b>Neonspor - Sahilspor</b><span>Bu akşam 20:00</span></div><time>1 sa</time></article></div></section>}

   {tab==='meslekler'&&<section className="grid-page"><div className="section-title"><div><p>İŞ MERKEZİ</p><h2>Mesleklerini geliştir</h2></div></div><div className="job-grid">{jobs.map(j=>{const lv=level(j.id);const pct=((xp[j.id]||0)%100);return <article className="job-card" key={j.id}><div className="job-icon">{j.icon}</div><div className="job-info"><small>SEVİYE {lv}</small><h3>{j.name}</h3><p>{j.desc}</p><div className="xp"><span style={{width:`${pct}%`}}></span></div><small>{pct}/100 XP</small></div><div className="job-action"><b>₺{j.pay}</b><button disabled={!!activeJob} onClick={()=>{setActiveJob(j.id);setJobLeft(j.duration==='3 dk'?3:j.duration==='4 dk'?4:j.duration==='5 dk'?5:8)}}>{activeJob===j.id?`Çalışıyor ${jobLeft}s`:'İşi Al'} <ChevronRight size={16}/></button></div></article>})}</div></section>}

   {tab==='mağaza'&&<section className="grid-page"><div className="section-title"><div><p>OTOMOBİL GALERİSİ</p><h2>Yeni araçlar</h2></div></div><div className="shop-grid">{carList.map(c=>{const have=owned.includes(c.name);return <article className="shop-card" key={c.name}><div className="car-art">{c.icon}</div><small>ARAÇ</small><h3>{c.name}</h3><div className="card-bottom"><b>₺{c.price.toLocaleString('tr-TR')}</b><button disabled={have} onClick={()=>{if(money>=c.price){setMoney(m=>m-c.price);setOwned(o=>[...o,c.name])}}}>{have?'Sahipsin':'Satın Al'}</button></div></article>})}</div></section>}

   {tab==='evler'&&<section className="grid-page"><div className="section-title"><div><p>SATILIK KONUTLAR</p><h2>Yeni bir eve geç</h2></div></div><div className="home-grid">{homes.map(h=>{const have=ownedHomes.includes(h.name);return <article className="home-card" key={h.name}><div className="house-art"><span>{h.icon}</span></div><div className="home-info"><small><MapPin size={12}/>{h.area}</small><h3>{h.name}</h3><div><b>₺{h.price.toLocaleString('tr-TR')}</b><button disabled={have} onClick={()=>{if(money>=h.price){setMoney(m=>m-h.price);setOwnedHomes(o=>[...o,h.name])}else setModal({kind:'nomoney'})}}>{have?'Evime Gir':'Satın Al'}</button></div></div></article>})}</div></section>}

   {tab==='lig'&&<section className="league"><div className="league-head"><div><p>KUPA 1. LIG</p><h2>2026—27 Sezonu</h2></div><button onClick={()=>setModal({kind:'teams'})}><Users size={18}/> Takımına Katıl</button></div><div className="league-layout"><article className="standings"><div className="panel-title"><b>Puan Durumu</b><span>Oynanan 3 hafta</span></div><table><thead><tr><th>#</th><th>Takım</th><th>O</th><th>G</th><th>B</th><th>M</th><th>A</th><th>P</th></tr></thead><tbody>{standings.map((r,i)=><tr key={r.team.name} className={team?.name===r.team.name?'mine':''}><td>{i+1}</td><td><div className="teamname"><span style={{background:r.team.color,color:r.team.dark}}>{r.team.logo}</span>{r.team.name}</div></td><td>{r.w+r.d+r.l}</td><td>{r.w}</td><td>{r.d}</td><td>{r.l}</td><td>{r.gf-r.ga}</td><td><b>{r.p}</b></td></tr>)}</tbody></table></article><aside className="stats-panels"><article><div className="panel-title"><b>Gol Kralı</b><Trophy size={16}/></div>{goals.slice(0,4).map((g,i)=><div className="rank" key={g.name}><span>{i+1}</span><div><b>{g.name}</b><small>{g.team}</small></div><strong>{g.goals}</strong></div>)}</article><article><div className="panel-title"><b>Asist Kralı</b><Activity size={16}/></div>{assists.map((a,i)=><div className="rank" key={a.name}><span>{i+1}</span><div><b>{a.name}</b><small>{a.team}</small></div><strong>{a.assists}</strong></div>)}</article></aside></div><div className="match-strip"><div className="fixture-title"><span>SON HAFTANIN MAÇLARI</span>{team&&<button onClick={playMatch}><Shirt size={16}/> Maça Çık</button>}</div>{matches.map((m,i)=><div className="match" key={i}><span>{m.h}</span><b>{m.hs} <em>–</em> {m.as}</b><span>{m.a}</span><small>{m.status}</small></div>)}</div></section>}
  </main>

  {modal&&<div className="overlay" onClick={()=>setModal(null)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setModal(null)}><X/></button>{modal.kind==='teams'?<><p>YENİ TAKIM SEÇ</p><h2>Lig kariyerine başla</h2><div className="team-select">{teams.map(t=><button key={t.name} onClick={()=>{setTeam(t);setModal(null)}} className={team?.name===t.name?'selected':''}><span style={{background:t.color,color:t.dark}}>{t.logo}</span><div><b>{t.name}</b><small>{t.short} • 1. Lig</small></div><ChevronRight/></button>)}</div></>:modal.kind==='match'?<><div className="match-result"><Trophy/><p>MAÇ SONUCU</p><h2>{team?.name||'Neonspor'} {modal.hs} - {modal.as} {teams[(teams.findIndex(t=>t.name===team?.name)+1)%teams.length].name}</h2><div><span><Goal/> {modal.playerGoals} gol</span><span><Coins/> 200+ para</span><span><Star/> itibar kazandın</span></div></div></>:<><h2>Yeterli paran yok</h2><p>Bu evi almak için biraz daha çalışmalısın.</p></>}</div></div>}
 </div>
}
createRoot(document.getElementById('root')).render(<App/>);
