import React from "react";

const C = {
  navy: "#0A1628",
  blue: "#1B5EF7",
  blueLight: "#3B7BFF",
  violet: "#7C3AFF",
  offWhite: "#F8FAFF",
  slateLight: "#94A3B8",
  border: "#E2EBF8",
};

const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    html{scroll-behavior:smooth;font-size:16px}
    body{font-family:'DM Sans',sans-serif;background:${C.offWhite};color:${C.navy};overflow-x:hidden;line-height:1.6}
    h1,h2,h3,h4,h5{font-family:'Sora',sans-serif;line-height:1.2}
    a{text-decoration:none;color:inherit}
    ul{list-style:none}
    img{max-width:100%}
    button{cursor:pointer;border:none;background:none;font-family:'DM Sans',sans-serif}

    ::-webkit-scrollbar{width:6px}
    ::-webkit-scrollbar-track{background:${C.offWhite}}
    ::-webkit-scrollbar-thumb{background:${C.blueLight};border-radius:3px}

    .gradient-text{
      background:linear-gradient(135deg,${C.blue} 0%,${C.violet} 100%);
      -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text
    }
    .btn-primary{
      background:linear-gradient(135deg,${C.blue},${C.violet});
      color:#fff;padding:12px 28px;border-radius:50px;font-weight:600;font-size:15px;
      transition:all .3s ease;box-shadow:0 4px 20px rgba(27,94,247,.3);
      display:inline-flex;align-items:center;gap:8px;white-space:nowrap
    }
    .btn-primary:hover{transform:translateY(-2px);box-shadow:0 8px 30px rgba(27,94,247,.45)}
    .btn-secondary{
      background:transparent;color:${C.blue};padding:11px 27px;border-radius:50px;
      font-weight:600;font-size:15px;border:1.5px solid ${C.blue};
      transition:all .3s ease;display:inline-flex;align-items:center;gap:8px;white-space:nowrap
    }
    .btn-secondary:hover{background:${C.blue};color:#fff;transform:translateY(-2px)}
    .section-tag{
      display:inline-flex;align-items:center;gap:6px;
      background:linear-gradient(135deg,rgba(27,94,247,.08),rgba(124,58,255,.08));
      color:${C.blue};padding:6px 16px;border-radius:50px;font-size:13px;font-weight:600;
      border:1px solid rgba(27,94,247,.15);margin-bottom:16px;letter-spacing:.5px
    }
    .glass-card{
      background:rgba(255,255,255,0.75);backdrop-filter:blur(20px);
      border:1px solid rgba(255,255,255,0.9);border-radius:20px;
      box-shadow:0 8px 40px rgba(10,22,40,.07)
    }
    .reveal{opacity:0;transform:translateY(30px);transition:all .7s cubic-bezier(.16,1,.3,1)}
    .reveal.visible{opacity:1;transform:translateY(0)}
    .reveal-left{opacity:0;transform:translateX(-40px);transition:all .7s cubic-bezier(.16,1,.3,1)}
    .reveal-left.visible{opacity:1;transform:translateX(0)}
    .reveal-right{opacity:0;transform:translateX(40px);transition:all .7s cubic-bezier(.16,1,.3,1)}
    .reveal-right.visible{opacity:1;transform:translateX(0)}

    .service-card{
      background:#fff;border-radius:20px;padding:32px;border:1px solid ${C.border};
      transition:all .35s ease;cursor:pointer;position:relative;overflow:hidden
    }
    .service-card::before{
      content:'';position:absolute;inset:0;background:linear-gradient(135deg,${C.blue},${C.violet});
      opacity:0;transition:opacity .35s
    }
    .service-card:hover{transform:translateY(-8px);box-shadow:0 20px 60px rgba(27,94,247,.15);border-color:transparent}
    .service-card:hover::before{opacity:1}
    .service-card:hover *{color:#fff!important;position:relative;z-index:1}
    .service-card .icon-wrap{position:relative;z-index:1}
    .service-card .sc-content{position:relative;z-index:1}

    .testimonial-card{
      background:#fff;border-radius:24px;padding:36px;border:1px solid ${C.border};
      transition:all .3s
    }
    .testimonial-card:hover{box-shadow:0 16px 50px rgba(27,94,247,.1);transform:translateY(-4px)}

    .bg-mesh{
      background:radial-gradient(ellipse 80% 60% at 50% -10%,rgba(27,94,247,.12) 0%,transparent 70%),
        radial-gradient(ellipse 50% 40% at 90% 60%,rgba(124,58,255,.08) 0%,transparent 60%),
        ${C.offWhite}
    }
    .footer-bg{background:${C.navy}}
    .divider{height:1px;background:linear-gradient(90deg,transparent,${C.border},transparent);margin:0}
  `}</style>
);

export default GlobalStyle;