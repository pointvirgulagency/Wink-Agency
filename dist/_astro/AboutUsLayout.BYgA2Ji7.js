import{j as e,m as i,u as g,A as h,H as y,F as _}from"./footer.ypmBbdPt.js";import{r as l}from"./index.Aybnhu_z.js";import{u as x}from"./use-transform.B7vn_YDI.js";import{C as j}from"./CallToAction.yBBnLDGG.js";const k=()=>window.dispatchEvent(new CustomEvent("openContactModal")),s=[{year:"2010",label:"The Beginning",description:"Wink was founded in 2010 with a simple mission: helping companies expand internationally through hands-on business development support and strategic connections. As global markets became more complex and opportunities more fragmented, we realized that what companies truly needed was not just advice — but access to the right people."},{year:"2014",label:"The Matchmaking Focus",description:"In 2014, Wink evolved into a specialized B2B matchmaking agency, focusing on designing and organizing high-value business meetings between qualified partners across international markets. Over the years, this expertise has led to the facilitation of thousands of meetings across multiple industries and countries."},{year:"2026",label:"The Technology Shift",description:"Today, we are entering a new chapter. In 2026, Wink is integrating its proprietary meeting-management platform to power the way business meetings are sourced, scheduled, and managed during international events and trade missions — combining human intelligence with digital efficiency."},{year:"→",label:"Looking Ahead",description:"Looking forward, our ambition is to go even further: building structured trade and capital platforms that connect companies, investors, and markets through curated international corridors."}],N=[{title:"+15 Years of Experience",desc:"International Business Development Experience",style:"lines"},{title:"Global Network",desc:"Across Europe, Africa, Asia, America & the Middle East",style:"clean"},{title:"B2B Meetings",desc:"Curated Meetings Organized Worldwide",style:"image",bgImage:"/14.jpeg"},{title:"Strategic Programs",desc:"Connecting Buyers & Suppliers Across Markets",style:"geo"}],z=()=>{const[t,r]=l.useState(null),o=[{cx:260,cy:210,label:"Americas",id:"americas"},{cx:520,cy:170,label:"Europe",id:"europe"},{cx:710,cy:210,label:"Asia",id:"asia"},{cx:550,cy:270,label:"Africa",id:"africa"},{cx:620,cy:215,label:"Middle East",id:"me"}];return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"wmap-wrap",children:[e.jsx("div",{className:"wmap-canvas-wrap",children:e.jsxs("svg",{viewBox:"150 80 700 350",className:"wmap-svg",children:[e.jsx("image",{href:"https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg",x:"0",y:"0",width:"1000",height:"500",style:{filter:"brightness(0) invert(20%) sepia(5%) opacity(0.3)"}}),o.map(a=>e.jsx("circle",{cx:a.cx,cy:a.cy,r:t===a.id?"9":"6",className:`dot ${t===a.id?"is-active":""}`,onMouseEnter:()=>r(a.id),onMouseLeave:()=>r(null)},a.id))]})}),e.jsx("div",{className:"wmap-tags",children:o.map(a=>e.jsx("span",{className:`tag ${t===a.id?"tag-active":""}`,onMouseEnter:()=>r(a.id),onMouseLeave:()=>r(null),children:a.label},a.id))})]}),e.jsx("style",{children:`
                .wmap-wrap {
                    flex-shrink: 0;
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                    width: 100%;
                    max-width: 520px;
                }
                .wmap-canvas-wrap {
                    position: relative;
                    width: 100%;
                    border-radius: 16px;
                    overflow: hidden;
                    background: #cfcfcf;
                }
                .wmap-svg { display: block; width: 100%; height: auto; }

                .dot {
                    fill: #0b4a5a;
                    stroke: #ffffff;
                    stroke-width: 2;
                    opacity: 0.4;
                    transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
                    cursor: pointer;
                }
                .dot.is-active {
                    fill: #00c2d1;
                    opacity: 1;
                    stroke-width: 4;
                    filter: drop-shadow(0 0 8px var(--color-one));
                }
                .wmap-tags {
                    display: flex;
                    justify-content: center;
                    flex-wrap: wrap;
                    gap: 1.2rem;
                }
                .tag {
                    font-size: 0.7rem;
                    font-weight: 800;
                    letter-spacing: 0.15em;
                    text-transform: uppercase;
                    color: var(--color-third);
                    opacity: 0.4;
                    border-bottom: 1px solid transparent;
                    padding-bottom: 4px;
                    transition: all 0.3s ease;
                    cursor: pointer;
                }
                .tag:hover, .tag-active {
                    color: var(--color-one);
                    opacity: 1;
                    border-color: var(--color-one);
                }

                @media (max-width: 860px) {
                    .wmap-wrap { width: 100%; max-width: 100%; }
                }
            `})]})},C=()=>{const[t,r]=l.useState(0);return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"mtl-wrap",children:[e.jsx("div",{className:"mtl-tabs",children:s.map((o,a)=>e.jsx("button",{className:`mtl-tab ${t===a?"mtl-tab--active":""}`,onClick:()=>r(a),children:o.year},a))}),e.jsx(h,{mode:"wait",children:e.jsxs(i.div,{className:"mtl-panel",initial:{opacity:0,y:12},animate:{opacity:1,y:0},exit:{opacity:0,y:-12},transition:{duration:.35,ease:[.22,1,.36,1]},children:[e.jsxs("span",{className:"mtl-eyebrow",children:[String(t+1).padStart(2,"0")," / ",String(s.length).padStart(2,"0")]}),e.jsx("h4",{className:"mtl-year-big",children:s[t].year}),e.jsx("h3",{className:"mtl-title",children:s[t].label}),e.jsx("p",{className:"mtl-desc",children:s[t].description})]},t)})]}),e.jsx("style",{children:`
                .mtl-wrap { padding: 2rem 1.5rem; }
                .mtl-tabs {
                    display: flex;
                    gap: 0.5rem;
                    flex-wrap: wrap;
                    margin-bottom: 1.5rem;
                }
                .mtl-tab {
                    background: rgba(0,206,193,0.06);
                    border: 1px solid rgba(0,206,193,0.15);
                    color: var(--color-third);
                    font-size: 0.72rem;
                    font-weight: 800;
                    letter-spacing: 0.1em;
                    padding: 0.5rem 1rem;
                    border-radius: 100px;
                    cursor: pointer;
                    opacity: 0.5;
                    transition: all 0.25s ease;
                    font-family: 'Montserrat', sans-serif;
                }
                .mtl-tab--active {
                    background: rgba(0,206,193,0.15);
                    border-color: var(--color-one, #00CEC1);
                    color: var(--color-one, #00CEC1);
                    opacity: 1;
                }
                .mtl-panel {
                    background: rgba(0,206,193,0.025);
                    border: 1px solid rgba(0,206,193,0.07);
                    border-top: 2px solid var(--color-one, #00CEC1);
                    border-radius: 0 0 12px 12px;
                    padding: 1.5rem 1.25rem;
                    display: flex;
                    flex-direction: column;
                    gap: 0.6rem;
                }
                .mtl-eyebrow { font-size: 0.58rem; font-weight: 700; letter-spacing: 0.28em; text-transform: uppercase; color: var(--color-one, #00CEC1); opacity: 0.65; font-family: 'Montserrat', sans-serif; }
                .mtl-year-big { font-size: 3rem; font-weight: 900; letter-spacing: -0.04em; color: var(--color-third); line-height: 0.88; margin: 0; opacity: 0.1; font-family: 'Montserrat', sans-serif; }
                .mtl-title { font-size: 1.3rem; font-weight: 900; color: var(--color-third); margin: 0; letter-spacing: -0.025em; text-transform: uppercase; line-height: 1.1; font-family: 'Montserrat', sans-serif; }
                .mtl-desc { font-size: 0.88rem; color: var(--color-third); opacity: 0.58; line-height: 1.9; margin: 0; font-family: 'Montserrat', sans-serif; }
            `})]})},M=()=>{const[t,r]=l.useState(null),[o,a]=l.useState(-1),[f,u]=l.useState(!1),b=l.useRef(null);l.useEffect(()=>{const c=()=>u(window.innerWidth<=860);return c(),window.addEventListener("resize",c),()=>window.removeEventListener("resize",c)},[]);const{scrollYProgress:p}=g({target:b,offset:["start start","end end"]}),w=x(p,[.01,.99],["0%","100%"]);if(l.useEffect(()=>p.on("change",c=>{if(c<.01){r(null),a(-1);return}const n=Math.min((c-.01)/.98,1),m=Math.min(Math.floor(n*s.length),s.length-1);r(m),a(v=>Math.max(v,m))}),[p]),f)return e.jsx(C,{});const d=c=>c<=o+1;return e.jsx("div",{className:"tl-outer",ref:b,children:e.jsx("div",{className:"tl-sticky",children:e.jsxs("div",{className:"tl-inner",children:[e.jsxs("div",{className:"tl-track",children:[e.jsx("div",{className:"tl-line-bg"}),e.jsx(i.div,{className:"tl-line-fill",style:{width:w}}),s.map((c,n)=>e.jsxs("button",{className:`tl-node ${t===n?"tl-node--active":""} ${n<=o?"tl-node--past":""} ${d(n)?"":"tl-node--locked"}`,onClick:()=>{d(n)&&(r(n),a(m=>Math.max(m,n)))},disabled:!d(n),children:[t===n&&e.jsx("div",{className:"tl-dot-glow"}),e.jsx("div",{className:"tl-dot",children:d(n)?e.jsx("div",{className:"tl-dot-inner"}):e.jsx("div",{className:"tl-dot-lock"})}),e.jsx("span",{className:"tl-year",children:d(n)?c.year:"—"}),e.jsx("span",{className:"tl-label",children:d(n)?c.label:"..."})]},n))]}),e.jsx("div",{className:"tl-content-area",children:e.jsx(h,{mode:"wait",children:t===null?e.jsxs(i.div,{className:"tl-hint",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},children:[e.jsx(i.div,{animate:{y:[0,8,0]},transition:{duration:1.5,repeat:1/0,ease:"easeInOut"},style:{fontSize:"1.6rem"},children:"↓"}),e.jsx("span",{children:"Scroll to explore our story"})]},"hint"):e.jsx(i.div,{className:"tl-panel",initial:{opacity:0,y:20},animate:{opacity:1,y:0},exit:{opacity:0,y:-12},transition:{duration:.5,ease:[.22,1,.36,1]},children:e.jsxs("div",{className:"tl-panel-inner",children:[e.jsxs("span",{className:"tl-panel-eyebrow",children:[String(t+1).padStart(2,"0")," / ",String(s.length).padStart(2,"0")]}),e.jsx("h4",{className:"tl-panel-year-big",children:s[t].year}),e.jsx("h3",{className:"tl-panel-title",children:s[t].label}),e.jsx("p",{className:"tl-panel-desc",children:s[t].description})]})},t)})})]})})})},E=()=>e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"glance-wrap",children:[e.jsxs(i.div,{className:"glance-header",initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.6},children:[e.jsx("p",{className:"glance-eyebrow",children:"Wink at a Glance"}),e.jsxs("h2",{className:"glance-title",children:["What ",e.jsx("span",{className:"glance-accent",children:"Defines"})," WINK"]})]}),e.jsx("div",{className:"glance-grid",children:N.map((t,r)=>e.jsxs(i.div,{className:`glance-card glance-card--${t.style}`,style:t.style==="image"?{"--card-bg":`url(${t.bgImage})`}:{},initial:{opacity:0,y:28},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.55,delay:r*.08,ease:[.22,1,.36,1]},children:[t.style==="lines"&&e.jsx("div",{className:"glance-lines-bg",children:[...Array(8)].map((o,a)=>e.jsx("span",{className:"glance-line",style:{"--li":a}},a))}),t.style==="image"&&e.jsx("div",{className:"glance-img-overlay"}),t.style==="geo"&&e.jsx("div",{className:"glance-geo-bg",children:e.jsxs("svg",{viewBox:"0 0 200 280",fill:"none",className:"glance-geo-svg",children:[e.jsx("circle",{cx:"160",cy:"220",r:"90",stroke:"rgba(0,206,193,0.18)",strokeWidth:"1.5"}),e.jsx("circle",{cx:"160",cy:"220",r:"60",stroke:"rgba(0,206,193,0.12)",strokeWidth:"1"}),e.jsx("rect",{x:"110",y:"170",width:"80",height:"80",rx:"4",stroke:"rgba(0,206,193,0.2)",strokeWidth:"1.2",transform:"rotate(22 150 210)"}),e.jsx("circle",{cx:"60",cy:"240",r:"5",fill:"rgba(0,206,193,0.35)"}),e.jsx("circle",{cx:"40",cy:"260",r:"2.5",fill:"rgba(0,206,193,0.2)"}),e.jsx("path",{d:"M20 180 L50 130 L80 180 Z",stroke:"rgba(0,206,193,0.15)",strokeWidth:"1.2",fill:"none"})]})}),e.jsxs("div",{className:"glance-card-content",children:[e.jsxs("div",{className:"glance-top",children:[e.jsx("span",{className:"glance-card-title",children:t.title}),e.jsx("p",{className:"glance-desc",children:t.desc})]}),e.jsx("div",{className:"glance-bottom",children:e.jsx("span",{className:"glance-arrow",children:e.jsx("svg",{width:"14",height:"14",viewBox:"0 0 18 18",fill:"none",children:e.jsx("path",{d:"M3 15L15 3M15 3H7M15 3v8",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})})})})]})]},r))})]}),e.jsx("style",{children:`
            .glance-wrap { position: relative; z-index: 2; max-width: 1240px; margin: clamp(4rem,8vw,7rem) auto 0; display: flex; flex-direction: column; gap: 2.5rem; }
            .glance-header { display: flex; flex-direction: column; gap: 0.3rem; }
            .glance-eyebrow { font-size: 0.67rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.3em; color: var(--color-one, #00CEC1); opacity: 0.7; margin: 0; }
            .glance-title { font-size: clamp(1.8rem, 3.5vw, 2.8rem); font-weight: 900; color: var(--color-third); margin: 0; letter-spacing: -0.03em; }
            .glance-accent { color: var(--color-one, #00CEC1); }
            .glance-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; }
            .glance-card { background: #07283d; border-radius: 18px; min-height: 240px; display: flex; flex-direction: column; position: relative; overflow: hidden; transition: transform 0.35s ease, box-shadow 0.35s ease; cursor: default; }
            .glance-card:hover { transform: translateY(-6px); box-shadow: 0 28px 70px rgba(0,0,0,0.4); }
            .glance-lines-bg { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
            .glance-line { position: absolute; left: calc(-40% + var(--li) * 18%); top: -20%; width: 3px; height: 160%; background: rgba(0,206,193,0.12); transform: rotate(-28deg); transform-origin: top center; border-radius: 2px; transition: background 0.35s ease; }
            .glance-line:nth-child(odd) { width: 6px; background: rgba(0,206,193,0.07); }
            .glance-card--lines:hover .glance-line { background: rgba(0,206,193,0.22); }
            .glance-card--image { background: #07283d; background-image: var(--card-bg); background-size: cover; background-position: center; }
            .glance-img-overlay { position: absolute; inset: 0; z-index: 0; background: linear-gradient(to right, rgba(7,40,61,0.88) 0%, rgba(7,40,61,0.6) 55%, rgba(7,40,61,0.15) 100%); border-radius: 18px; }
            .glance-geo-bg { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
            .glance-geo-svg { position: absolute; bottom: -10px; right: -10px; width: 75%; height: auto; }
            .glance-card-content { position: relative; z-index: 1; display: flex; flex-direction: column; justify-content: space-between; flex: 1; padding: 1.8rem 1.5rem 1.4rem; }
            .glance-top { display: flex; flex-direction: column; gap: 0.5rem; }
            .glance-card-title { font-size: clamp(1.1rem, 1.8vw, 1.5rem); font-weight: 800; letter-spacing: -0.02em; color: #ffffff; line-height: 1.15; font-family: 'Montserrat', sans-serif; }
            .glance-desc { font-size: 0.78rem; font-weight: 500; color: rgba(255,255,255,0.6); line-height: 1.6; margin: 0.3rem 0 0; font-family: 'Montserrat', sans-serif; }
            .glance-bottom { display: flex; align-items: center; margin-top: 1.2rem; }
            .glance-arrow { width: 30px; height: 30px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.2); display: flex; align-items: center; justify-content: center; color: rgba(255,255,255,0.65); transition: all 0.25s ease; flex-shrink: 0; }
            .glance-card:hover .glance-arrow { border-color: var(--color-one,#00CEC1); color: var(--color-one,#00CEC1); background: rgba(0,206,193,0.12); }

            @media (max-width: 1000px) { .glance-grid { grid-template-columns: repeat(2, 1fr); } }
            @media (max-width: 560px) {
                .glance-grid { grid-template-columns: 1fr; }
                .glance-card { min-height: 180px; }
            }
        `})]}),S=[{id:"B1",side:"left",tag:"Core Statement",title:"Building the Next Generation of Growth Platforms",short:"Wink is building the next generation of international growth platforms connecting high-growth markets through strategic trade and investment ecosystems.",full:null,image:"/2.png"},{id:"B2",side:"right",tag:"Programs & Approach",title:"Structured Programs. Measurable Impact.",short:"We design and operate structured international programs that bring together institutions, companies, investors, and decision-makers — transforming cross-border ambition into measurable economic impact.",full:"From multi-market trade acceleration initiatives and curated business forums to capital connection programs powered by smart technology, Wink goes beyond traditional matchmaking to architect scalable pathways for market expansion and long-term growth.",image:"/3.png"},{id:"B3",side:"left",tag:"Differentiation",title:"Precision. Networks. Intelligence.",short:"What differentiates Wink is our ability to combine curated networks, disciplined execution, and technology-driven intelligence to structure international opportunities with precision and purpose.",full:null,image:"/4.png"},{id:"B4",side:"right",tag:"Global Footprint",title:"Trusted Global Operator",short:"With active operations across the Middle East, Africa, Europe, and other dynamic regions, Wink is evolving into a trusted global operator shaping how markets connect, collaborate, and grow.",full:null,image:"/5.png"}],W=({block:t})=>{const[r,o]=l.useState(!1);return e.jsxs(i.div,{className:"abt-row","data-side":t.side,initial:{opacity:0,y:48},whileInView:{opacity:1,y:0},viewport:{once:!0,margin:"-80px"},transition:{duration:.85,delay:.05,ease:[.22,1,.36,1]},children:[e.jsxs("div",{className:"abt-row__visual",children:[e.jsx("img",{src:t.image,alt:t.title,className:"abt-row__img"}),e.jsx("div",{className:`abt-row__img-fade abt-row__img-fade--${t.side}`})]}),e.jsxs("div",{className:"abt-row__text",children:[e.jsx("span",{className:"abt-row__tag",children:t.tag}),e.jsx("h3",{className:"abt-row__title",children:t.title}),e.jsx("div",{className:"abt-row__rule"}),e.jsx("p",{className:"abt-row__short",children:t.short}),e.jsx(h,{children:r&&t.full&&e.jsx(i.p,{className:"abt-row__expanded",initial:{opacity:0,height:0},animate:{opacity:1,height:"auto"},exit:{opacity:0,height:0},transition:{duration:.42,ease:[.22,1,.36,1]},children:t.full})}),t.full&&e.jsx("button",{className:"abt-row__more",onClick:()=>o(a=>!a),children:r?"Read less ↑":"Read more ↓"})]})]})},A=()=>e.jsxs(e.Fragment,{children:[e.jsxs("section",{className:"hero-section",children:[e.jsxs("div",{className:"hero-bg",children:[e.jsx("div",{className:"hero-bg__orb-a"}),e.jsx("div",{className:"hero-bg__orb-b"}),e.jsx("div",{className:"hero-bg__dots"}),e.jsx("div",{className:"hero-bg__ring"}),e.jsx("div",{className:"hero-bg__ring-2"})]}),e.jsxs("div",{className:"hero-inner",children:[e.jsxs(i.div,{className:"hero-eyebrow",initial:{opacity:0,x:-20},animate:{opacity:1,x:0},transition:{duration:.7,ease:[.22,1,.36,1]},children:[e.jsx("div",{className:"hero-eyebrow__line"}),e.jsx("span",{className:"hero-eyebrow__text",children:"About Us"})]}),e.jsxs(i.h1,{className:"hero-headline",initial:{opacity:0,y:40},animate:{opacity:1,y:0},transition:{duration:.9,delay:.1,ease:[.22,1,.36,1]},children:["WINK —",e.jsx("br",{}),e.jsx("em",{children:"International"}),e.jsx("br",{}),"Growth Platform Builder"]}),e.jsx(i.p,{className:"hero-subline",initial:{opacity:0,y:24},animate:{opacity:1,y:0},transition:{duration:.8,delay:.25,ease:[.22,1,.36,1]},children:"Connecting decision-makers through carefully curated business experiences."}),e.jsx(i.div,{className:"hero-cta-row",initial:{opacity:0,y:16},animate:{opacity:1,y:0},transition:{duration:.7,delay:.4,ease:[.22,1,.36,1]},children:e.jsx("a",{href:"/Programs",className:"hero-cta__primary",children:"Start Your Program →"})})]})]}),e.jsx("style",{children:`
            .hero-section { position: relative; min-height: 100vh; display: flex; flex-direction: column; justify-content: center; padding: clamp(5rem,9vw,9rem) clamp(1.5rem,7vw,8rem) clamp(3rem,5vw,5rem); overflow: hidden; background-color: var(--color-two); }
            .hero-bg { position: absolute; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }
            .hero-bg__orb-a { position: absolute; border-radius: 50%; filter: blur(120px); width: 70vw; height: 70vw; top: -20%; left: -15%; background: radial-gradient(circle, rgba(0,206,193,0.07) 0%, transparent 70%); }
            .hero-bg__orb-b { position: absolute; border-radius: 50%; filter: blur(100px); width: 50vw; height: 50vw; bottom: -10%; left: 60%; background: radial-gradient(circle, rgba(0,63,92,0.25) 0%, transparent 70%); }
            .hero-bg__dots { position: absolute; inset: 0; background-image: radial-gradient(circle, rgba(0,206,193,0.045) 1px, transparent 1px); background-size: 38px 38px; }
            .hero-bg__ring { position: absolute; width: min(600px,60vw); height: min(600px,60vw); border-radius: 50%; border: 1px solid rgba(0,206,193,0.06); top: 50%; left: 60%; transform: translateY(-50%); }
            .hero-bg__ring-2 { position: absolute; width: min(900px,85vw); height: min(900px,85vw); border-radius: 50%; border: 1px solid rgba(0,206,193,0.03); top: 50%; left: 45%; transform: translateY(-50%); }
            .hero-inner { position: relative; z-index: 2; max-width: 1240px; margin: 0 auto; width: 100%; }
            .hero-eyebrow { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1.6rem; }
            .hero-eyebrow__line { width: 28px; height: 1px; background: var(--color-one,#00cec1); opacity: 0.6; }
            .hero-eyebrow__text { font-size: 0.65rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.38em; color: var(--color-one,#00cec1); opacity: 0.7; }
            .hero-headline { font-size: clamp(2rem, 5.5vw, 4.8rem); font-weight: 900; line-height: 0.92; letter-spacing: -0.04em; color: var(--color-third); text-transform: uppercase; margin: 0 0 1.4rem; }
            .hero-headline em { font-style: normal; color: var(--color-one,#00cec1); }
            .hero-subline { font-size: clamp(0.85rem,1.1vw,1rem); color: var(--color-third); opacity: 0.6; line-height: 1.8; max-width: 440px; margin: 0 0 2.4rem; }
            .hero-cta-row { display: flex; align-items: center; gap: 1.5rem; flex-wrap: wrap; }
            .hero-cta__primary { display: inline-flex; align-items: center; gap: 0.6rem; padding: 0.9rem 2.2rem; background: var(--color-one,#00cec1); color: rgba(4,18,28,1); font-size: 0.74rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.18em; border-radius: 6px; border: none; cursor: pointer; transition: all 0.25s; text-decoration: none; }
            .hero-cta__primary:hover { background: #00ede0; transform: translateY(-2px); box-shadow: 0 12px 40px rgba(0,206,193,0.3); }
            .hero-cta__secondary { font-size: 0.74rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.16em; color: var(--color-third); opacity: 0.4; text-decoration: none; border-bottom: 1px solid rgba(255,255,255,0.12); padding-bottom: 2px; transition: all 0.22s; }
            .hero-cta__secondary:hover { opacity: 0.8; border-color: rgba(255,255,255,0.3); }

            @media (max-width: 560px) {
                .hero-cta-row { flex-direction: column; align-items: flex-start; }
                .hero-cta__primary { width: 100%; justify-content: center; }
            }
        `})]}),I=()=>{const t=l.useRef(null),{scrollYProgress:r}=g({target:t,offset:["start end","end start"]}),o=x(r,[0,1],["0%","0%"]);return e.jsxs(e.Fragment,{children:[e.jsxs("section",{className:"abt-section",ref:t,id:"about",children:[e.jsxs(i.div,{className:"abt-bg",style:{y:o},children:[e.jsx("div",{className:"abt-bg__a"}),e.jsx("div",{className:"abt-bg__b"}),e.jsx("div",{className:"abt-bg__dots"})]}),e.jsxs("div",{className:"abt-header-block",children:[e.jsx(i.span,{className:"abt-header__eye",initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.6},children:"What We Do / About the Company"}),e.jsxs(i.h2,{className:"abt-header__h",initial:{opacity:0,y:28},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.7,delay:.08},children:["Our ",e.jsx("em",{children:"Story"})]})]}),e.jsx(M,{}),e.jsxs("div",{className:"abt-content-block",children:[e.jsx("div",{className:"abt-rows",children:S.map(a=>e.jsx(W,{block:a},a.id))}),e.jsx(E,{}),e.jsxs(i.div,{className:"abt-tagline",initial:{opacity:0,y:24},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.7,delay:.15},children:[e.jsxs("div",{className:"abt-tagline-left",children:[e.jsxs("p",{className:"abt-tagline__q",children:["At Wink, growth is not accidental,",e.jsx("br",{}),"It is architected."]}),e.jsx("button",{type:"button",onClick:k,className:"abt-cta__primary",children:"Work With Us →"})]}),e.jsx(z,{})]})]})]}),e.jsx("style",{children:`
                .abt-section { position: relative; overflow: visible; background-color: var(--color-two); transition: background-color 0.3s ease; }
                .abt-bg { position: absolute; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }
                .abt-bg__a { position: absolute; border-radius: 50%; filter: blur(100px); width: 60vw; height: 60vw; top: 0; left: -10%; background: radial-gradient(circle, rgba(0,206,193,0.055) 0%, transparent 70%); }
                .abt-bg__b { position: absolute; border-radius: 50%; filter: blur(100px); width: 50vw; height: 50vw; bottom: 0; left: 55%; background: radial-gradient(circle, rgba(0,63,92,0.2) 0%, transparent 70%); }
                .abt-bg__dots { position: absolute; inset: 0; background-image: radial-gradient(circle, rgba(0,206,193,0.045) 1px, transparent 1px); background-size: 38px 38px; }

                .abt-header-block { position: relative; z-index: 2; max-width: 1240px; margin: 0 auto; padding: clamp(4rem,7vw,7rem) clamp(1.5rem,7vw,8rem) clamp(3rem,5vw,4rem); display: flex; flex-direction: column; gap: 1.2rem; }
                .abt-header__eye { display: block; font-size: 0.67rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.38em; color: var(--color-third); opacity: 0.5; }
                .abt-header__h { font-size: clamp(2.5rem,7vw,6.5rem); font-weight: 900; line-height: 0.92; letter-spacing: -0.04em; color: var(--color-third); text-transform: uppercase; margin: 0; }
                .abt-header__h em { color: var(--color-third); font-style: normal; }

                .tl-outer { position: relative; height: ${(s.length+1)*100}vh; width: 100%; z-index: 2; }
                .tl-sticky { position: sticky; top: 0; height: 100vh; width: 100%; background: var(--color-two, #020d14); display: flex; align-items: center; justify-content: center; z-index: 2; }
                .tl-inner { width: 100%; max-width: 1240px; padding: 0 clamp(1.5rem,7vw,8rem); display: flex; flex-direction: column; gap: 2.5rem; }
                .tl-track { position: relative; display: flex; align-items: flex-start; justify-content: space-between; padding: 2rem 0 0; flex-shrink: 0; }
                .tl-line-bg { position: absolute; top: 2.72rem; left: 0; width: 100%; height: 1px; background: rgba(0,206,193,0.1); }
                .tl-line-fill { position: absolute; top: 2.72rem; left: 0; height: 1px; background: linear-gradient(90deg, var(--color-one,#00CEC1), rgba(0,206,193,0.35)); }
                .tl-node { position: relative; display: flex; flex-direction: column; align-items: center; gap: 0.55rem; flex: 1; background: none; border: none; cursor: pointer; padding: 0; transition: all 0.35s ease; }
                .tl-node--locked { opacity: 0.18; filter: blur(0.6px); cursor: default; }
                .tl-dot-glow { position: absolute; top: -22px; left: 50%; transform: translateX(-50%); width: 64px; height: 64px; border-radius: 50%; background: radial-gradient(circle, rgba(0,206,193,0.28) 0%, rgba(0,206,193,0.06) 55%, transparent 72%); pointer-events: none; z-index: 0; animation: tlGlow 2.2s ease-in-out infinite; }
                @keyframes tlGlow { 0%, 100% { transform: translateX(-50%) scale(1); opacity: 0.65; } 50% { transform: translateX(-50%) scale(1.3); opacity: 1; } }
                .tl-dot { width: 20px; height: 20px; border-radius: 50%; border: 1.5px solid rgba(0,206,193,0.2); display: flex; align-items: center; justify-content: center; background: var(--color-two,#020d14); transition: all 0.4s ease; position: relative; z-index: 1; }
                .tl-dot-inner { width: 7px; height: 7px; border-radius: 50%; background: rgba(0,206,193,0.35); transition: all 0.35s ease; }
                .tl-dot-lock { width: 5px; height: 5px; border-radius: 1px; background: rgba(0,206,193,0.15); }
                .tl-node--active .tl-dot { border-color: var(--color-one,#00CEC1); box-shadow: 0 0 0 5px rgba(0,206,193,0.12), 0 0 22px rgba(0,206,193,0.35); }
                .tl-node--active .tl-dot-inner { background: var(--color-one,#00CEC1); box-shadow: 0 0 12px rgba(0,206,193,0.85); width: 10px; height: 10px; }
                .tl-node--past .tl-dot { border-color: rgba(0,206,193,0.45); }
                .tl-node--past .tl-dot-inner { background: rgba(0,206,193,0.55); }
                .tl-year { font-size: 0.75rem; font-weight: 900; letter-spacing: 0.06em; color: var(--color-third); opacity: 0.28; transition: all 0.35s ease; font-family: 'Montserrat', sans-serif; }
                .tl-node--active .tl-year { color: var(--color-one,#00CEC1); opacity: 1; }
                .tl-node--past .tl-year { opacity: 0.55; }
                .tl-label { font-size: 0.55rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: var(--color-third); opacity: 0.18; text-align: center; max-width: 85px; line-height: 1.4; transition: all 0.35s ease; font-family: 'Montserrat', sans-serif; }
                .tl-node--active .tl-label { opacity: 0.9; }
                .tl-node--past .tl-label { opacity: 0.4; }
                .tl-content-area { min-height: 280px; display: flex; flex-direction: column; justify-content: center; }
                .tl-hint { display: flex; flex-direction: column; align-items: center; gap: 0.8rem; color: var(--color-third); opacity: 0.3; font-family: 'Montserrat', sans-serif; padding: 2rem 0; }
                .tl-hint span:last-child { font-size: 0.65rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.2em; }
                .tl-panel { border-top: 1px solid rgba(0,206,193,0.1); }
                .tl-panel-inner { background: rgba(0,206,193,0.025); border: 1px solid rgba(0,206,193,0.07); border-top: 2px solid var(--color-one,#00CEC1); border-radius: 0 0 12px 12px; padding: 2.5rem 2.8rem; display: flex; flex-direction: column; gap: 1rem; position: relative; overflow: hidden; }
                .tl-panel-inner::before { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse 50% 40% at 6% 12%, rgba(0,206,193,0.08) 0%, transparent 58%); pointer-events: none; }
                .tl-panel-eyebrow { font-size: 0.58rem; font-weight: 700; letter-spacing: 0.28em; text-transform: uppercase; color: var(--color-one,#00CEC1); opacity: 0.65; font-family: 'Montserrat', sans-serif; position: relative; z-index: 1; }
                .tl-panel-year-big { font-size: clamp(3rem,6vw,5.5rem); font-weight: 900; letter-spacing: -0.04em; color: var(--color-third); line-height: 0.88; margin: 0; opacity: 0.1; font-family: 'Montserrat', sans-serif; }
                .tl-panel-title { font-size: clamp(1.3rem,2.5vw,2rem); font-weight: 900; color: var(--color-third); margin: 0; letter-spacing: -0.025em; text-transform: uppercase; line-height: 1.1; font-family: 'Montserrat', sans-serif; position: relative; z-index: 1; }
                .tl-panel-desc { font-size: clamp(0.88rem,1.2vw,1rem); color: var(--color-third); opacity: 0.58; line-height: 1.9; margin: 0; max-width: 700px; font-family: 'Montserrat', sans-serif; position: relative; z-index: 1; }

                .abt-content-block { position: relative; z-index: 2; padding: clamp(4rem,7vw,7rem) clamp(1.5rem,7vw,8rem) clamp(6rem,11vw,11rem); }
                .abt-rows { max-width: 1240px; margin: 0 auto; display: flex; flex-direction: column; gap: clamp(3rem,6vw,5rem); }
                .abt-row { display: grid; grid-template-columns: 1fr 1fr; align-items: stretch; min-height: 340px; border-radius: 12px; overflow: hidden; }
                .abt-row[data-side="left"] .abt-row__visual { order: 1; }
                .abt-row[data-side="left"] .abt-row__text { order: 2; }
                .abt-row[data-side="right"] .abt-row__visual { order: 2; }
                .abt-row[data-side="right"] .abt-row__text { order: 1; }
                .abt-row__visual { position: relative; overflow: hidden; min-height: 280px; }
                .abt-row__img { width: 100%; height: 100%; object-fit: cover; object-position: center; display: block; transition: transform 0.8s ease; }
                .abt-row:hover .abt-row__img { transform: scale(1.04); }
                .abt-row__img-fade { position: absolute; inset: 0; pointer-events: none; }
                .abt-row__img-fade--left { background: linear-gradient(to right, transparent 30%, var(--color-two,#020d14) 100%); }
                .abt-row__img-fade--right { background: linear-gradient(to left, transparent 30%, var(--color-two,#020d14) 100%); }
                .abt-row__text { display: flex; flex-direction: column; justify-content: center; gap: 0; padding: 2.5rem 2.8rem; background: var(--color-two,#020d14); }
                .abt-row__tag { display: block; font-size: 0.63rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.22em; color: var(--color-third); opacity: 0.5; margin-bottom: 0.85rem; }
                .abt-row__title { font-size: clamp(1.25rem,2.2vw,1.85rem); font-weight: 800; color: var(--color-third); line-height: 1.15; letter-spacing: -0.03em; margin: 0 0 1.2rem; }
                .abt-row__rule { width: 34px; height: 2px; background: linear-gradient(90deg,var(--color-one,#00cec1),transparent); border-radius: 2px; margin-bottom: 1.4rem; }
                .abt-row__short { font-size: clamp(0.84rem,1vw,0.96rem); color: var(--color-third); line-height: 1.85; margin: 0; opacity: 0.7; }
                .abt-row__expanded { font-size: clamp(0.84rem,1vw,0.96rem); color: var(--color-third); line-height: 1.85; margin-top: 1rem; overflow: hidden; opacity: 0.7; }
                .abt-row__more { margin-top: 1.3rem; background: none; border: none; padding: 0; font-size: 0.68rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.15em; color: var(--color-third); opacity: 0.48; cursor: pointer; transition: opacity 0.2s; align-self: flex-start; }
                .abt-row__more:hover { opacity: 1; }

                .abt-tagline { max-width: 1240px; margin: clamp(5rem,9vw,9rem) auto 0; padding-top: clamp(2.5rem,5vw,5rem); border-top: 1px solid rgba(0,206,193,0.1); display: flex; align-items: center; gap: 4rem; }
                .abt-tagline-left { display: flex; flex-direction: column; gap: 1.5rem; flex: 1; min-width: 0; }
                .abt-tagline__q { font-size: clamp(1rem,2.1vw,1.75rem); font-weight: 900; text-transform: uppercase; letter-spacing: 0.04em; color: var(--color-third); line-height: 1.2; margin: 0; }
                .abt-cta__primary { display: inline-flex; align-items: center; gap: 0.55rem; padding: 0.9rem 2.2rem; background: var(--color-one,#00cec1); color: rgba(4,18,28,1); font-size: 0.76rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.16em; border-radius: 6px; border: none; cursor: pointer; transition: all 0.25s; text-decoration: none; width: fit-content; }
                .abt-cta__primary:hover { background: #00ede0; transform: translateY(-2px); box-shadow: 0 10px 36px rgba(0,206,193,0.28); }

                @media (max-width: 860px) {
                    .abt-row { grid-template-columns: 1fr; }
                    .abt-row[data-side="left"] .abt-row__visual,
                    .abt-row[data-side="right"] .abt-row__visual { order: 1; min-height: 200px; }
                    .abt-row[data-side="left"] .abt-row__text,
                    .abt-row[data-side="right"] .abt-row__text { order: 2; }
                    .abt-row__img-fade--left, .abt-row__img-fade--right { background: linear-gradient(to bottom, transparent 40%, var(--color-two,#020d14) 100%); }
                    .abt-row__text { padding: 1.8rem 1.5rem; }
                    .abt-tagline { flex-direction: column; gap: 2rem; align-items: flex-start; }
                    .abt-tagline-left { width: 100%; }
                    .abt-cta__primary { width: 100%; justify-content: center; }
                    .abt-content-block { padding: clamp(2rem,5vw,4rem) 1.25rem clamp(3rem,6vw,6rem); }
                }

                @media (max-width: 560px) {
                    .abt-header-block { padding: 3rem 1.25rem 2rem; }
                    .abt-row__text { padding: 1.5rem 1.25rem; }
                }
            `})]})},B=()=>e.jsxs(e.Fragment,{children:[e.jsx(A,{}),e.jsx(I,{})]}),Y=({activeSection:t=""})=>{const[r,o]=l.useState(()=>typeof window<"u"&&localStorage.getItem("theme")||"dark"),{scrollYProgress:a}=g();return l.useEffect(()=>{document.documentElement.setAttribute("data-theme",r)},[r]),e.jsxs(e.Fragment,{children:[e.jsx(y,{activeSection:t,scrollVelocity:0,scrollProgress:{on:()=>()=>{}},theme:r,setTheme:o}),e.jsx(B,{}),e.jsx(j,{image:"/7.png",headline:"Let’s Architect </br>Your  Next Growth Initiative",subheadline:"Join a global network of decision-makers shaping the future of international business.",ctaLabel:"Start the Conversation"}),e.jsx(_,{})]})};export{Y as default};
