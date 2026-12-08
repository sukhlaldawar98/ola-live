import React, { useEffect, useState } from "react";
import { Link, Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db, firebaseReady } from "./firebase";
import { Video, Coins, Radio, ShieldCheck, UserRound, LogOut, Gift, Heart, MessageCircle, Settings, LockKeyhole } from "lucide-react";

function Shell({user, children}) {
  return <div className="app-shell">
    <header className="topbar"><Link className="brand" to="/"><span className="brand-mark">O</span> Ola <b>Live</b></Link>
      <nav><a href="#features">Features</a><a href="#safety">Safety</a>{user ? <button className="small-btn" onClick={()=>signOut(auth)}><LogOut size={16}/> Logout</button> : <Link className="small-btn" to="/login">Login</Link>}</nav>
    </header>{children}
    <footer>© {new Date().getFullYear()} Ola Live · 18+ only · Be kind. Stay safe.</footer>
  </div>;
}

function Home({user, profile}) {
  return <Shell user={user}><main>
    <section className="hero">
      <div className="eyebrow"><span className="pulse"/> YOUR WORLD. YOUR CONNECTION.</div>
      <h1>Meet people.<br/><em>Make moments.</em></h1>
      <p>Video chat, live rooms and virtual gifts — in one friendly community.</p>
      <div className="hero-actions">{user ? <Link className="primary" to="/dashboard">Open dashboard</Link> : <Link className="primary" to="/login">Get started <span>→</span></Link>}<a className="secondary" href="#features">Explore features</a></div>
      <div className="hero-note"><ShieldCheck size={16}/> Adults only · Consent-first · Safety tools</div>
      <div className="orb orb-one"/><div className="orb orb-two"/>
    </section>
    <section id="features" className="features">
      <div className="section-head"><span className="eyebrow">ALL IN ONE PLACE</span><h2>One app. More ways to connect.</h2></div>
      <div className="feature-grid">
        <Feature icon={<Video/>} title="Video Chat" text="A simple place to start a one-to-one video conversation."/>
        <Feature icon={<Coins/>} title="Coins & Gifts" text="Preview a virtual coin wallet. Purchases are not enabled in this MVP."/>
        <Feature icon={<Radio/>} title="Live Rooms" text="Discover the live-streaming experience as the next build module."/>
      </div>
    </section>
    <section id="safety" className="safety"><ShieldCheck size={28}/><div><h3>Safety comes first</h3><p>Ola Live is designed for adults aged 18+. Never share private information. End a call, block or report anyone who makes you uncomfortable.</p></div></section>
  </main></Shell>;
}
function Feature({icon,title,text}) { return <article className="feature-card"><div className="feature-icon">{icon}</div><h3>{title}</h3><p>{text}</p></article>; }

function Login({onUser}) {
  const [mode,setMode]=useState("signup"), [email,setEmail]=useState(""), [password,setPassword]=useState(""), [name,setName]=useState(""), [adult,setAdult]=useState(false), [busy,setBusy]=useState(false), [err,setErr]=useState("");
  const nav=useNavigate();
  async function submit(e) {
    e.preventDefault(); setErr("");
    if (!firebaseReady) return setErr("Firebase is not configured yet. Follow SETUP.md first.");
    if (!adult) return setErr("You must confirm that you are 18 or older.");
    if (password.length < 6) return setErr("Password must contain at least 6 characters.");
    setBusy(true);
    try {
      const cred = mode==="signup" ? await createUserWithEmailAndPassword(auth,email,password) : await signInWithEmailAndPassword(auth,email,password);
      if(mode==="signup") await setDoc(doc(db,"users",cred.user.uid),{displayName:name.trim(),email,ageConfirmed:true,coins:100,role:"user",status:"active",createdAt:serverTimestamp()});
      nav("/dashboard");
    } catch(e) { setErr(e.message); } finally { setBusy(false); }
  }
  return <Shell><main className="auth-wrap"><form className="auth-card" onSubmit={submit}>
    <div className="feature-icon"><LockKeyhole/></div><span className="eyebrow">WELCOME TO OLA LIVE</span><h2>{mode==="signup"?"Create your account":"Welcome back"}</h2>
    {mode==="signup"&&<input placeholder="Display name" value={name} onChange={e=>setName(e.target.value)} required/>}
    <input type="email" placeholder="Email address" value={email} onChange={e=>setEmail(e.target.value)} required/>
    <input type="password" placeholder="Password (minimum 6 characters)" value={password} onChange={e=>setPassword(e.target.value)} required/>
    <label className="check"><input type="checkbox" checked={adult} onChange={e=>setAdult(e.target.checked)}/> I confirm that I am 18 years or older and agree to the Terms and Privacy Policy.</label>
    {err&&<p className="error">{err}</p>}<button className="primary full" disabled={busy}>{busy?"Please wait…":mode==="signup"?"Create account":"Login"}</button>
    <p className="switch">{mode==="signup"?"Already registered?":"New to Ola Live?"} <button type="button" onClick={()=>setMode(mode==="signup"?"login":"signup")}>{mode==="signup"?"Login":"Create account"}</button></p>
  </form></main></Shell>;
}

function Dashboard({user}) {
  const [profile,setProfile]=useState(null), [notice,setNotice]=useState("");
  useEffect(()=>{ if(user&&db) getDoc(doc(db,"users",user.uid)).then(s=>setProfile(s.exists()?s.data():null)); },[user]);
  async function demoGift() {
    if(!db||!profile) return;
    if((profile.coins||0)<10) return setNotice("Not enough demo coins.");
    setProfile(p=>({...p,coins:(p.coins||0)-10})); setNotice("Demo gift sent in this session only. No wallet record or real money was changed.");
  }
  return <Shell user={user}><main className="dashboard">
    <div className="dash-heading"><div><span className="eyebrow">YOUR SPACE</span><h1>Hello, {profile?.displayName||user.email?.split("@")[0]||"there"} 👋</h1><p>Welcome to your Ola Live dashboard.</p></div><div className="wallet"><Coins/><div><small>Demo coin balance</small><strong>{profile?.coins??"—"}</strong></div></div></div>
    <div className="dash-grid">
      <article className="dash-card"><Video/><h3>Random Video Chat</h3><p>Video matching is not connected in this starter build. It will be enabled after signaling and moderation setup.</p><button className="secondary disabled" disabled>Coming in next build</button></article>
      <article className="dash-card"><Radio/><h3>Live Streaming</h3><p>Live broadcast needs a streaming provider, host controls and live moderation.</p><button className="secondary disabled" disabled>Coming in next build</button></article>
      <article className="dash-card"><Gift/><h3>Send a demo gift</h3><p>Try the sample wallet using free test coins. This does not process payments.</p><button className="primary" onClick={demoGift}>Send 10-coin gift</button></article>
    </div>
    {notice&&<p className="notice">{notice}</p>}
    <div className="safety"><ShieldCheck/><div><h3>Community safety</h3><p>Do not share your address, financial details or OTP. If a user behaves inappropriately, end the interaction and report them. Admin moderation and report storage must be completed before public launch.</p></div></div>
  </main></Shell>;
}

export default function App() {
  const [user,setUser]=useState(null), [loaded,setLoaded]=useState(false);
  useEffect(()=>{ if(!auth){setLoaded(true);return;} return onAuthStateChanged(auth,u=>{setUser(u);setLoaded(true);}); },[]);
  if(!loaded) return <div className="loading">Ola Live…</div>;
  return <Routes><Route path="/" element={<Home user={user}/>}/><Route path="/login" element={user?<Navigate to="/dashboard"/>:<Login/>}/><Route path="/dashboard" element={user?<Dashboard user={user}/>:<Navigate to="/login"/>}/><Route path="*" element={<Navigate to="/"/>}/></Routes>;
}
