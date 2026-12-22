"use client";
import {useEffect,useRef,useState} from "react";
// code: [name, description, play, pause, language, error]
const T={
"pt-BR":["Português (Brasil)","Feche os olhos e ouça o som do dinheiro sem fim.","Tocar","Pausar","Idioma","Não foi possível tocar. Tente de novo."],
"en-US":["English (US)","Close your eyes and listen to the sound of endless money.","Play","Pause","Language","Couldn’t play. Please try again."],
"es-MX":["Español (México)","Cierra los ojos y escucha el sonido del dinero sin fin.","Reproducir","Pausar","Idioma","No se pudo reproducir. Inténtalo de nuevo."],
"ja-JP":["日本語","目を閉じて、終わりのないお金の音を聞いてください。","再生","一時停止","言語","再生できません。もう一度お試しください。"],
"de-DE":["Deutsch","Sluit je ogen en luister naar het geluid van eindeloos geld.","Abspielen","Pause","Sprache","Wiedergabe fehlgeschlagen. Bitte erneut versuchen."]};
const F={
"pt-BR":<><path fill="#229e45" d="M0 0h30v20H0z"/><path fill="#f8df00" d="M15 2 28 10 15 18 2 10z"/><circle cx="15" cy="10" r="4.5" fill="#1d3b8b"/></>,
"en-US":<><path fill="#fff" d="M0 0h30v20H0z"/><path stroke="#b22234" strokeWidth="2.2" d="M0 1h30M0 5.5h30M0 10h30M0 14.5h30M0 19h30"/><path fill="#3c3b6e" d="M0 0h14v11H0z"/></>,
"es-MX":<><path fill="#fff" d="M0 0h30v20H0z"/><path fill="#006847" d="M0 0h10v20H0z"/><path fill="#ce1126" d="M20 0h10v20H20z"/><circle cx="15" cy="10" r="2.8" fill="#8c6a32"/></>,
"ja-JP":<><path fill="#fff" d="M0 0h30v20H0z"/><circle cx="15" cy="10" r="6" fill="#bc002d"/></>,
"de-DE":<><path d="M0 0h30v20H0z"/><path fill="#d00" d="M0 6.7h30V20H0z"/><path fill="#fc0" d="M0 13.3h30V20H0z"/></>};
const Flag=({c})=><svg viewBox="0 0 30 20" width="30" height="20" aria-hidden="true">{F[c]}</svg>;

export default function Page(){
  const audio=useRef(null);
  const [lang,setLang]=useState("en-US"),[open,setOpen]=useState(false),[on,setOn]=useState(false),[err,setErr]=useState(false),[ready,setReady]=useState(false);
  const t=T[lang];
  const pick=c=>{setLang(c);setOpen(false);document.documentElement.lang=c;try{localStorage.setItem("lang",c)}catch{}};
  const play=()=>audio.current.play().then(()=>setErr(false),()=>setErr(true));
  useEffect(()=>{
    // load the whole track into memory: no streaming, so no stalls while looping or locked
    fetch("/therapy.mp3").then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>URL.createObjectURL(b),()=>"/therapy.mp3").then(u=>{if(audio.current){audio.current.src=u;setReady(true)}});
    let s;try{s=localStorage.getItem("lang")}catch{}
    const c=T[s]?s:Object.keys(T).find(k=>k.slice(0,2)===navigator.language.slice(0,2));
    if(c)pick(c);
    if("mediaSession" in navigator){
      navigator.mediaSession.metadata=new MediaMetadata({title:"Therapy",artist:"Therapy",artwork:[{src:"/icons/512.png",sizes:"512x512",type:"image/png"}]});
      navigator.mediaSession.setActionHandler("play",play);
      navigator.mediaSession.setActionHandler("pause",()=>audio.current.pause());
    }
    if("serviceWorker" in navigator&&process.env.NODE_ENV==="production"){
      navigator.serviceWorker.register("/sw.js");
      // cache what loaded before the worker took control (fonts, scripts)
      navigator.serviceWorker.ready.then(async()=>{const c=await caches.open("therapy-v2");
        for(const {name} of performance.getEntriesByType("resource"))if(name.startsWith(location.origin+"/_next/"))c.add(name).catch(()=>{})});
    }
  },[]);
  return <main className={on?"on":""}>
    <div className="stars"/><div className="stars two"/>
    <nav>
      <button className="flag" onClick={()=>setOpen(!open)} aria-expanded={open} aria-label={t[4]}><Flag c={lang}/></button>
      {open&&<ul>{Object.keys(T).map(c=><li key={c}><button lang={c} aria-current={c===lang} onClick={()=>pick(c)}><Flag c={c}/>{T[c][0]}</button></li>)}</ul>}
    </nav>
    <header><h1>Therapy</h1><p>{t[1]}</p></header>
    <div className="orbit">
      <i/><i/>
      <button className="play" disabled={!ready} aria-busy={!ready} aria-label={on?t[3]:t[2]} onClick={()=>on?audio.current.pause():play()}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={on?"M7 5h3.5v14H7zM13.500 5H17v14h-3.500z":"M8 5l12 7-12 7z"}/></svg>
      </button>
    </div>
    <p role="alert">{err?t[5]:""}</p>
    <audio ref={audio} loop preload="auto" onPlay={()=>setOn(true)} onPause={()=>setOn(false)}/>
  </main>
}
