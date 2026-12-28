import{f as Q,i as H,J as Z,M as ee,a as te,u as R,j as e,m as g,A as P,r as F,H as re,F as ie}from"./footer.ypmBbdPt.js";import{r as l}from"./index.Aybnhu_z.js";import{u as b,a as T}from"./use-transform.B7vn_YDI.js";import{s as oe}from"./supabase.BrTv8yzw.js";import{C as ae}from"./CallToAction.yBBnLDGG.js";function ne(t,a,i={}){const s=t.get();let r=null,u=s,n;const h=typeof s=="string"?s.replace(/[\d.-]/g,""):void 0,x=()=>{r&&(r.stop(),r=null),t.animation=void 0},v=()=>{const p=X(t.get()),c=X(u);if(p===c){x();return}const d=r?r.getGeneratorVelocity():t.getVelocity();x(),r=new Z({keyframes:[p,c],velocity:d,type:"spring",restDelta:.001,restSpeed:.01,...i,onUpdate:n})},m=()=>{v(),t.animation=r??void 0,t.events.animationStart?.notify(),r?.then(()=>{t.animation=void 0,t.events.animationComplete?.notify()})};if(t.attach((p,c)=>{u=p,n=d=>c(Y(d,h)),Q.postRender(m)},x),H(a)){let p=i.skipInitialAnimation===!0;const c=a.on("change",w=>{p?(p=!1,t.jump(Y(w,h),!1)):t.set(Y(w,h))}),d=t.on("destroy",c);return()=>{c(),d()}}return x}function Y(t,a){return a?t+a:t}function X(t){return typeof t=="number"?t:parseFloat(t)}function se(t,a,i){l.useInsertionEffect(()=>t.on(a,i),[t,a,i])}function le(t,a={}){const{isStatic:i}=l.useContext(ee),s=()=>H(t)?t.get():t;if(i)return b(s);const r=T(s());return l.useInsertionEffect(()=>ne(r,t,a),[r,JSON.stringify(a)]),r}function N(t,a={}){return le(t,{type:"spring",...a})}const ce={some:0,all:1};function de(t,a,{root:i,margin:s,amount:r="some"}={}){const u=te(t),n=new WeakMap,h=v=>{v.forEach(m=>{const p=n.get(m.target);if(m.isIntersecting!==!!p)if(m.isIntersecting){const c=a(m.target,m);typeof c=="function"?n.set(m.target,c):x.unobserve(m.target)}else typeof p=="function"&&(p(m),n.delete(m.target))})},x=new IntersectionObserver(h,{root:i,rootMargin:s,threshold:typeof r=="number"?r:ce[r]});return u.forEach(v=>x.observe(v)),()=>x.disconnect()}function me(t,{root:a,margin:i,amount:s,once:r=!1,initial:u=!1}={}){const[n,h]=l.useState(u);return l.useEffect(()=>{if(!t.current||r&&n)return;const x=()=>(h(!0),r?void 0:()=>h(!1)),v={root:a&&a.current||void 0,margin:i,amount:s};return de(t.current,x,v)},[a,t,i,r,s]),n}const pe=({scrollVelocity:t=0})=>{const a=l.useRef(null),{scrollYProgress:i}=R({target:a,offset:["start start","end start"]}),s={stiffness:Math.max(40,120-t*18),damping:Math.min(30,18+t*3)},r=N(b(i,[0,1],["0vh","35vh"]),s),u=N(b(i,[0,.5,1],[1,.5,0]),s),n=N(b(i,[0,1],[1,.92]),s),h=N(b(i,[0,1],["0vh","20vh"]),s),x=N(b(i,[0,1],["0vh","12vh"]),s),v=N(b(i,[0,1],["0vh","8vh"]),s);return e.jsxs("section",{ref:a,className:"hero",children:[e.jsx(g.div,{className:"hero-container",style:{y:r,opacity:u,scale:n},children:e.jsxs("div",{className:"hero-content",children:[e.jsxs(g.h1,{className:"hero-title",style:{y:h},initial:{opacity:0,y:40},animate:{opacity:1,y:0},transition:{duration:1,delay:.1,ease:[.22,1,.36,1]},children:[e.jsx("span",{className:"hero-line-1",children:"WINK"})," ",e.jsx("br",{}),e.jsx("span",{className:"hero-line-2",children:"THE FUTURE OF"})," ",e.jsx("br",{}),e.jsx("span",{className:"hero-line-3",children:"BUSINESS CONNECTIONS"})]}),e.jsx(g.p,{className:"hero-description",style:{y:x},initial:{opacity:0,y:30},animate:{opacity:1,y:0},transition:{duration:1,delay:.25,ease:[.22,1,.36,1]},children:"Wink combines human expertise and proprietary technology to orchestrate high-quality B2B meetings at scale — turning connections into measurable business outcomes."}),e.jsxs(g.div,{className:"hero-buttons",style:{y:v},initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:1,delay:.4,ease:[.22,1,.36,1]},children:[e.jsx("button",{className:"cta-button",onClick:()=>window.dispatchEvent(new Event("openContactModal")),children:"Get Started"}),e.jsx("a",{href:"#events",className:"secondary-link",onClick:m=>{m.preventDefault(),document.getElementById("events")?.scrollIntoView({behavior:"smooth"})},children:"Upcoming Events"})]})]})}),e.jsx("style",{children:`
        .hero {
          min-height: 90vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 7rem 1rem 3rem;
          overflow: hidden;
        }

        .hero-container {
          max-width: 1440px;
          width: 100%;
          will-change: transform;
        }

        .hero-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .hero-title {
          text-align: left;
          line-height: 0.8;
          font-weight: 800;
          margin-bottom: 2rem;
          width: fit-content;
          align-self: flex-start;
          margin-left: 10vw;
          display: flex;
          flex-direction: column;
        }

        .hero-line-1 { font-size : 5rem; }
        .hero-line-2 { font-size : 5rem; white-space: nowrap; color : var(--color-one)}
        .hero-line-3 { font-size : 5rem; color : var(--color-one);}

        .hero-description {
          font-size: clamp(1.1rem, 2vw, 1.4rem);
          line-height: 1.7;
          color: var(--color-third);
          max-width: 800px;
          margin: 0 auto 3rem;
        }

        .hero-buttons {
          display: flex;
          gap: 1.5rem;
          align-items: center;
          justify-content: center;
        }

        .cta-button {
          background-color: var(--extra-color-third);
          color: white;
          border: none;
          padding: 1rem 2rem;
          border-radius: var(--border-radius);
          font-weight: 900;
          cursor: pointer;
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.3s ease;
        }

        .cta-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
        }

       .secondary-link {
         color: var(--color-third);
         text-decoration: none;
         font-weight: 500;
         font-size: 1.1rem;
         transition: color 0.3s ease, border-color 0.3s ease;
         border: 1.5px solid color-mix(in srgb, var(--color-third) 45%, transparent);
         border-radius: 100px;
         padding: 0.65rem 1.6rem;
       }

       .secondary-link:hover {
         color: var(--color-one);
         border-color: var(--color-one);
       }

        @media (max-width: 1024px) {
          .hero-title {
            margin-left: 0;
            align-self: center;
            text-align: center;
            text-align : 1;
            line-height: 1;
          }
          .hero-title br {
            display: none;
          }
          .hero-line-1, .hero-line-2, .hero-line-3 { font-size: clamp(2rem, 8vw, 3.5rem); white-space: normal; margin: 0; padding: 0; }
          .hero-buttons {
            flex-direction: column;
          }
          .cta-button {
            padding: 1.3rem 2.8rem;
            font-size: 1.1rem;
          }
        }
      `})]})};function ge({isActive:t,scrollVelocity:a}){const i=l.useRef(null),[s,r]=l.useState(0),[u,n]=l.useState(!1);l.useEffect(()=>{const c=()=>n(window.innerWidth<=1024);return c(),window.addEventListener("resize",c),()=>window.removeEventListener("resize",c)},[]);const{scrollYProgress:h}=R({target:i,offset:["start end","end start"]}),x=b(h,[0,.12,.92,1],["80vh","0vh","0vh","-25vh"]),v=b(h,[0,.12,.93,1],[0,1,1,0]),m=b(h,c=>c<.55?0:1);se(m,"change",c=>{u||r(c)});const p=[{label:"Our Vision",text:"To change the way the world connects for growth."},{label:"Our Mission",text:"To design and scale structured international B2B and capital connection programs — combining curated networks, strategic execution, and smart technology to generate measurable economic growth."}];return u?e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
          .aus-card-mobile {
            width: 92vw;
            margin: 2rem auto;
            border-radius: 16px;
            box-shadow: 0 32px 80px rgba(0,0,0,0.55);
            overflow: hidden;
            background: #F5F5F5;
          }
          .aus-left-mobile {
            display: flex;
            flex-direction: column;
            padding: 1.8rem 1.5rem;
            border-bottom: 1px solid rgba(0,62,86,0.1);
          }
          .aus-eyebrow {
            font-size: 0.75rem;
            text-transform: uppercase;
            letter-spacing: 0.3em;
            color: rgba(0,62,86,0.4);
            margin-bottom: 1.2rem;
            font-weight: 700;
          }
          .aus-logo-mobile {
            height: 80px;
            width: auto;
            object-fit: contain;
            object-position: left;
            margin-bottom: 1.4rem;
            display: block;
          }
          .aus-narrative-text {
            font-size: 0.95rem;
            line-height: 1.65;
            color: rgba(0,62,86,0.72);
            font-weight: 500;
            margin-bottom: 1rem;
          }
          .aus-right-mobile {
            background: linear-gradient(155deg, #0d4a62 0%, #071e2b 100%);
            padding: 1.8rem 1.5rem 2.5rem;
          }
          .aus-vm-block { margin-bottom: 2rem; }
          .aus-vm-block:last-child { margin-bottom: 0; }
          .aus-vm-label-mobile {
            font-size: 2rem;
            text-transform: uppercase;
            letter-spacing: 0.05rem;
            color: var(--extra-color-fourth, #17b8c8);
            margin-bottom: 0.8rem;
            font-weight: 800;
            line-height: 1.0;
          }
          .aus-vm-text-mobile {
            font-size: 0.95rem;
            line-height: 1.6;
            color: rgba(255,255,255,0.88);
            font-weight: 500;
          }
          .aus-vm-divider {
            height: 1px;
            background: rgba(255,255,255,0.1);
            margin: 1.5rem 0;
          }
        `}),e.jsxs("div",{className:"aus-card-mobile",children:[e.jsxs("div",{className:"aus-left-mobile",children:[e.jsx("div",{className:"aus-eyebrow",children:"About Us"}),e.jsx("img",{src:"/winklogo.png",alt:"WINK B2B Matchmaking & Meetings Agency",className:"aus-logo-mobile"}),e.jsx("h1",{className:"aus-narrative-text",children:"Wink is building the next generation of international growth platforms — connecting high-growth markets through structured trade and investment ecosystems."}),e.jsx("p",{className:"aus-narrative-text",children:"We design and operate international programs that bring together institutions, companies, investors, and decision-makers — transforming cross-border ambition into measurable economic impact."})]}),e.jsx("div",{className:"aus-right-mobile",children:p.map((c,d)=>e.jsxs("div",{className:"aus-vm-block",children:[d>0&&e.jsx("div",{className:"aus-vm-divider"}),e.jsx("div",{className:"aus-vm-label-mobile",children:c.label}),e.jsx("div",{className:"aus-vm-text-mobile",children:c.text})]},d))})]})]}):e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .aus-wrapper {
          min-height: 400vh;
          position: relative;
        }
        .aus-sticky {
          position: sticky;
          top: 110px;
          height: calc(100vh - 110px);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .aus-card {
          width: 90vw;
          max-width: 1400px;
          height: 80vh;
          max-height: 700px;
          border-radius: 16px;
          box-shadow: 0 32px 80px rgba(0,0,0,0.55);
          overflow: hidden;
          position: relative;
          will-change: transform, opacity;
          background: #F5F5F5;
        }
        .aus-grid { display: grid; grid-template-columns: 1fr 1fr; height: 100%; }
        .aus-left {
          display: flex;
          flex-direction: column;
          padding: clamp(1.5rem, 3.5vw, 4rem);
          border-right: 1px solid rgba(0,62,86,0.1);
        }
        .aus-eyebrow {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.3em;
          color: rgba(0,62,86,0.4);
          margin-bottom: 1.2rem;
          font-weight: 700;
        }
        .aus-logo {
          height: clamp(80px, 10vw, 140px);
          width: 100%;
          max-width: 340px;
          object-fit: contain;
          object-position: center;
          margin: 0 auto 1.8rem 6rem;
          display: block;
        }
        .aus-narrative-text {
          font-size: clamp(0.9rem, 1.2vw, 1.15rem);
          line-height: 1.65;
          color: rgba(0,62,86,0.72);
          font-weight: 500;
          margin-bottom: 1.2rem;
        }
        .aus-right {
          background: linear-gradient(155deg, #0d4a62 0%, #071e2b 100%);
          position: relative;
          overflow: hidden;
        }
        .aus-vm-slide {
          position: absolute;
          inset: 0;
          padding: clamp(1.5rem, 5vw, 4rem);
          display: flex;
          flex-direction: column;
          justify-content: center;
          transition: all 0.9s cubic-bezier(0.16, 1, 0.3, 1);
          opacity: 0;
          transform: scale(0.97) translateY(15px);
        }
        .aus-vm-slide.active { opacity: 1; transform: scale(1) translateY(0); }
        .aus-vm-slide.prev   { opacity: 0; transform: scale(1.03) translateY(-15px); }
        .aus-vm-label {
          font-size: clamp(2.4rem, 6vw, 5rem);
          text-transform: uppercase;
          letter-spacing: 0.05rem;
          color: var(--extra-color-fourth, #17b8c8);
          margin-bottom: 1.2rem;
          font-weight: 800;
          line-height: 1.0;
        }
        .aus-vm-text {
          font-size: clamp(0.95rem, 1.5vw, 1.35rem);
          line-height: 1.6;
          color: rgba(255,255,255,0.88);
          font-weight: 500;
        }
        .aus-vm-nav {
          position: absolute;
          bottom: 2rem;
          left: clamp(1.5rem, 5vw, 4rem);
          display: flex;
          gap: 0.6rem;
          align-items: center;
        }
        .aus-vm-dot {
          height: 4px;
          background: rgba(255,255,255,0.2);
          transition: 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          border-radius: 2px;
        }
        .aus-vm-dot.active { background: #17b8c8; width: 50px !important; }
      `}),e.jsx("div",{ref:i,className:"aus-wrapper",children:e.jsx("div",{className:"aus-sticky",children:e.jsx(g.div,{className:"aus-card",style:{y:x,opacity:v},children:e.jsxs("div",{className:"aus-grid",children:[e.jsxs("div",{className:"aus-left",children:[e.jsx("div",{className:"aus-eyebrow",children:"About Us"}),e.jsx("img",{src:"/winklogo.png",alt:"WINK B2B Matchmaking & Meetings Agency",className:"aus-logo"}),e.jsx("p",{className:"aus-narrative-text",children:"Wink is building the next generation of international growth platforms — connecting high-growth markets through structured trade and investment ecosystems."}),e.jsx("p",{className:"aus-narrative-text",children:"We design and operate international programs that bring together institutions, companies, investors, and decision-makers — transforming cross-border ambition into measurable economic impact."})]}),e.jsxs("div",{className:"aus-right",children:[p.map((c,d)=>e.jsxs("div",{className:`aus-vm-slide ${d===s?"active":d<s?"prev":""}`,children:[e.jsx("div",{className:"aus-vm-label",children:c.label}),e.jsx("div",{className:"aus-vm-text",children:c.text})]},d)),e.jsx("div",{className:"aus-vm-nav",children:p.map((c,d)=>e.jsx("div",{className:`aus-vm-dot ${d===s?"active":""}`,style:{width:"20px"}},d))})]})]})})})})]})}const U=({lines:t=[],subtext:a,image:i})=>{const s=l.useRef(null),{scrollYProgress:r}=R({target:s,offset:["start end","end start"]}),u=b(r,[0,.2,.8,1],[0,1,1,0]),n=b(r,[0,1],[1.15,1.05]),h=b(r,[0,1],["0%","25%"]),x=b(r,[0,1],["0%","-8%"]),v=b(r,[0,1],["0%","-12%"]),m=b(r,[0,1],["0%","-18%"]),p=N(h,{stiffness:50,damping:20}),c=N(x,{stiffness:60,damping:25}),d=N(v,{stiffness:55,damping:22}),w=N(m,{stiffness:45,damping:18}),C=t.map(f=>({words:Array.isArray(f.words)?f.words:String(f.words).trim().split(/\s+/),accent:f.accent||!1})),E=C.flatMap((f,z)=>f.words.map((S,j)=>({li:z,wi:j}))),W=E.length||1,B=({word:f,flatIdx:z,accent:S})=>{const j=z/W*.4,M=j+.2,I=b(r,[j,M,.8,.9],[0,1,1,0]),L=b(r,[j,M],[25,0]),A=N(I,{stiffness:70,damping:25}),V=N(L,{stiffness:70,damping:25});return e.jsx(g.span,{className:`vis-word${S?" vis-accent":""}`,style:{opacity:A,y:V},children:f})};return e.jsxs("section",{ref:s,className:"vis-container",children:[e.jsxs("div",{className:"vis-sticky-track",children:[e.jsx(g.div,{className:"vis-bg",style:{backgroundImage:i?`url(${i})`:void 0,scale:n,y:p}}),e.jsx("div",{className:"vis-mask-layer"}),e.jsxs(g.div,{className:"vis-content",style:{opacity:u,y:c},children:[e.jsx(g.h2,{className:"vis-headline",style:{y:d},children:C.map((f,z)=>{const S=E.findIndex(j=>j.li===z);return e.jsx("div",{className:"vis-line",children:f.words.map((j,M)=>e.jsx(B,{word:j,flatIdx:S+M,accent:f.accent},M))},z)})}),a&&e.jsx(g.p,{className:"vis-subtext",style:{y:w},children:a})]})]}),e.jsx("style",{children:`
        .vis-container {
          position: relative;
          height: 250vh;
          background-color: #002e43;
          width: 100%;
        }

        .vis-sticky-track {
          position: sticky;
          top: 0;
          height: 100vh;
          width: 100%;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          isolation: isolate;
          background-color: #002e43;
        }

        .vis-bg {
          position: absolute;
          inset: -15% 0;
          background-size: cover;
          background-position: center;
          z-index: 0;
          will-change: transform;
        }

        .vis-mask-layer {
          position: absolute;
          inset: -1px;
          z-index: 1;
          background:
            linear-gradient(to bottom, #002e43 0%, transparent 18%, transparent 82%, #002e43 100%);
        }

        :root[data-theme="light"] .vis-container,
        :root[data-theme="light"] .vis-sticky-track {
          background-color: #D1DBDC;
        }

        :root[data-theme="light"] .vis-mask-layer {
          background:
            linear-gradient(to bottom, #D1DBDC 0%, transparent 18%, transparent 82%, #D1DBDC 100%);
        }

        .vis-content {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 0 6vw;
          width: 100%;
        }

        .vis-headline {
          margin: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.1em;
          font-size: clamp(2.2rem, 5.5vw, 5rem);
          font-weight: 900;
          line-height: 1.05;
          text-transform: uppercase;
          color: white;
          letter-spacing: -0.03em;
          text-shadow: 0 4px 32px rgba(0,0,0,0.5);
        }

        .vis-line {
          display: flex;
          justify-content: center;
          gap: 0.35em;
        }

        .vis-word {
          display: inline-block;
          will-change: transform, opacity;
        }

        .vis-word.vis-accent {
          color: var(--color-one, #00CEC1);
        }

        .vis-subtext {
          margin-top: 3rem;
          font-size: clamp(1rem, 1.4vw, 1.2rem);
          color: rgba(255, 255, 255, 0.7);
          max-width: 650px;
          line-height: 1.7;
        }

        @media (max-width: 768px) {
          .vis-container { height: 180vh; }
          .vis-line { flex-wrap: wrap; gap: 0.2em; }
          .vis-mask-layer {
            background:
              linear-gradient(to bottom, #002e43 0%, transparent 20%, transparent 80%, #002e43 100%);
          }
          :root[data-theme="light"] .vis-mask-layer {
            background:
              linear-gradient(to bottom, #D1DBDC 0%, transparent 20%, transparent 80%, #D1DBDC 100%);
          }
        }
      `})]})},he=[{id:"01",label:"Trade",title:"Cross-Border Trade Acceleration",description:"We design and operate structured international trade programs that enable institutions and companies to access new markets with precision and strategic intent.",capLabel:"Core capabilities include",capabilities:["Multi-country trade missions and roadshows","Sector-focused export acceleration programs","Buyer sourcing, qualification, and alignment","Trade corridor structuring across high-growth regions","Structured opportunity tracking and follow-up"],icon:e.jsxs("svg",{viewBox:"0 0 48 48",fill:"none",width:"100%",height:"100%",children:[e.jsx("circle",{cx:"24",cy:"24",r:"17",stroke:"currentColor",strokeWidth:"1.5"}),e.jsx("ellipse",{cx:"24",cy:"24",rx:"8.5",ry:"17",stroke:"currentColor",strokeWidth:"1.5"}),e.jsx("line",{x1:"7",y1:"24",x2:"41",y2:"24",stroke:"currentColor",strokeWidth:"1.5"}),e.jsx("path",{d:"M10 15h28M10 33h28",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),e.jsx("circle",{cx:"24",cy:"24",r:"2.5",fill:"currentColor"})]})},{id:"02",label:"Capital",title:"Strategic Capital Connections",description:"We facilitate curated capital connection programs that bring together growth-ready companies and qualified investors within structured, outcome-driven environments.",capLabel:"Core capabilities include",capabilities:["Investor roundtables and private capital sessions","Project-investor alignment and positioning support","Cross-border investment engagement programs","Capital-focused business forums"],icon:e.jsxs("svg",{viewBox:"0 0 48 48",fill:"none",width:"100%",height:"100%",children:[e.jsx("circle",{cx:"12",cy:"34",r:"6",stroke:"currentColor",strokeWidth:"1.5"}),e.jsx("circle",{cx:"24",cy:"10",r:"6",stroke:"currentColor",strokeWidth:"1.5"}),e.jsx("circle",{cx:"38",cy:"32",r:"6",stroke:"currentColor",strokeWidth:"1.5"}),e.jsx("line",{x1:"18",y1:"14",x2:"32",y2:"26",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),e.jsx("line",{x1:"16",y1:"29",x2:"18.5",y2:"17",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),e.jsx("line",{x1:"30",y1:"28",x2:"18",y2:"31",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})},{id:"03",label:"Programs",title:"Program Architecture & Execution",description:"We go beyond event management to architect high-impact international business environments designed to produce measurable commercial results.",capLabel:"Core capabilities include",capabilities:["Structured engagement design aligned with defined objectives","Precision agenda building and meeting orchestration","Delegation coordination and executive-level facilitation","Outcome-oriented reporting frameworks"],icon:e.jsxs("svg",{viewBox:"0 0 48 48",fill:"none",width:"100%",height:"100%",children:[e.jsx("rect",{x:"8",y:"8",width:"13",height:"13",rx:"2.5",stroke:"currentColor",strokeWidth:"1.5"}),e.jsx("rect",{x:"27",y:"8",width:"13",height:"13",rx:"2.5",stroke:"currentColor",strokeWidth:"1.5"}),e.jsx("rect",{x:"8",y:"27",width:"13",height:"13",rx:"2.5",stroke:"currentColor",strokeWidth:"1.5"}),e.jsx("rect",{x:"27",y:"27",width:"13",height:"13",rx:"2.5",stroke:"currentColor",strokeWidth:"1.5"}),e.jsx("line",{x1:"24",y1:"8",x2:"24",y2:"40",stroke:"currentColor",strokeWidth:"1",strokeDasharray:"2 2",opacity:"0.4"}),e.jsx("line",{x1:"8",y1:"24",x2:"40",y2:"24",stroke:"currentColor",strokeWidth:"1",strokeDasharray:"2 2",opacity:"0.4"})]})},{id:"04",label:"Technology",title:"Technology-Enabled Precision",description:"Our programs are enhanced by smart infrastructure that increases efficiency, precision, and scalability.",capLabel:"Core capabilities include",capabilities:["Data-driven participant profiling","Matching intelligence and optimization","Agenda automation and workflow coordination","Structured post-program opportunity monitoring"],icon:e.jsxs("svg",{viewBox:"0 0 48 48",fill:"none",width:"100%",height:"100%",children:[e.jsx("circle",{cx:"24",cy:"24",r:"5",stroke:"currentColor",strokeWidth:"1.5"}),e.jsx("circle",{cx:"24",cy:"24",r:"12",stroke:"currentColor",strokeWidth:"1.5",strokeDasharray:"3.5 3.5"}),e.jsx("line",{x1:"24",y1:"7",x2:"24",y2:"12",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),e.jsx("line",{x1:"24",y1:"36",x2:"24",y2:"41",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),e.jsx("line",{x1:"7",y1:"24",x2:"12",y2:"24",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),e.jsx("line",{x1:"36",y1:"24",x2:"41",y2:"24",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),e.jsx("circle",{cx:"24",cy:"24",r:"2",fill:"currentColor"})]})},{id:"05",label:"Markets",title:"High-Growth Market Specialization",description:"Wink operates across dynamic and emerging markets, bringing structured growth methodologies to diverse sectors and regional contexts.",capLabel:"Active footprint includes",capabilities:["Middle East","Africa","Europe","Americas","Asia","Strategic emerging corridors"],icon:e.jsxs("svg",{viewBox:"0 0 48 48",fill:"none",width:"100%",height:"100%",children:[e.jsx("polyline",{points:"7,36 16,22 24,29 34,14 41,19",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),e.jsx("circle",{cx:"41",cy:"14",r:"3.5",stroke:"currentColor",strokeWidth:"1.5"}),e.jsx("line",{x1:"7",y1:"41",x2:"41",y2:"41",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),e.jsx("line",{x1:"7",y1:"12",x2:"7",y2:"41",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})}],xe=({item:t,onClose:a})=>e.jsx(g.div,{className:"ep-overlay",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},onClick:a,children:e.jsxs(g.div,{className:"ep-modal",initial:{opacity:0,y:32,scale:.96},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:32,scale:.96},transition:{duration:.38,ease:[.22,1,.36,1]},onClick:i=>i.stopPropagation(),children:[e.jsx("button",{className:"ep-modal-close",onClick:a,children:"✕"}),e.jsx("div",{className:"ep-modal-icon",children:t.icon}),e.jsx("span",{className:"ep-modal-badge",children:t.label}),e.jsx("h2",{className:"ep-modal-title",children:t.title}),e.jsx("div",{className:"ep-modal-rule"}),e.jsx("p",{className:"ep-modal-desc",children:t.description}),e.jsx("p",{className:"ep-modal-cap-label",children:t.capLabel}),e.jsx("ul",{className:"ep-modal-list",children:t.capabilities.map((i,s)=>e.jsx(g.li,{initial:{opacity:0,x:-8},animate:{opacity:1,x:0},transition:{delay:.15+s*.05},children:i},s))})]})});function ue(){const[t,a]=l.useState(null);return e.jsxs("div",{className:"ep-page",children:[e.jsxs(g.div,{className:"ep-hero",initial:{opacity:0,y:24},animate:{opacity:1,y:0},transition:{duration:.7,ease:[.22,1,.36,1]},children:[e.jsx("span",{className:"ep-eyebrow",children:"Our Expertise"}),e.jsxs("h1",{className:"ep-headline",children:["What We ",e.jsx("em",{children:"Deliver"})]})]}),e.jsx("div",{className:"ep-track",children:he.map((i,s)=>e.jsxs(g.div,{className:"ep-pill",initial:{opacity:0,y:40},animate:{opacity:1,y:0},transition:{duration:.55,delay:s*.09,ease:[.22,1,.36,1]},onClick:()=>a(i),children:[e.jsx("div",{className:"ep-pill-icon",children:i.icon}),e.jsxs("div",{className:"ep-pill-body",children:[e.jsx("span",{className:"ep-pill-label",children:i.label.toUpperCase()}),e.jsx("p",{className:"ep-pill-title",children:i.title})]}),e.jsx("span",{className:"ep-pill-arrow",children:"↗"})]},i.id))}),e.jsx(P,{children:t&&e.jsx(xe,{item:t,onClose:()=>a(null)})}),e.jsx("style",{children:`
        :root {
          --ep-bg: #002e43;
          --ep-modal-bg: #071520;
          --ep-text: #ffffff;
          --ep-text-muted: rgba(255,255,255,0.35);
          --ep-text-body: rgba(255,255,255,0.6);
          --ep-text-cap: rgba(255,255,255,0.7);
          --ep-pill-bg: rgba(255,255,255,0.03);
          --ep-overlay-bg: rgba(2,13,20,0.88);
        }

        [data-theme="light"] {
          --ep-bg: #D1DBDC;
          --ep-modal-bg: #bfcccd;
          --ep-text: #020d14;
          --ep-text-muted: rgba(2,13,20,0.45);
          --ep-text-body: rgba(2,13,20,0.65);
          --ep-text-cap: rgba(2,13,20,0.75);
          --ep-pill-bg: rgba(2,13,20,0.04);
          --ep-overlay-bg: rgba(180,195,196,0.88);
        }

        .ep-page {
          min-height: 100vh;
          background: var(--ep-bg);
          color: var(--ep-text);
          font-family: 'Montserrat', sans-serif;
          position: relative;
          padding-top: 90px;
          padding-bottom: 8rem;
          overflow: hidden;
          transition: background 0.3s ease, color 0.3s ease;
        }

        .ep-hero {
          position: relative; z-index: 1;
          text-align: center;
          padding: 4rem 2rem 3rem;
        }
        .ep-eyebrow {
          display: block; font-size: 1.5rem; font-weight: 700;
          text-transform: uppercase; letter-spacing: 0.32em;
          color: var(--color-third);
          margin-bottom: 0.9rem;
        }
        .ep-headline {
          font-size: clamp(1.8rem, 4vw, 3rem);
          font-weight: 900; color: var(--color-third);
          letter-spacing: -0.03em; margin: 0; line-height: 1.1;
        }
        .ep-headline em {
          font-style: normal; color: var(--color-one, #00cec1);
        }

        .ep-track {
                  position: relative;
                  z-index: 1;
                  display: flex;
                  gap: 1rem;
                  padding: 80px 5vw;
                  margin-top: -60px;
                  margin-bottom: -60px;
                  justify-content: center;
                  flex-wrap: nowrap;
                  overflow-x: auto;
                  scrollbar-width: none;
                }
                .ep-track::-webkit-scrollbar { display: none; }

        .ep-pill {
          display: flex; flex-direction: column;
          justify-content: space-between;
          width: 180px; min-width: 160px;
          min-height: 280px;
          border-radius: 999px;
          padding: 2rem 1.4rem;
          cursor: pointer;
          border: 1px solid rgba(0,206,193,0.18);
          background: var(--ep-pill-bg);
          transition: all 0.35s cubic-bezier(0.22,1,0.36,1);
          position: relative; overflow: hidden;
          flex-shrink: 0;
          overflow: visible;
        }
        .ep-pill:hover {
          border-color: rgba(0, 206, 193, 0.7);
          background: rgba(0, 206, 193, 0.45);
          transform: translateY(-6px);
          box-shadow:
            0 0 50px 0 rgba(0, 206, 193, 0.6),
            0 20px 60px 0 rgba(0, 206, 193, 0.3);
          clip-path: none !important;
        }

        .ep-pill-icon {
          width: 44px; height: 44px;
          color: var(--color-one, #00cec1);
          opacity: 0.6;
          margin: 0 auto;
          transition: opacity 0.3s;
        }
        .ep-pill:hover .ep-pill-icon { opacity: 0.9; }

        .ep-pill-body { text-align: center; flex: 1; padding: 1.2rem 0 0.6rem; }
        .ep-pill-label {
          display: block; font-size: 0.80rem; font-weight: 700;
          letter-spacing: 0.2em; text-transform: uppercase;
          color: var(--ep-text-muted);
          margin-bottom: 0.5rem;
        }
        .ep-pill-title {
          font-size: 1rem; font-weight: 700;
          color: var(--color-third); line-height: 1.35;
          margin: 0;
        }

        .ep-pill-arrow {
          display: block; text-align: center;
          font-size: 1rem;
          color: var(--color-third);
          transition: color 0.2s, transform 0.2s;
        }
        .ep-pill:hover .ep-pill-arrow {
          color: var(--ep-text);
          transform: translate(2px, -2px);
        }

        .ep-overlay {
          position: fixed; inset: 0; z-index: 100;
          background: var(--ep-overlay-bg);
          backdrop-filter: blur(14px);
          display: flex; align-items: center; justify-content: center;
          padding: 2rem;
        }
        .ep-modal {
          background: #002e43;
          border: 1px solid rgba(0,206,193,0.18);
          border-radius: 24px;
          padding: 3rem 3.5rem;
          max-width: 560px; width: 100%;
          position: relative;
          max-height: 85vh; overflow-y: auto;
          scrollbar-width: none;
          transition: background 0.3s ease;
        }
        .ep-modal::-webkit-scrollbar { display: none; }
        .ep-modal-close {
          position: absolute; top: 1.4rem; right: 1.4rem;
          background: none; border: 1px solid rgba(0,206,193,0.2);
          color: var(--ep-text-muted);
          width: 32px; height: 32px; border-radius: 50%;
          cursor: pointer; font-size: 0.8rem;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.2s;
        }
        .ep-modal-close:hover { color: var(--ep-text); border-color: rgba(0,206,193,0.5); }
        .ep-modal-icon {
          width: 52px; height: 52px;
          color: var(--color-one, #00cec1); opacity: 0.7;
          margin-bottom: 1.2rem;
        }
        .ep-modal-badge {
          display: inline-block;
          font-size: 0.62rem; font-weight: 700;
          text-transform: uppercase; letter-spacing: 0.18em;
          color: var(--color-one, #00cec1);
          padding: 0.22rem 0.6rem;
          border: 1px solid rgba(0,206,193,0.2);
          border-radius: 4px; background: rgba(0,206,193,0.07);
          margin-bottom: 1rem;
        }
        .ep-modal-title {
          font-size: clamp(1.15rem, 2.5vw, 1.55rem);
          font-weight: 800; color: var(--ep-text);
          letter-spacing: -0.025em; margin: 0 0 1rem; line-height: 1.2;
        }
        .ep-modal-rule {
          width: 34px; height: 2px;
          background: linear-gradient(90deg, var(--color-one, #00cec1), transparent);
          border-radius: 2px; margin-bottom: 1.1rem;
        }
        .ep-modal-desc {
          font-size: 0.88rem; color: var(--ep-text-body);
          line-height: 1.78; margin: 0 0 1.3rem;
        }
        .ep-modal-cap-label {
          font-size: 0.65rem; font-weight: 700;
          text-transform: uppercase; letter-spacing: 0.18em;
          color: var(--color-one, #00cec1); opacity: 0.7;
          margin: 0 0 0.6rem;
        }
        .ep-modal-list {
          list-style: none; padding: 0; margin: 0;
          display: flex; flex-direction: column; gap: 0.4rem;
        }
        .ep-modal-list li {
          font-size: 0.84rem; font-weight: 600;
          color: var(--ep-text-cap);
          line-height: 1.5; padding-left: 1.1rem; position: relative;
        }
        .ep-modal-list li::before {
          content: '—'; position: absolute; left: 0;
          color: var(--color-one, #00cec1); font-weight: 400;
        }

        @media (max-width: 768px) {
          .ep-track { flex-wrap: wrap; justify-content: center; }
          .ep-pill { width: 140px; min-height: 220px; }
          .ep-modal { padding: 2rem; }
        }
      `})]})}const ve=()=>{const t=[{id:"01",title:"Enterprises",tag:"Program",items:["Market Access Starter","International Growth Sprint","Multi-Market Expansion Program","Annual International Booking","Partnership"]},{id:"02",title:"Government",tag:"Program",items:["International Hosted Buyers Program (HBP)","Premium Structured B2B Access Programs"]},{id:"03",title:"Event Organizers",tag:"Program",items:["Export Trade Missions","Trade Show Delegation Support","Investment Promotion Tours"]}],a={hidden:{opacity:0},visible:{opacity:1,transition:{staggerChildren:.15}}},i={hidden:{opacity:0,y:32},visible:{opacity:1,y:0,transition:{duration:.7,ease:[.22,1,.36,1]}}};return e.jsxs(e.Fragment,{children:[e.jsxs("section",{className:"packages-section",children:[e.jsx(g.h2,{className:"packages-heading",initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.6,ease:[.22,1,.36,1]},children:"Our Programs"}),e.jsx(g.p,{className:"packages-subheading",initial:{opacity:0,y:14},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.6,delay:.1,ease:"easeOut"},children:"Tailored programs for every stakeholder"}),e.jsx(g.div,{className:"packages-grid",variants:a,initial:"hidden",whileInView:"visible",viewport:{once:!0,margin:"-80px"},children:t.map((s,r)=>e.jsxs(g.div,{className:"pkg-card",variants:i,children:[e.jsx("div",{className:"card-spotlight"}),e.jsx("div",{className:"pkg-number-bg",children:s.id}),e.jsx("div",{className:"card-top",children:e.jsx("span",{className:"card-tag",children:s.tag})}),e.jsx(g.div,{className:"card-line",initial:{scaleX:0},whileInView:{scaleX:1},viewport:{once:!0},transition:{duration:.9,delay:r*.15+.2,ease:[.22,1,.36,1]}}),e.jsx("h3",{className:"pkg-title",children:s.title}),e.jsx("ul",{className:"pkg-list",children:s.items.map((u,n)=>e.jsxs("li",{className:"pkg-item",children:[e.jsx("span",{className:"pkg-bullet"}),e.jsx("span",{children:u})]},n))}),e.jsx("a",{href:s.href,className:"card-arrow",children:e.jsx("svg",{width:"18",height:"18",viewBox:"0 0 18 18",fill:"none",children:e.jsx("path",{d:"M3 9h12M11 5l4 4-4 4",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})})})]},r))}),e.jsxs(g.a,{href:"/Packages",className:"view-all-btn",initial:{opacity:0,y:16},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.6,delay:.2,ease:"easeOut"},children:[e.jsx("span",{children:"View Our Programs"}),e.jsx("svg",{width:"16",height:"16",viewBox:"0 0 18 18",fill:"none",children:e.jsx("path",{d:"M3 9h12M11 5l4 4-4 4",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})})]})]}),e.jsx("style",{children:`
        .packages-section {
          background-color: var(--color-bg);
          padding: var(--space-xl) var(--space-lg);
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .packages-heading {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 800;
          color: var(--color-bg-third);
          text-transform: uppercase;
          letter-spacing: -0.02em;
          margin: 0 0 0.6rem 0;
          text-align: center;
          max-width: var(--max-width);
          width: 100%;
        }

        .packages-subheading {
          font-size: 0.88rem;
          font-weight: 400;
          color: var(--color-bg-third);
          letter-spacing: 0.06em;
          margin: 0 0 clamp(2rem, 4vw, 3rem) 0;
          text-align: center;
        }

        .packages-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.25rem;
          max-width: var(--max-width);
          width: 100%;
          margin-bottom: clamp(2rem, 4vw, 3rem);
        }

        .pkg-card {
          position: relative;
          background: var(--color-bg-third);
          border: 5px solid var(--color-primary);
          border-radius: 3px;
          padding: 2.4rem 2rem 2rem;
          display: flex;
          flex-direction: column;
          gap: 0;
          overflow: hidden;
          cursor: default;
          transition: border-color 0.4s ease, box-shadow 0.4s ease, transform 0.4s cubic-bezier(0.22,1,0.36,1);
        }

        .pkg-card:hover {
          border-color: rgba(255,255,255,0.13);
          box-shadow: 0 20px 55px rgba(0,0,0,0.3), 0 0 0 0.5px rgba(255,255,255,0.05) inset;
          transform: translateY(-6px);
        }

        .card-spotlight {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse 70% 55% at 25% 15%, rgba(255,255,255,0.05) 0%, transparent 65%);
          opacity: 0;
          transition: opacity 0.45s ease;
          pointer-events: none;
        }
        .pkg-card:hover .card-spotlight { opacity: 1; }

        .pkg-number-bg {
          position: absolute;
          bottom: -0.5rem;
          right: 1rem;
          font-size: 7rem;
          font-weight: 800;
          color: var(--color-bg);
          line-height: 1;
          pointer-events: none;
          user-select: none;
          letter-spacing: -0.04em;
          transition: color 0.4s ease;
        }
        .pkg-card:hover .pkg-number-bg { color: rgba(255,255,255,0.055); }

        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.2rem;
        }

        .pkg-number-label {
          font-size: 0.02rem;
          font-weight: 800;
          letter-spacing: 0.22em;
          color: var(--color-bg);
          opacity: 0.22;
        }

        .card-tag {
          font-size: 0.58rem;
          font-weight: bold;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--color-third);
          border: 1px solid rgba(255,255,255,0.1);
          padding: 0.2rem 0.55rem;
          border-radius: 100px;
        }

        .card-line {
          width: 100%;
          height: 1px;
          background: linear-gradient(90deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.04) 100%);
          transform-origin: left;
          margin-bottom: 1.6rem;
        }

        .pkg-title {
          font-size: clamp(1.55rem, 2.2vw, 2.1rem);
          font-weight: 800;
          color: var(--color-bg);
          margin: 0 0 1.2rem 0;
          line-height: 1.15;
          letter-spacing: -0.01em;
        }

        .pkg-list {
          list-style: none;
          margin: 0;
          padding: 0;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.9rem;
        }

        .pkg-item {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          font-size: 0.82rem;
          font-weight: 400;
          color: var(--color-bg);
          line-height: 1.6;
        }

        .pkg-bullet {
          flex-shrink: 0;
          margin-top: 0.45em;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #0eb2ae;
        }

        .card-arrow {
          margin-top: 2rem;
          color: var(--color-bg);
          opacity: 0.2;
          display: flex;
          align-items: center;
          text-decoration: none;
          width: fit-content;
          transition: opacity 0.3s ease, transform 0.35s cubic-bezier(0.34,1.56,0.64,1);
        }
        .pkg-card:hover .card-arrow {
          opacity: 0.7;
          transform: translateX(5px);
        }

        .view-all-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          text-decoration: none;
          color: var(--color-bg-third);
          border: 2px solid var(--color-bg-third);
          padding: 0.85rem 2.2rem;
          font-size: 0.68rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.18em;
          border-radius: 100px;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: color 0.35s ease, transform 0.35s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s ease;
        }

        .view-all-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--color-bg-third);
          transform: translateX(-105%);
          transition: transform 0.45s cubic-bezier(0.22,1,0.36,1);
          z-index: 0;
        }

        .view-all-btn:hover::before { transform: translateX(0); }

        .view-all-btn:hover {
          color: var(--color-bg);
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(0,0,0,0.15);
        }

        .view-all-btn span,
        .view-all-btn svg {
          position: relative;
          z-index: 1;
        }

        .view-all-btn svg {
          transition: transform 0.35s cubic-bezier(0.34,1.56,0.64,1);
        }

        .view-all-btn:hover svg {
          transform: translateX(4px);
        }

        .pkg-footer {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.2rem;
          padding: 2.5rem 3rem;
          background: var(--color-bg-third);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 3px;
          max-width: var(--max-width);
          width: 100%;
        }

        .pkg-footer-text {
          font-size: 0.95rem;
          font-weight: 400;
          color: var(--color-bg);
          margin: 0;
          letter-spacing: 0.03em;
          text-align: center;
        }

        .pkg-contact-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          background: transparent;
          color: var(--color-bg);
          border: 2px var(--color-bg);
          padding: 0.75rem 1.8rem;
          font-size: 0.68rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.18em;
          border-radius: 100px;
          cursor: pointer;
          transition: transform 0.35s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s ease;
          box-shadow: 0 2px 16px rgba(255,255,255,0.1);
          position: relative;
          overflow: hidden;
        }

        .pkg-contact-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.35) 50%, transparent 70%);
          transform: translateX(-120%);
          transition: transform 0.6s ease;
        }
        .pkg-contact-btn:hover::before { transform: translateX(120%); }
        .pkg-contact-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(255,255,255,0.2);
        }

        @media (max-width: 768px) {
          .packages-grid { grid-template-columns: 1fr; }
          .pkg-footer { padding: 2rem 1.5rem; }
          .pkg-number-bg { font-size: 4rem; }
        }
      `})]})},fe=({value:t,duration:a=2})=>{const[i,s]=l.useState(0),r=l.useRef(null),u=me(r,{once:!0});return l.useEffect(()=>{if(u){let n=0;const h=parseInt(t),v=a*1e3/h,m=setInterval(()=>{n+=1,s(n),n===h&&clearInterval(m)},v);return()=>clearInterval(m)}},[u,t,a]),e.jsx("span",{ref:r,children:i})},be=()=>{const t=[{label:"Years Experience",value:"15",suffix:"+",suffixBig:!1},{label:"Events Managed",value:"150",suffix:"+",suffixBig:!1},{label:"Countries Reached",value:"35",suffix:"+",suffixBig:!1},{label:"Meetings Organized",value:"30",suffix:"k",suffixBig:!0},{label:"Efficiency Ratings",value:"75",suffix:"%",suffixBig:!1},{label:"Customer Satisfaction",value:"90",suffix:"%",suffixBig:!1}];return e.jsxs(e.Fragment,{children:[e.jsxs("section",{className:"stats-section",children:[e.jsxs(g.p,{className:"stats-eyebrow",initial:{opacity:0,y:12},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.6,ease:"easeOut"},children:[e.jsx("span",{className:"eyebrow-line"}),"Proven Track Record",e.jsx("span",{className:"eyebrow-line"})]}),e.jsx(g.h2,{className:"stats-title",initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.7,delay:.08,ease:[.22,1,.36,1]},children:"By The Numbers"}),e.jsx("div",{className:"stats-grid",children:t.map((a,i)=>e.jsxs(g.div,{className:"stat-item",initial:{opacity:0,y:28},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.7,delay:i*.12,ease:[.22,1,.36,1]},children:[e.jsxs("div",{className:"stat-value",children:[e.jsx(fe,{value:a.value}),a.suffixBig?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"stat-suffix-big",children:a.suffix}),e.jsx("span",{className:"stat-suffix",children:"+"})]}):e.jsx("span",{className:"stat-suffix",children:a.suffix})]}),e.jsx("div",{className:"stat-label",children:a.label}),e.jsx("div",{className:"stat-divider"})]},i))})]}),e.jsx("style",{children:`
        .stats-section {
          background-color: var(--color-bg);
          padding: var(--space-xl) var(--space-lg);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0;
        }

        .stats-eyebrow {
          display: flex;
          align-items: center;
          gap: 1rem;
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: var(--color-third);
          opacity: 0.4;
          margin: 0 0 1.2rem 0;
        }

        .eyebrow-line {
          display: block;
          width: 32px;
          height: 1px;
          background: currentColor;
          opacity: 0.6;
        }

        .stats-title {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 800;
          color: var(--color-third);
          margin: 0 0 clamp(3rem, 6vw, 5rem) 0;
          letter-spacing: -0.02em;
          text-align: center;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          width: 100%;
          max-width: var(--max-width);
        }

        .stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 0 2rem;
          border-right: 1px solid rgba(255,255,255,0.07);
        }

        .stat-item:last-child {
          border-right: none;
        }

        .stat-value {
          font-size: clamp(3.5rem, 7vw, 6rem);
          font-weight: 800;
          color: var(--color-third);
          line-height: 1.5;
          letter-spacing: -0.03em;
          display: flex;
          align-items: flex-start;
        }

        /* Small superscript suffix (e.g. +, %) */
        .stat-suffix {
          font-size: 0.45em;
          font-weight: 800;
          color: var(--color-1, currentColor);
          margin-top: 0.15em;
          letter-spacing: 0;
        }

        /* Full-size suffix — same font-size as the number (e.g. +k) */
        .stat-suffix-big {
          font-size: 1em;
          font-weight: 800;
          color: var(--color-1, currentColor);
          letter-spacing: -0.03em;
          line-height: 1.5;
        }

        .stat-divider {
          width: 24px;
          height: 1.5px;
          background: var(--color-1, rgba(255,255,255,0.3));
          margin: 2rem 0 0.9rem 0;
          opacity: 0.6;
        }

        .stat-label {
          font-size: 1rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--color-third, rgba(255,255,255,0.45));
        }

        @media (max-width: 768px) {
          .stats-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .stat-item {
            border-right: none;
            border-bottom: 1px solid rgba(255,255,255,0.07);
            padding: 0 0 3rem 0;
          }
          .stat-item:last-child {
            border-bottom: none;
            padding-bottom: 0;
          }
        }
      `})]})},ye=t=>t?new Date(t)>=new Date(new Date().toDateString()):!1,we=()=>{const[t,a]=l.useState([]),[i,s]=l.useState(!0),[r,u]=l.useState("upcoming"),[n,h]=l.useState(null),[x,v]=l.useState(null),[m,p]=l.useState(0),[c,d]=l.useState(1),[w,C]=l.useState(()=>typeof window<"u"?window.innerWidth<=600:!1),[E,W]=l.useState(!1),B=l.useRef(null),f=l.useRef(null),z=o=>{if(Array.isArray(o))return o;if(!o)return[];if(typeof o=="string")try{return JSON.parse(o)}catch{return[o]}return[]};l.useEffect(()=>{oe.from("events").select("*").then(({data:o,error:y})=>{if(y){console.error("[Events] Supabase fetch error:",y.message),s(!1);return}if(o){const K=o.map(k=>{let O=null;if(k.stats)try{const D=typeof k.stats=="string"?JSON.parse(k.stats):k.stats;D&&Object.keys(D).length>0&&(O=D)}catch(D){console.error("Error parsing stats",D)}return{...k,type:ye(k.date)?"upcoming":"past",name:k.title||"",details:k.description||"",results:O,photos:Array.isArray(k.gallery_urls)?k.gallery_urls:[],location:(k.venue_location||k.venue_name||"").trim(),area:(k.region||"").trim(),sector:z(k.sector)}});a(K)}s(!1)})},[]),l.useEffect(()=>{W(!0)},[]),l.useEffect(()=>{const o=()=>C(window.innerWidth<=600);return window.addEventListener("resize",o),()=>window.removeEventListener("resize",o)},[]),l.useEffect(()=>{p(0)},[r]),l.useEffect(()=>{if(n){const o=window.scrollY;document.body.dataset.scrollY=o,document.body.style.overflow="hidden"}else{const o=parseInt(document.body.dataset.scrollY||"0");document.body.style.overflow="",delete document.body.dataset.scrollY,window.scrollTo({top:o,behavior:"instant"})}return()=>{document.body.style.overflow=""}},[n]),l.useEffect(()=>{const o=y=>{y.key==="Escape"&&(x?v(null):h(null)),!n&&!x&&(y.key==="ArrowRight"&&L(),y.key==="ArrowLeft"&&A())};return window.addEventListener("keydown",o),()=>window.removeEventListener("keydown",o)},[x,n,m,r]);const S=t.filter(o=>o.type===r),j=S.length,M=w?1:3,I=Math.max(0,j-M),L=()=>{d(1),p(o=>Math.min(o+1,I))},A=()=>{d(-1),p(o=>Math.max(o-1,0))},V=()=>{h(null),u("upcoming"),setTimeout(()=>{document.getElementById("events-anchor")?.scrollIntoView({behavior:"smooth",block:"start"})},100)},G=S.slice(m,m+M),$=o=>{f.current=o.touches[0].clientX},_=o=>{if(f.current===null)return;const y=f.current-o.changedTouches[0].clientX;Math.abs(y)>40&&(y>0?L():A()),f.current=null},J=E?F.createPortal(e.jsx(P,{children:n&&e.jsx(g.div,{className:"ev-modal-overlay",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:{duration:.25},onClick:()=>h(null),children:e.jsxs(g.div,{className:"ev-modal-panel",initial:{opacity:0,y:20,scale:.97},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:10,scale:.97},transition:{duration:.3,ease:[.22,1,.36,1]},onClick:o=>o.stopPropagation(),children:[e.jsx("div",{className:"ev-modal-stripe"}),e.jsx("button",{className:"ev-modal-close",onClick:()=>h(null),children:e.jsx("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none",children:e.jsx("path",{d:"M2 2l12 12M14 2L2 14",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round"})})}),e.jsxs("div",{className:"ev-modal-tag",children:[e.jsx("span",{className:`ev-modal-tag-dot ${n.type}`}),n.type==="upcoming"?"Upcoming Event":"Past Event"]}),e.jsx("h2",{className:"ev-modal-title",children:n.name}),e.jsxs("div",{className:"ev-modal-meta",children:[e.jsxs("span",{children:[e.jsxs("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[e.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"}),e.jsx("circle",{cx:"12",cy:"10",r:"3"})]}),n.location]}),e.jsxs("span",{children:[e.jsxs("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[e.jsx("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2"}),e.jsx("line",{x1:"16",y1:"2",x2:"16",y2:"6"}),e.jsx("line",{x1:"8",y1:"2",x2:"8",y2:"6"}),e.jsx("line",{x1:"3",y1:"10",x2:"21",y2:"10"})]}),n.date]})]}),e.jsx("div",{className:"ev-modal-divider"}),e.jsx("p",{className:"ev-modal-desc",children:n.details}),n.results&&e.jsxs("div",{className:"ev-modal-stats",children:[e.jsxs("div",{className:"ev-modal-stat",children:[e.jsx("span",{children:n.results.meetings?.toLocaleString()}),e.jsx("small",{children:"B2B Meetings"})]}),e.jsx("div",{className:"ev-modal-stat-div"}),e.jsxs("div",{className:"ev-modal-stat",children:[e.jsx("span",{children:n.results.buyers?.toLocaleString()}),e.jsx("small",{children:"Buyers"})]})]}),n.type==="past"&&n.results&&e.jsxs("div",{className:"ev-modal-stats",children:[e.jsxs("div",{className:"ev-modal-stat",children:[e.jsx("span",{children:n.results.meetings?.toLocaleString()||"0"}),e.jsx("small",{children:"B2B Meetings"})]}),e.jsx("div",{className:"ev-modal-stat-div"}),e.jsxs("div",{className:"ev-modal-stat",children:[e.jsx("span",{children:n.results.buyers?.toLocaleString()||"0"}),e.jsx("small",{children:"Buyers"})]})]}),e.jsxs("div",{className:"ev-modal-footer",children:[n.type==="upcoming"?e.jsx("a",{href:"/Register",className:"ev-modal-cta",children:"Register Interest"}):e.jsx("button",{className:"ev-modal-cta",onClick:V,children:"View Upcoming Events"}),e.jsx("button",{className:"ev-modal-dismiss",onClick:()=>h(null),children:"Close"})]})]})})}),document.body):null,q=E?F.createPortal(e.jsx(P,{children:x&&e.jsxs(g.div,{className:"ev-lightbox",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:{duration:.2},onClick:()=>v(null),children:[e.jsx(g.img,{src:x,className:"ev-lightbox-img",initial:{scale:.85,opacity:0},animate:{scale:1,opacity:1},exit:{scale:.85,opacity:0},transition:{duration:.25,ease:[.22,1,.36,1]},onClick:o=>o.stopPropagation()}),e.jsx("button",{className:"ev-lightbox-close",onClick:()=>v(null),children:"✕"})]})}),document.body):null;return e.jsxs(e.Fragment,{children:[e.jsxs("section",{className:"events-section",id:"events-anchor",children:[e.jsxs("div",{className:"events-header",children:[e.jsx("h2",{className:"events-title",children:"Events"}),e.jsx("p",{className:"events-subtitle",children:"Explore upcoming initiatives and past projects delivered across industries and markets."}),e.jsxs("div",{className:"filter-tabs",children:[e.jsx("button",{className:`tab-btn ${r==="upcoming"?"active":""}`,onClick:()=>u("upcoming"),children:"Upcoming Events"}),e.jsx("button",{className:`tab-btn ${r==="past"?"active":""}`,onClick:()=>u("past"),children:"Past Events"})]})]}),i?e.jsx("div",{className:"ev-loading",children:"Loading events…"}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"carousel-wrapper",ref:B,onTouchStart:$,onTouchEnd:_,children:[e.jsx("button",{className:"carousel-nav prev",onClick:A,disabled:m===0,"aria-label":"Previous",children:e.jsx("svg",{width:"18",height:"18",viewBox:"0 0 18 18",fill:"none",children:e.jsx("path",{d:"M11 4L6 9l5 5",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})})}),e.jsx("div",{className:"carousel-track",children:e.jsx(P,{mode:"popLayout",initial:!1,children:G.map(o=>e.jsxs(g.div,{layout:!0,initial:{opacity:0,x:c*60},animate:{opacity:1,x:0},exit:{opacity:0,x:c*-60},transition:{duration:.38,ease:[.22,1,.36,1]},className:"event-card",children:[o.type==="upcoming"&&o.hero_picture_url&&e.jsxs("div",{className:"event-card-img",style:{backgroundImage:`url(${o.hero_picture_url})`},children:[e.jsx("div",{className:"event-card-img-gradient"}),e.jsx("span",{className:"event-card-city",children:o.location.split(",")[0].toUpperCase()})]}),e.jsxs("div",{className:"event-info",children:[e.jsx("span",{className:"event-type-tag",children:o.type==="upcoming"?"Upcoming":"Past"}),e.jsx("h3",{className:"event-name",children:o.name}),e.jsxs("div",{className:"event-meta",children:[e.jsxs("span",{children:["📍 ",o.location]}),e.jsxs("span",{children:["📅 ",o.date]})]}),o.results&&e.jsxs("div",{className:"event-results-inline",children:[e.jsxs("span",{children:[e.jsx("strong",{children:o.results.meetings})," meetings"]}),e.jsxs("span",{children:[e.jsx("strong",{children:o.results.buyers})," buyers"]})]})]}),e.jsxs("button",{className:"view-event-cta",onClick:()=>h(o),children:["View Event",e.jsx("svg",{width:"14",height:"14",viewBox:"0 0 18 18",fill:"none",children:e.jsx("path",{d:"M3 9h12M11 5l4 4-4 4",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})})]})]},`${r}-${o.id}`))})}),e.jsx("button",{className:"carousel-nav next",onClick:L,disabled:m>=I,"aria-label":"Next",children:e.jsx("svg",{width:"18",height:"18",viewBox:"0 0 18 18",fill:"none",children:e.jsx("path",{d:"M7 4l5 5-5 5",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),e.jsx("div",{className:"carousel-dots",children:Array.from({length:I+1}).map((o,y)=>e.jsx("button",{className:`dot ${y===m?"active":""}`,onClick:()=>{d(y>m?1:-1),p(y)},"aria-label":`Go to slide ${y+1}`},y))})]}),e.jsx("div",{className:"events-footer",children:e.jsxs("a",{href:"/Event",className:"view-all-events-btn",children:[e.jsx("span",{children:"View All Events"}),e.jsx("svg",{width:"16",height:"16",viewBox:"0 0 18 18",fill:"none",children:e.jsx("path",{d:"M3 9h12M11 5l4 4-4 4",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})})]})})]}),J,q,e.jsx("style",{children:`
        .events-section {
          background-color: var(--color-bg);
          padding: var(--space-xl) var(--space-lg);
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .events-header {
          max-width: var(--max-width);
          width: 100%;
          margin: 0 auto var(--space-xl);
          text-align: center;
        }
        .events-title {
          font-size: clamp(2rem, 5vw, 4rem);
          color: var(--color-text-primary);
          font-weight: 800;
          margin-bottom: var(--space-sm);
        }
        .events-subtitle {
          color: var(--color-text-secondary);
          font-size: 1.05rem;
          max-width: 560px;
          margin: 0 auto var(--space-lg);
        }
        .filter-tabs {
          display: flex;
          gap: 1rem;
          justify-content: center;
          margin-top: 2rem;
          flex-wrap: wrap;
        }
        .tab-btn {
          background: rgba(0,206,193,0.04);
          border: 1px solid rgba(0,206,193,0.15);
          color: var(--color-text-secondary);
          padding: 0.8rem 1.5rem;
          border-radius: 100px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
          font-size: clamp(0.8rem, 2.5vw, 1rem);
        }
        .tab-btn.active {
          background: var(--color-one, #00CEC1);
          color: var(--color-two);
          border-color: var(--color-one, #00CEC1);
        }
        .ev-loading {
          color: var(--color-text-secondary);
          font-size: 0.85rem;
          opacity: 0.5;
          padding: 4rem 0;
          letter-spacing: 0.1em;
        }
        .carousel-wrapper {
          display: flex;
          align-items: stretch;
          gap: 1rem;
          width: 100%;
          max-width: var(--max-width);
          margin: 0 auto;
        }
        .carousel-nav {
          flex-shrink: 0;
          width: 44px;
          min-height: 44px;
          background: rgba(0,206,193,0.06);
          border: 1px solid rgba(0,206,193,0.15);
          border-radius: 12px;
          color: var(--color-text-primary);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s ease, opacity 0.2s ease, transform 0.2s ease;
          align-self: center;
        }
        .carousel-nav:hover:not(:disabled) {
          background: rgba(0,206,193,0.15);
          border-color: var(--color-one, #00CEC1);
          transform: scale(1.05);
        }
        .carousel-nav:disabled { opacity: 0.2; cursor: default; }
        .carousel-track {
          flex: 1;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.25rem;
          min-height: 260px;
        }
        .event-card {
          background: var(--color-two);
          border-radius: 12px;
          border: 1px solid rgba(0,206,193,0.12);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          position: relative;
          transition: transform 0.35s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s ease, border-color 0.3s ease;
        }
        .event-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0;
          width: 100%; height: 2px;
          background: var(--color-one, #00CEC1);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.35s ease;
          z-index: 1;
        }
        .event-card:hover { transform: translateY(-6px); box-shadow: 0 20px 40px rgba(0,0,0,0.25), 0 0 0 1px rgba(0,206,193,0.15); border-color: var(--color-one, #00CEC1); }
        .event-card:hover::before { transform: scaleX(1); }
        .event-card:hover .event-name { color: var(--color-one, #00CEC1); }
        .event-card-img {
          width: 100%;
          height: 180px;
          flex-shrink: 0;
          background-size: cover;
          background-position: center 20%;
          position: relative;
        }
        .event-card-img-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.55) 100%);
        }
        .event-card-city {
          position: absolute;
          bottom: 12px; left: 14px;
          color: white;
          font-size: 1.3rem;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: -0.03em;
          text-shadow: 0 2px 12px rgba(0,0,0,0.6);
          line-height: 1;
        }
        .event-info { padding: 1.2rem 1.5rem 0; flex: 1; }
        .event-type-tag {
          display: inline-block;
          font-size: 0.55rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--color-one, #00CEC1);
          border: 1px solid rgba(0,206,193,0.2);
          padding: 0.2rem 0.6rem;
          border-radius: 100px;
          margin-bottom: 0.9rem;
        }
        .event-name {
          color: var(--color-text-primary);
          font-size: 1rem;
          font-weight: 700;
          margin-bottom: 0.75rem;
          line-height: 1.35;
          transition: color 0.3s ease;
        }
        .event-meta {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          font-size: 0.75rem;
          color: var(--color-text-secondary);
          font-weight: 500;
          margin-bottom: 0.8rem;
        }
        .event-results-inline {
          display: flex;
          gap: 1rem;
          margin-top: 0.5rem;
          padding: 0.5rem 0.75rem;
          background: rgba(0,206,193,0.05);
          border: 1px solid rgba(0,206,193,0.1);
          border-radius: 8px;
        }
        .event-results-inline span { font-size: 0.72rem; color: var(--color-text-secondary); }
        .event-results-inline strong { color: var(--color-one, #00CEC1); font-weight: 800; }
        .view-event-cta {
          margin: 1.2rem 1.5rem 1.5rem;
          background: none;
          border: 1px solid rgba(0,206,193,0.2);
          color: var(--color-text-primary);
          padding: 0.55rem 1rem;
          border-radius: 8px;
          font-weight: 700;
          font-size: 0.72rem;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          align-self: flex-start;
          transition: all 0.25s ease;
          letter-spacing: 0.04em;
        }
        .view-event-cta:hover { background: rgba(0,206,193,0.08); border-color: var(--color-one, #00CEC1); color: var(--color-one, #00CEC1); }
        .view-event-cta svg { transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1); }
        .view-event-cta:hover svg { transform: translateX(3px); }
        .carousel-dots {
          display: flex;
          gap: 0.5rem;
          justify-content: center;
          margin-top: 1.8rem;
          flex-wrap: wrap;
        }
        .dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: rgba(0,206,193,0.2);
          border: none;
          cursor: pointer;
          padding: 0;
          transition: background 0.25s ease, width 0.25s ease;
        }
        .dot.active {
          background: var(--color-one, #00CEC1);
          width: 20px;
          border-radius: 100px;
        }
        .events-footer { margin-top: 3rem; display: flex; justify-content: center; }
        .view-all-events-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          text-decoration: none;
          color: var(--color-text-primary);
          border: 2px solid rgba(0,206,193,0.3);
          padding: 0.75rem 2.2rem;
          font-size: 0.68rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.18em;
          border-radius: 100px;
          position: relative;
          overflow: hidden;
          transition: color 0.35s ease, border-color 0.35s ease, transform 0.35s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s ease;
        }
        .view-all-events-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--color-one, #00CEC1);
          transform: translateX(-105%);
          transition: transform 0.45s cubic-bezier(0.22,1,0.36,1);
          z-index: 0;
        }
        .view-all-events-btn:hover::before { transform: translateX(0); }
        .view-all-events-btn:hover { color: var(--color-two); border-color: var(--color-one, #00CEC1); transform: translateY(-2px); box-shadow: 0 8px 28px rgba(0,206,193,0.25); }
        .view-all-events-btn span, .view-all-events-btn svg { position: relative; z-index: 1; }
        .view-all-events-btn svg { transition: transform 0.35s cubic-bezier(0.34,1.56,0.64,1); }
        .view-all-events-btn:hover svg { transform: translateX(4px); }
        .ev-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.65);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          z-index: 1100;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
        }
        .ev-modal-panel {
          position: relative;
          background: var(--color-two);
          filter: brightness(1.1);
          border: 1px solid rgba(0,206,193,0.12);
          border-radius: 12px;
          padding: 2.8rem;
          width: min(680px, 94vw);
          max-height: 88vh;
          overflow-y: auto;
          box-shadow: 0 32px 80px rgba(0,0,0,0.5);
          scrollbar-width: none;
        }
        .ev-modal-panel::-webkit-scrollbar { display: none; }
        .ev-modal-stripe {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--color-one, #00CEC1), var(--color-fourth, #007baa));
          border-radius: 12px 12px 0 0;
        }
        .ev-modal-close {
          position: absolute;
          top: 1.4rem; right: 1.4rem;
          background: rgba(0,206,193,0.06);
          border: 1px solid rgba(0,206,193,0.15);
          border-radius: 50%;
          width: 36px; height: 36px;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          color: var(--color-third);
          opacity: 0.7;
          transition: opacity 0.2s, border-color 0.2s;
        }
        .ev-modal-close:hover { opacity: 1; border-color: var(--color-one, #00CEC1); }
        .ev-modal-tag {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.6rem;
          font-weight: 700;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: var(--color-third);
          opacity: 0.5;
          border: 1px solid rgba(0,206,193,0.15);
          padding: 0.25rem 0.7rem;
          border-radius: 100px;
          margin-bottom: 1.2rem;
        }
        .ev-modal-tag-dot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; }
        .ev-modal-tag-dot.upcoming { background: var(--color-one, #00CEC1); }
        .ev-modal-tag-dot.past { background: var(--color-fourth, #007baa); }
        .ev-modal-title {
          font-size: clamp(1.3rem, 3vw, 2rem);
          font-weight: 800;
          color: var(--color-third);
          margin: 0 0 1.2rem;
          line-height: 1.15;
          letter-spacing: -0.02em;
          padding-right: 2.5rem;
        }
        .ev-modal-meta { display: flex; gap: 1.5rem; flex-wrap: wrap; margin-bottom: 1.4rem; }
        .ev-modal-meta span {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--color-third);
          opacity: 0.6;
        }
        .ev-modal-meta svg { color: var(--color-one, #00CEC1); opacity: 1; flex-shrink: 0; }
        .ev-modal-divider {
          width: 100%;
          height: 1px;
          background: linear-gradient(90deg, rgba(0,206,193,0.2) 0%, transparent 100%);
          margin-bottom: 1.4rem;
        }
        .ev-modal-desc {
          font-size: 0.9rem;
          color: var(--color-third);
          opacity: 0.65;
          line-height: 1.8;
          margin: 0 0 1.5rem;
        }
        .ev-modal-stats {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          margin-bottom: 1.5rem;
          padding: 1rem 1.5rem;
          background: rgba(0,206,193,0.05);
          border: 1px solid rgba(0,206,193,0.12);
          border-radius: 10px;
        }
        .ev-modal-stat { display: flex; flex-direction: column; text-align: center; flex: 1; }
        .ev-modal-stat span { font-size: 1.8rem; font-weight: 800; color: var(--color-one, #00CEC1); line-height: 1; }
        .ev-modal-stat small { font-size: 0.65rem; text-transform: uppercase; letter-spacing: 0.12em; color: var(--color-third); opacity: 0.5; margin-top: 0.25rem; }
        .ev-modal-stat-div { width: 1px; height: 40px; background: rgba(0,206,193,0.15); flex-shrink: 0; }
        .ev-modal-gallery { margin-bottom: 1.5rem; }
        .ev-modal-gallery-label {
          font-size: 0.72rem;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--color-third);
          margin-bottom: 0.75rem;
          opacity: 0.7;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .ev-modal-gallery-label span { opacity: 0.4; text-transform: none; letter-spacing: 0; }
        .ev-modal-photos { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.6rem; }
        .ev-modal-photo {
          aspect-ratio: 4/3;
          border-radius: 8px;
          overflow: hidden;
          border: 1px solid rgba(0,206,193,0.1);
          padding: 0;
          cursor: zoom-in;
          position: relative;
          display: block;
          background: rgba(0,206,193,0.04);
        }
        .ev-modal-photo img { width: 100%; height: 100%; object-fit: cover; opacity: 0.85; transition: opacity 0.2s, transform 0.3s; }
        .ev-modal-photo:hover img { opacity: 1; transform: scale(1.05); }
        .ev-photo-zoom {
          position: absolute; inset: 0;
          display: flex; align-items: center; justify-content: center;
          font-size: 1.2rem; color: white;
          background: rgba(0,0,0,0.3);
          opacity: 0; transition: opacity 0.2s;
        }
        .ev-modal-photo:hover .ev-photo-zoom { opacity: 1; }
        .ev-modal-footer {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(0,206,193,0.1);
          flex-wrap: wrap;
          margin-top: 1.5rem;
        }
        .ev-modal-cta {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--color-one, #00CEC1);
          color: var(--color-two);
          border: none;
          padding: 0.8rem 1.8rem;
          font-size: 0.7rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.16em;
          border-radius: 100px;
          cursor: pointer;
          transition: all 0.25s;
        }
        .ev-modal-cta:hover { background: var(--color-fourth, #007baa); transform: translateY(-1px); }
        .ev-modal-dismiss {
          background: none;
          border: none;
          color: var(--color-third);
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
          opacity: 0.4;
          transition: opacity 0.2s;
        }
        .ev-modal-dismiss:hover { opacity: 0.8; }
        .ev-lightbox {
          position: fixed; inset: 0; z-index: 1300;
          background: rgba(0,0,0,0.92);
          display: flex; align-items: center; justify-content: center;
          padding: 1rem; cursor: zoom-out;
        }
        .ev-lightbox-img {
          max-width: 100%; max-height: 90vh;
          border-radius: 8px; object-fit: contain;
          cursor: default; box-shadow: 0 40px 100px rgba(0,0,0,0.6);
        }
        .ev-lightbox-close {
          position: absolute; top: 1.2rem; right: 1.2rem;
          background: rgba(0,206,193,0.15);
          border: 1px solid rgba(0,206,193,0.3);
          border-radius: 50%; width: 44px; height: 44px;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; color: white; font-size: 1rem;
          transition: background 0.2s;
        }
        .ev-lightbox-close:hover { background: rgba(0,206,193,0.3); }
        @media (max-width: 900px) {
          .carousel-track { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 600px) {
          .events-section { padding: 4rem 0.75rem 3rem; }
          .events-title { font-size: 2rem; }
          .events-subtitle { font-size: 0.88rem; }
          .filter-tabs { gap: 0.5rem; }
          .tab-btn { padding: 0.65rem 1.1rem; font-size: 0.78rem; }
          .carousel-wrapper { gap: 0.4rem; }
          .carousel-nav { width: 32px; min-width: 32px; height: 32px; border-radius: 8px; align-self: center; }
          .carousel-track { grid-template-columns: 1fr; gap: 0; min-height: unset; }
          .event-card { border-radius: 12px; width: 100%; }
          .event-card-img { height: 200px; border-radius: 12px 12px 0 0; }
          .event-info { padding: 1.1rem 1.2rem 0; }
          .event-name { font-size: 1.1rem; font-weight: 800; }
          .event-meta { font-size: 0.78rem; }
          .view-event-cta { margin: 1rem 1.2rem 1.2rem; width: calc(100% - 2.4rem); justify-content: center; padding: 0.85rem 1rem; font-size: 0.8rem; border-radius: 10px; }
          .carousel-dots { margin-top: 1.2rem; }
          .dot { width: 5px; height: 5px; }
          .dot.active { width: 18px; }
          .events-footer { margin-top: 2rem; }
          .view-all-events-btn { width: 100%; justify-content: center; padding: 0.9rem 1.5rem; font-size: 0.72rem; }
          .ev-modal-overlay { align-items: center; padding: 1.25rem; }
          .ev-modal-panel { width: 100%; max-width: 94vw; max-height: 88vh; border-radius: 12px; padding: 2rem 1.25rem 1.5rem; }
          .ev-modal-title { font-size: 1.2rem; }
          .ev-modal-photos { grid-template-columns: repeat(2, 1fr); }
          .ev-modal-footer { flex-direction: column; align-items: stretch; }
          .ev-modal-cta { justify-content: center; width: 100%; }
          .ev-modal-dismiss { text-align: center; }
        }
      `})]})};function Ee(){const[t,a]=l.useState("home"),[i,s]=l.useState(()=>typeof window<"u"&&localStorage.getItem("theme")||"dark"),r=T(0),u=T("down"),n=T(0),h=N(n,{stiffness:80,damping:20}),x=l.useRef({}),v=l.useRef(0),m=l.useRef(Date.now());l.useEffect(()=>{localStorage.setItem("theme",i)},[i]),l.useEffect(()=>{let c=!1;const d=()=>{c||(requestAnimationFrame(()=>{const w=window.scrollY,C=Date.now(),E=document.documentElement.scrollHeight-window.innerHeight,W=C-m.current,B=Math.abs(w-v.current),f=W>0?B/W:0,z=window.matchMedia("(max-width: 768px)").matches,S=z?.27:.2,j=1-S,M=z?4.5:3.5,I=r.get()*j+Math.min(f,M)*S;r.set(I),u.set(w>v.current?"down":"up"),n.set(E>0?w/E:0),v.current=w,m.current=C,c=!1}),c=!0)};return window.addEventListener("scroll",d,{passive:!0}),()=>window.removeEventListener("scroll",d)},[]),l.useEffect(()=>{const c=new IntersectionObserver(d=>{const w=d.filter(C=>C.isIntersecting).sort((C,E)=>E.intersectionRatio-C.intersectionRatio)[0];w&&a(w.target.dataset.sectionId)},{rootMargin:"-25% 0% -25% 0%",threshold:[.1,.25,.5,.75]});return Object.values(x.current).forEach(d=>{d&&c.observe(d)}),()=>c.disconnect()},[]);const p=c=>d=>{d&&(x.current[c]=d)};return e.jsxs(e.Fragment,{children:[e.jsx(re,{activeSection:t,scrollVelocity:r,scrollDirection:u,theme:i,setTheme:s,scrollProgress:h}),e.jsx("div",{id:"home","data-section-id":"home",ref:p("home"),children:e.jsx(pe,{isActive:t==="home",scrollVelocity:r})}),e.jsx("div",{id:"about","data-section-id":"about",ref:p("about"),children:e.jsx(ge,{isActive:t==="about",scrollVelocity:r})}),e.jsx("div",{"data-section-id":"vision1",ref:p("vision1"),children:e.jsx(U,{isActive:t==="vision1",image:"/transition1.jpeg",lines:[{words:"POWERED BY"},{words:"SMART TECHNOLOGIES",accent:!0}],subtext:"Wink integrates advanced matchmaking systems and structured meeting management tools to ensure precision, scalability, and efficiency — enhancing human expertise with intelligent infrastructure."})}),e.jsx("div",{id:"services","data-section-id":"services",ref:p("services"),children:e.jsx(ue,{isActive:t==="services",scrollVelocity:r})}),e.jsx("div",{"data-section-id":"vision2",ref:p("vision2"),children:e.jsx(U,{image:"/transition2.jpeg",lines:[{words:"EVERY MEETING IS"},{words:"DESIGNED TO CREATE"},{words:"GROWTH PARTNERSHIPS",accent:!0},{words:"AND LONG-TERM"},{words:"IMPACT.",accent:!0}]})}),e.jsx("div",{id:"packages","data-section-id":"packages",ref:p("packages"),children:e.jsx(ve,{isActive:t==="packages"})}),e.jsx("div",{"data-section-id":"stats",ref:p("stats"),children:e.jsx(be,{isActive:t==="stats"})}),e.jsx("div",{id:"events","data-section-id":"events",ref:p("events"),children:e.jsx(we,{isActive:t==="events"})}),e.jsx("div",{id:"engage"}),e.jsx("div",{id:"insights"}),e.jsx("div",{children:e.jsx(ae,{image:"/8.png",headline:"Growth Doesn’t Happen by Chance, It’s Designed.",subheadline:"Partner with Wink to build structured international opportunity ecosystems.",ctaLabel:"Talk to an Expert Now"})}),e.jsx(ie,{})]})}export{Ee as default};
