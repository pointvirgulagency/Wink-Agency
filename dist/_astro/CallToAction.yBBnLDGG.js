import{j as e,m as i}from"./footer.ypmBbdPt.js";const h=({image:a="/your-image.jpg",headline:s="Design Your International Program",subheadline:c="Let's explore how Wink can support your next growth initiative.",ctaLabel:l="Start a Conversation",logoLetter:d="W",accentColor:t="#00CEC1",bgDark:n="#0b2a35",btnVariant:b="outline",href:r=null,onCtaClick:o=null})=>{const p=()=>{if(o)return o();if(r)return window.location.href=r;window.dispatchEvent(new Event("openContactModal"))};return e.jsxs(e.Fragment,{children:[e.jsxs("section",{className:"ctab-section",children:[e.jsx("div",{className:"ctab-bg",style:{backgroundImage:`url(${a})`},"aria-hidden":"true"}),e.jsx("div",{className:"ctab-overlay","aria-hidden":"true"}),e.jsx("div",{className:"ctab-w-wrap","aria-hidden":"true",children:e.jsx("span",{className:"ctab-w-scaler",children:e.jsx("span",{className:"ctab-w-letter",style:{backgroundImage:`url(${a})`},children:d})})}),e.jsxs("div",{className:"ctab-content",children:[e.jsx(i.h2,{className:"ctab-headline",initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.7,ease:[.22,1,.36,1]},dangerouslySetInnerHTML:{__html:s}}),e.jsx(i.p,{className:"ctab-sub",initial:{opacity:0,y:14},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.6,delay:.15,ease:"easeOut"},children:c}),e.jsxs(i.button,{className:`ctab-btn${b==="filled"?" ctab-btn--filled":""}`,onClick:p,initial:{opacity:0,y:14},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.6,delay:.28,ease:"easeOut"},whileHover:{y:-2},whileTap:{scale:.97},children:[e.jsx("span",{children:l}),e.jsx("svg",{width:"14",height:"14",viewBox:"0 0 18 18",fill:"none",children:e.jsx("path",{d:"M3 9h12M11 5l4 4-4 4",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})]})]})]}),e.jsx("style",{children:`
        .ctab-section {
          position: relative;
          width: 90%;
          border-radius: 18px;
          overflow: hidden;
          display: flex;
          align-items: center;
          background-color: ${n};
          box-sizing: border-box;
          margin: 3rem auto;
          padding: clamp(2rem, 5vw, 3.5rem) 0;
        }

        .ctab-bg {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          filter: blur(4px);
          transform: scale(1.12);
          z-index: 0;
        }

        .ctab-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: ${n}cc;
        }

        .ctab-w-wrap {
          position: absolute;
          top: 0;
          bottom: 0;
          right: -23%;
          width: 75%;
          z-index: 2;
          pointer-events: none;
          container-type: size;
          overflow: visible;
          display: flex;
          align-items: flex-start;
          justify-content: center;
        }

        .ctab-w-scaler {
          display: block;
          transform: scaleX(1.9);
          transform-origin: right center;
          line-height: 1;
        }

        .ctab-w-letter {
          overflow: visible;
          display: block;
          font-family: 'Bebas Neue', sans-serif;
          font-weight: 800;
          font-size: 150cqh;
          line-height: 1;
          letter-spacing: 0em;
          color: transparent;
          background-size: cover;
          background-position: center;
          -webkit-background-clip: text;
          background-clip: text;
          white-space: nowrap;
          margin-top: -0.23em;
          user-select: none;
          background-size: 100% 100%;
          background-position: center;
          background-repeat: no-repeat;
        }

        .ctab-content {
          position: relative;
          z-index: 3;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding: 0 clamp(1.8rem, 5vw, 3.5rem);
          max-width: 65%;
        }

        .ctab-headline {
          font-size: clamp(1.3rem, 2.5vw, 4rem);
          font-weight: 900;
          line-height: 1.1;
          letter-spacing: 0.04em;
          color: #fff;
          margin: 0 0 0.65rem;
        }

        .ctab-sub {
          font-size: clamp(0.78rem, 1.1vw, 0.9rem);
          color: rgba(255,255,255,0.75);
          line-height: 1.65;
          margin: 0 0 1.65rem;
          max-width: 380px;
        }

        .ctab-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          background: transparent;
          color: #fff;
          border: 2px solid ${t};
          padding: 0.78rem 1.8rem;
          font-size: 0.67rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.16em;
          border-radius: 100px;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: box-shadow 0.3s ease;
        }

        .ctab-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: ${t};
          transform: translateX(-105%);
          transition: transform 0.42s cubic-bezier(0.22,1,0.36,1);
          z-index: 0;
        }

        .ctab-btn--filled {
          background: ${t};
          border-color: ${t};
        }

        .ctab-btn--filled::before {
          background: rgba(255,255,255,0.2);
        }

        .ctab-btn:hover::before { transform: translateX(0); }
        .ctab-btn:hover { box-shadow: 0 6px 30px rgba(0,206,193,0.4); }
        .ctab-btn span, .ctab-btn svg { position: relative; z-index: 1; }
        .ctab-btn svg { transition: transform 0.32s cubic-bezier(0.34,1.56,0.64,1); }
        .ctab-btn:hover svg { transform: translateX(3px); }

        @media (max-width: 768px) {
          .ctab-section {
            width: 92%;
            border-radius: 14px;
            padding: 2.2rem 0;
          }
          .ctab-w-wrap { width: 55%; right: -6%; }
          .ctab-content { max-width: 70%; }
          .ctab-headline { font-size: clamp(1.2rem, 5vw, 1.8rem); }
          .ctab-sub { font-size: 0.82rem; margin-bottom: 1.3rem; }
          .ctab-btn { padding: 0.85rem 1.5rem; font-size: 0.65rem; }
        }

        @media (max-width: 480px) {
          .ctab-section {
            width: 92%;
            padding: 2rem 0;
            border-radius: 12px;
          }
          .ctab-w-wrap { display: none; }
          .ctab-content {
            max-width: 100%;
            padding: 0 1.5rem;
          }
          .ctab-headline { font-size: 1.4rem; }
          .ctab-sub { font-size: 0.85rem; }
          .ctab-btn { width: 100%; justify-content: center; font-size: 0.7rem; padding: 1rem 1.5rem; }
        }
      `})]})};export{h as C};
