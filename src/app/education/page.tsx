"use client";
import { useState } from "react";
import { GraduationCap, BookOpen, Laptop, Flag, MapPin, CalendarDays, ChartNoAxesColumnIncreasing, Rocket, Code2, Trophy } from "lucide-react";
import s from "./education.module.css";
const stages = [
 { title:"10th", subtitle:"Secondary Education", years:"Completed 2022", heading:"Secondary Education", institution:"Sri Chaitanya Techno School", status:"Completed", metric:"GPA", score:"9.8 / 10", focus:["Mathematics","Science","Foundations"], icon:GraduationCap },
 { title:"Intermediate", subtitle:"MPC", years:"2022 – 2024", heading:"Mathematics, Physics & Chemistry", institution:"Sri Chaitanya Junior Kalasala", status:"Completed", metric:"Marks", score:"922 / 1000", focus:["Mathematics","Physics","Chemistry"], icon:BookOpen },
 { title:"B.Tech – CSE", subtitle:"KL University Hyderabad", years:"2024 – 2028", heading:"Computer Science & Engineering", institution:"KL University Hyderabad (KLH), Aziz Nagar", status:"Third-Year Undergraduate", metric:"CGPA", score:"9.71 / 10", focus:["Generative AI","AI / ML","Databases","Web Development"], icon:Laptop }
];
const milestones = [
 { title:"Technical Exploration", text:"Built a foundation in programming, web and data technologies.", icon:Rocket },
 { title:"Applying & Building", text:"Developed academic projects and real-world software solutions.", icon:Code2 },
 { title:"Competitions & Hackathons", text:"Participated in hackathons and collaborative technical challenges.", icon:Trophy },
 { title:"Research & Learning", text:"Co-authored a conference paper accepted for presentation.", icon:BookOpen }
];
export default function EducationPage(){
 const [selected,setSelected]=useState(2); const stage=stages[selected];
 return <section className={s.page}>
 <header className={s.hero}><div className={s.campus} aria-hidden="true"/><div className={s.intro}><div className={s.eyebrow}>Education &amp; Journey
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={s.eyebrowStar}>
            <path d="M12 2 L13.5 9.5 L21 12 L13.5 14.5 L12 22 L10.5 14.5 L3 12 L10.5 9.5 Z" />
          </svg>
        </div><h1>My Academic<br/><em>Journey.</em></h1><p>A journey of continuous learning, growth<br className={s.desktop}/> and real-world problem solving.</p></div></header>
 <div className={s.timeline} aria-label="Academic timeline">
 <svg className={s.curve} viewBox="0 0 1200 110" preserveAspectRatio="none" aria-hidden="true"><path d="M0 90 C130 20 220 85 330 68 S470 25 600 54 S750 78 850 49" fill="none" stroke="currentColor" strokeWidth="2.5"/><path d="M850 49 C1000 90 1040 35 1200 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="7 6"/></svg>
 {stages.map((item,i)=><button key={item.title} type="button" className={`${s.stage} ${selected===i?s.active:""}`} aria-pressed={selected===i} onPointerEnter={e=>{if(e.pointerType==="mouse")setSelected(i)}} onFocus={()=>setSelected(i)} onClick={()=>setSelected(i)}><span className={s.stageIcon}><item.icon size={32}/></span><span className={s.stageText}><strong>{item.title}</strong><small>{item.subtitle}</small><span className={s.years}>{item.years}</span></span><span className={s.dot}/></button>)}
 <div className={s.future}><Flag size={30}/><em>Beyond<br/>Graduation</em></div></div>
 <div className={s.lower}><article className={s.detail} key={selected} aria-live="polite"><h2>{selected===2?"B.Tech in":stage.title}<br/><em>{stage.heading}</em></h2><div className={s.meta}><span><MapPin size={20}/>{stage.institution}</span><span><CalendarDays size={20}/>{stage.years}</span></div><div className={s.stats}><div><GraduationCap size={34}/><span><small>Current Status</small><strong>{stage.status}</strong></span></div><div><ChartNoAxesColumnIncreasing size={32}/><span><small>{stage.metric}</small><strong>{stage.score}</strong></span></div></div><h3>Academic Focus</h3><div className={s.tags}>{stage.focus.map(f=><span key={f}>{f}</span>)}</div></article>
 <aside className={s.milestones}><h2>Key Milestones in <em>My Journey</em></h2><div className={s.list}>{milestones.map(m=><div className={s.milestone} key={m.title}><span className={s.mIcon}><m.icon size={30}/></span><div><h3>{m.title}</h3><p>{m.text}</p></div></div>)}</div></aside></div>
 <svg className={s.waves} viewBox="0 0 1400 140" preserveAspectRatio="none" aria-hidden="true">{Array.from({length:16},(_,i)=><path key={i} d={`M0 ${30+i*5} Q190 ${150+i*2} 390 130 T850 120 T1400 ${5+i*5}`} fill="none" stroke="currentColor" strokeWidth=".7" opacity={.15+i*.025}/>)}</svg>
 </section>
}
