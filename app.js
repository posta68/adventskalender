(() => {
  "use strict";
  const cfg = window.ADVENT;
  const $ = id => document.getElementById(id);
  const calendar = $("calendar"), notice = $("notice");
  const allDays = Array.from({length:24}, (_,i) => i+1);
  const order = Array.isArray(cfg.order) && cfg.order.length === 24 && new Set(cfg.order).size === 24 && cfg.order.every(n=>allDays.includes(n)) ? cfg.order : allDays;
  const local = location.protocol === "file:" || ["localhost","127.0.0.1","[::1]"].includes(location.hostname);
  const preview = local && new URLSearchParams(location.search).get("preview") === "1";
  const formatter = new Intl.DateTimeFormat("de-DE", {timeZone:cfg.timeZone, year:"numeric", month:"numeric", day:"numeric"});
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const storageKey = `advent:${location.pathname}:${cfg.year}:${preview ? "preview" : "live"}`;
  let remembered = new Set();
  try { const values = JSON.parse(sessionStorage.getItem(storageKey) || "[]"); if(Array.isArray(values)) remembered = new Set(values.filter(n=>allDays.includes(n))); } catch (_) {}
  const save = () => { try { sessionStorage.setItem(storageKey,JSON.stringify([...remembered])); } catch (_) {} };
  const nowDay = (now = new Date()) => {
    if (preview) return 24;
    const p = Object.fromEntries(formatter.formatToParts(now).filter(x=>x.type!=="literal").map(x=>[x.type,Number(x.value)]));
    if (p.year < cfg.year || (p.year === cfg.year && p.month < 12)) return 0;
    if (p.year > cfg.year) return 24;
    return Math.min(p.day,24);
  };
  const safeURL = value => {
    if (typeof value !== "string" || !value.trim()) return null;
    try { const url = new URL(value,location.href); return ["http:","https:"].includes(url.protocol) || (local && url.protocol === "file:" && location.protocol === "file:") ? url.href : null; } catch (_) { return null; }
  };
  const make = (tag, cls, text) => {const e=document.createElement(tag); if(cls)e.className=cls; if(text)e.textContent=text; return e;};
  $("year").textContent = `DEZEMBER ${cfg.year}${preview ? " · VORSCHAU" : ""}`;
  $("title").textContent = cfg.title;
  document.title = cfg.title;
  $("subtitle").textContent = cfg.subtitle;
  const bg = safeURL(cfg.background);
  if(bg) document.body.style.setProperty("--scene",`url(${JSON.stringify(bg)})`);
  const tiles = new Map();
  let pending = null;
  const cancel = () => { if(pending !== null) clearTimeout(pending); pending=null; };
  function flip(t, open, focus = false) {
    t.open=open;
    t.door.classList.toggle("open",open);
    t.front.tabIndex=open?-1:0;
    t.front.setAttribute("aria-hidden", String(open));
    t.back.inert=!open;
    t.back.setAttribute("aria-hidden",String(!open));
    if(open) remembered.add(t.day); else remembered.delete(t.day);
    save();
    if(focus) (open ? (t.link || t.close) : t.front).focus({preventScroll:true});
  }
  function openDoor(t) {
    if(t.day > nowDay()) { notice.textContent=`Türchen ${t.day} öffnet sich erst am ${t.day}. Dezember ${cfg.year}.`; return; }
    cancel();
    flip(t,true,true);
    notice.textContent=`Türchen ${t.day} geöffnet.${t.link && cfg.autoOpen ? " Die Überraschung öffnet sich gleich." : ""}`;
    if(t.link && cfg.autoOpen) {
      pending=setTimeout(()=>{pending=null; if(t.open && t.day<=nowDay()) location.assign(t.link.href);},reduced.matches?0:680);
    }
  }
  for(const day of order) {
    const content=cfg.days[day] || {};
    const door=make("article","door"), rotator=make("div","rotator");
    const front=make("button","face front"), num=make("span","number",String(day)), status=make("span","door-status");
    front.type="button"; front.append(num,status);
    const back=make("div","face back");
    const close=make("button","close","×"); close.type="button"; close.setAttribute("aria-label",`Türchen ${day} schließen`);
    const heading=make("h2",null,content.title || `Türchen ${day}`);
    const url=safeURL(content.url);
    const message=make("p",null,content.text || (!url && !content.title ? "Noch keine Überraschung hinterlegt." : ""));
    back.append(close,heading,message);
    let link=null;
    if(url){link=make("a",null,"Überraschung öffnen");link.href=url;back.append(link);}
    rotator.append(front,back);door.append(rotator);calendar.append(door);
    const tile={day,door,front,back,close,link,status,open:false}; tiles.set(day,tile);
    front.addEventListener("click",()=>openDoor(tile));
    close.addEventListener("click",()=>{cancel();flip(tile,false,true);notice.textContent=`Türchen ${day} geschlossen.`;});
    if(link) link.addEventListener("click",e=>{cancel();if(day>nowDay()){e.preventDefault();flip(tile,false,true);notice.textContent="Dieses Türchen ist noch gesperrt.";}});
    flip(tile,remembered.has(day)&&day<=nowDay());
  }
  function refresh(){
    const unlocked=nowDay();
    $("progress").textContent=`${unlocked} von 24 Türchen freigeschaltet`;
    for(const t of tiles.values()){
      const available=t.day<=unlocked;
      if(!available && t.open) {cancel();flip(t,false);}
      t.door.classList.toggle("available",available);
      t.door.classList.toggle("locked",!available);
      t.status.textContent=available?"✦ ÖFFNEN":"AB " + t.day + ". DEZ.";
      t.front.setAttribute("aria-label",`Türchen ${t.day}, ${available?"freigeschaltet":"gesperrt bis "+t.day+". Dezember"}`);
    }
  }
  refresh();
  setInterval(refresh,1000);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)refresh();});
  window.addEventListener("pageshow",refresh);
  window.addEventListener("pagehide",cancel);
})();
