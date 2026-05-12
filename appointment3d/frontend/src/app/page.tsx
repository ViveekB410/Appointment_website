"use client";
import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CalendarCheck, Search, User, Star, CreditCard, LogOut } from "lucide-react";
import { categories, suggestions, providers, initialAppointments, Status } from "@/lib/data";
const Scene3D = dynamic(()=>import("@/components/Scene3D"),{ssr:false});

type Review={name:string; provider:string; rating:number; text:string};
const api = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export default function Home(){
 const [logged,setLogged]=useState(false);
 const [loginOpen,setLoginOpen]=useState(false);
 const [query,setQuery]=useState("");
 const [cat,setCat]=useState("All");
 const [selected,setSelected]=useState<any>(null);
 const [appointments,setAppointments]=useState(initialAppointments);
 const [reviews,setReviews]=useState<Review[]>([
  {name:"Aniket",provider:"Glow Studio 1",rating:5,text:"Premium experience. Token was generated instantly."},
  {name:"Sneha",provider:"Dr. Asha Sharma 1",rating:5,text:"Simple online booking with clean status tracking."},
  {name:"Rohan",provider:"NovaTech HR 1",rating:4,text:"Instant appointment with prepayment saved time."}
 ]);
 const user={name:"Vivek Borkar",email:"vivekborkar4104@gmail.com",dob:"10 Aug 2005",mobile:"+91 98765 43210",photo:"VB"};
 const list=useMemo(()=>providers.filter(p=>(cat==="All"||p.category===cat)&&(p.name.toLowerCase().includes(query.toLowerCase())||p.category.toLowerCase().includes(query.toLowerCase())||p.city.toLowerCase().includes(query.toLowerCase()))),[query,cat]);
 const createAppointment=(data:any)=>{
   const token=`TOK-${Date.now().toString().slice(-7)}`;
   const now=new Date();
   const item={id:`A-${appointments.length+1001}`,token,category:selected.category,provider:selected.name,date:now.toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"}),time:now.toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"}),status:data.instant?"pending":"created" as Status};
   setAppointments([item,...appointments]); setSelected(null); alert(`Appointment submitted. Your token is ${token}`);
 };
 return <main className="app-bg">
  <nav className="nav glass"><b style={{fontSize:24}}>AppointX<span style={{color:'#ff4ecd'}}>3D</span></b><div className="navlinks"><a href="#home">Home</a><a href="#categories">Categories</a><a href="#testimonials">Testimonials</a><a href="#history">History</a></div>{logged?<button className="btn secondary" onClick={()=>setLogged(false)}><LogOut size={16}/> Logout</button>:<button className="btn" onClick={()=>setLoginOpen(true)}>Login</button>}</nav>
  <section id="home" className="layout grid two" style={{alignItems:"center",paddingTop:60}}><motion.div initial={{opacity:0,y:35}} animate={{opacity:1,y:0}} transition={{duration:.8}}><span className="badge">3D appointment booking platform</span><h1 className="hero-title">Book any appointment with premium token system.</h1><p className="muted" style={{fontSize:18,maxWidth:650}}>For doctors, hair salons, companies, dentists, spas, banks, legal offices and more. Login, select category, choose provider, generate token, track status and review your experience.</p><div className="pill-row">{suggestions.slice(0,8).map(s=><span className="badge" key={s}>{s}</span>)}</div><br/><button className="btn" onClick={()=> logged ? document.getElementById('categories')?.scrollIntoView({behavior:'smooth'}) : setLoginOpen(true)}><CalendarCheck size={18}/> Create Appointment</button></motion.div><div className="glass card shine floating"><Scene3D/></div></section>
  {logged && <section className="layout"><div className="glass card grid two"><div style={{display:'flex',gap:16,alignItems:'center'}}><div className="avatar">{user.photo}</div><div><h2 style={{margin:0}}>{user.name}</h2><p className="muted">{user.email} • DOB: {user.dob} • {user.mobile}</p></div></div><div className="grid three"><Stat label="Created" value={appointments.filter(a=>a.status==='created').length}/><Stat label="Pending" value={appointments.filter(a=>a.status==='pending').length}/><Stat label="Completed" value={appointments.filter(a=>a.status==='done').length}/></div></div></section>}
  <section id="categories" className="layout"><h2 className="section-title">Find appointment category</h2><div className="searchbar"><div style={{position:'relative'}}><Search style={{position:'absolute',left:14,top:13}} size={20}/><input style={{paddingLeft:44}} placeholder="Search doctor, salon, company, city..." value={query} onChange={e=>setQuery(e.target.value)}/></div><select value={cat} onChange={e=>setCat(e.target.value)}><option>All</option>{categories.map(c=><option key={c}>{c}</option>)}</select></div><div className="grid four" style={{marginTop:20}}>{list.map(p=><motion.div whileHover={{rotateX:5,rotateY:-5,scale:1.03}} className="glass card" key={p.id}><div className="provider-img">{p.emoji}</div><h3>{p.name}</h3><p className="muted">{p.category} • {p.city}</p><p><span className="stars">★★★★★</span> {p.rating} ({p.reviews})</p><p className="badge">Instant fee ₹{p.fee}</p><br/><button className="btn" onClick={()=> logged?setSelected(p):setLoginOpen(true)}>Create Appointment</button></motion.div>)}</div></section>
  <section id="history" className="layout"><h2 className="section-title">Appointment history</h2><div className="glass card" style={{overflowX:'auto'}}><table><thead><tr><th>Token</th><th>Category</th><th>Provider</th><th>Date</th><th>Time</th><th>Status</th><th>Update</th></tr></thead><tbody>{appointments.map(a=><tr key={a.id}><td>{a.token}</td><td>{a.category}</td><td>{a.provider}</td><td>{a.date}</td><td>{a.time}</td><td><span className={`badge ${a.status}`}>{a.status}</span></td><td><select value={a.status} onChange={e=>setAppointments(appointments.map(x=>x.id===a.id?{...x,status:e.target.value as Status}:x))}><option>created</option><option>pending</option><option>done</option></select></td></tr>)}</tbody></table></div></section>
  <section className="layout"><h2 className="section-title">Add feedback</h2><ReviewForm providers={providers} onAdd={r=>setReviews([r,...reviews])}/></section>
  <section id="testimonials" className="layout"><h2 className="section-title">Testimonials</h2><div className="grid three">{reviews.map((r,i)=><div className="glass card" key={i}><p className="stars">{"★".repeat(r.rating)}{"☆".repeat(5-r.rating)}</p><h3>{r.provider}</h3><p>{r.text}</p><p className="muted">— {r.name}</p></div>)}</div></section>
  <footer className="layout muted">API expected at {api}. Built with Next.js, TypeScript, FastAPI and MongoDB.</footer>
  {loginOpen&&<LoginModal onClose={()=>setLoginOpen(false)} onLogin={()=>{setLogged(true);setLoginOpen(false)}}/>}
  {selected&&<AppointmentModal provider={selected} onClose={()=>setSelected(null)} onSubmit={createAppointment}/>} 
 </main>
}
function Stat({label,value}:{label:string;value:number}){return <div className="glass card"><b style={{fontSize:30}}>{value}</b><p className="muted">{label}</p></div>}
function LoginModal({onClose,onLogin}:{onClose:()=>void;onLogin:()=>void}){return <div className="modal"><div className="glass modalbox"><h2>Login</h2><input placeholder="Email" defaultValue="vivekborkar4104@gmail.com"/><br/><br/><input placeholder="Password" type="password" defaultValue="123456"/><br/><br/><button className="btn" onClick={onLogin}>Login</button> <button className="btn secondary" onClick={onClose}>Close</button><p className="muted">Demo login accepts any details.</p></div></div>}
function AppointmentModal({provider,onClose,onSubmit}:{provider:any;onClose:()=>void;onSubmit:(d:any)=>void}){const [instant,setInstant]=useState(false); return <div className="modal"><div className="glass modalbox"><h2>Create appointment</h2><p className="muted">{provider.name} • {provider.category}</p><input placeholder="Full name"/><br/><br/><input placeholder="Mobile number"/><br/><br/><input placeholder="Email"/><br/><br/><select defaultValue={provider.category}><option>{provider.category}</option></select><br/><br/><label><input style={{width:'auto'}} type="checkbox" checked={instant} onChange={e=>setInstant(e.target.checked)}/> Instant appointment using prepayment ₹{provider.fee}</label>{instant&&<p className="badge"><CreditCard size={14}/> Payment demo enabled</p>}<br/><br/><button className="btn" onClick={()=>onSubmit({instant})}>Submit Request</button> <button className="btn secondary" onClick={onClose}>Cancel</button></div></div>}
function ReviewForm({providers,onAdd}:{providers:any[];onAdd:(r:Review)=>void}){const [name,setName]=useState('');const [provider,setProvider]=useState(providers[0].name);const [rating,setRating]=useState(5);const [text,setText]=useState('');return <div className="glass card grid two"><div className="grid"><input placeholder="Your name" value={name} onChange={e=>setName(e.target.value)}/><select value={provider} onChange={e=>setProvider(e.target.value)}>{providers.slice(0,25).map(p=><option key={p.id}>{p.name}</option>)}</select><select value={rating} onChange={e=>setRating(Number(e.target.value))}>{[5,4,3,2,1].map(n=><option key={n}>{n}</option>)}</select></div><div className="grid"><textarea placeholder="Write feedback" value={text} onChange={e=>setText(e.target.value)}/><button className="btn" onClick={()=>{if(name&&text){onAdd({name,provider,rating,text});setName('');setText('')}}}>Submit Review</button></div></div>}
