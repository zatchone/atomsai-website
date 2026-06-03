import { useState, useEffect, useRef, useCallback } from "react";

/* ─── TAILWIND CDN injected via useEffect ─── */

/* ══════════════════════════════════════════════
   GLOBAL STYLES & KEYFRAMES
══════════════════════════════════════════════ */
const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Inter:wght@300;400;500&family=JetBrains+Mono:wght@300;400&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:#02040a;
  --bg1:#060c18;
  --bg2:#0a1120;
  --surface:#0e1624;
  --border:rgba(255,255,255,0.06);
  --border-hover:rgba(255,255,255,0.12);
  --text:#f0f4ff;
  --text2:rgba(180,200,230,0.65);
  --text3:rgba(120,150,190,0.4);
  --blue:#3b82f6;
  --blue2:#60a5fa;
  --teal:#14b8a6;
  --glow:rgba(59,130,246,0.15);
  --font-display:'Syne',sans-serif;
  --font-body:'Inter',sans-serif;
  --font-mono:'JetBrains Mono',monospace;
}
html{scroll-behavior:smooth;cursor:none}
body{background:var(--bg);color:var(--text);font-family:var(--font-body);overflow-x:hidden;-webkit-font-smoothing:antialiased}
::selection{background:rgba(59,130,246,0.3);color:#fff}
a{text-decoration:none;color:inherit;cursor:none}
button{cursor:none;font-family:var(--font-body)}
input,textarea,select{cursor:none;font-family:var(--font-body)}

/* Custom cursor */
#cursor-dot{
  position:fixed;width:8px;height:8px;background:#fff;border-radius:50%;
  pointer-events:none;z-index:9999;transform:translate(-50%,-50%);
  transition:transform 0.1s,width 0.2s,height 0.2s,opacity 0.2s;
  mix-blend-mode:difference;
}
#cursor-ring{
  position:fixed;width:40px;height:40px;border:1px solid rgba(255,255,255,0.4);
  border-radius:50%;pointer-events:none;z-index:9998;transform:translate(-50%,-50%);
  transition:width 0.3s cubic-bezier(0.25,0.46,0.45,0.94),
             height 0.3s cubic-bezier(0.25,0.46,0.45,0.94),
             border-color 0.3s,background 0.3s;
}
body.cursor-hover #cursor-dot{transform:translate(-50%,-50%) scale(0);opacity:0}
body.cursor-hover #cursor-ring{width:64px;height:64px;background:rgba(59,130,246,0.1);border-color:rgba(59,130,246,0.6)}
body.cursor-click #cursor-dot{transform:translate(-50%,-50%) scale(2)}
body.cursor-click #cursor-ring{transform:translate(-50%,-50%) scale(0.8)}

/* Three.js canvas */
#bg-canvas{position:fixed;inset:0;z-index:0;pointer-events:none}

/* Page wrapper */
#app-root{position:relative;z-index:1}

/* Scroll reveal */
.reveal{opacity:0;transform:translateY(28px);transition:opacity 0.7s cubic-bezier(0.16,1,0.3,1),transform 0.7s cubic-bezier(0.16,1,0.3,1)}
.reveal.visible{opacity:1;transform:translateY(0)}
.reveal-delay-1{transition-delay:0.08s}
.reveal-delay-2{transition-delay:0.16s}
.reveal-delay-3{transition-delay:0.24s}
.reveal-delay-4{transition-delay:0.32s}

/* Magnetic btn */
.mag-btn{transition:transform 0.3s cubic-bezier(0.23,1,0.32,1)}

/* Text shimmer */
@keyframes shimmer{
  0%{background-position:200% center}
  100%{background-position:-200% center}
}
.shimmer-text{
  background:linear-gradient(90deg,#60a5fa 0%,#fff 40%,#a78bfa 60%,#60a5fa 100%);
  background-size:200% auto;
  -webkit-background-clip:text;background-clip:text;
  -webkit-text-fill-color:transparent;
  animation:shimmer 4s linear infinite;
}

/* Glowing border on cards */
@keyframes borderGlow{
  0%,100%{opacity:0.4}50%{opacity:1}
}
.glow-card{
  position:relative;
  background:var(--surface);
  border:1px solid var(--border);
  border-radius:16px;
  overflow:hidden;
  transition:border-color 0.3s,transform 0.3s cubic-bezier(0.23,1,0.32,1);
}
.glow-card::before{
  content:'';position:absolute;inset:0;border-radius:inherit;
  background:radial-gradient(circle at var(--mx,50%) var(--my,50%),rgba(59,130,246,0.12) 0%,transparent 60%);
  opacity:0;transition:opacity 0.3s;pointer-events:none;
}
.glow-card:hover{border-color:rgba(59,130,246,0.35);transform:translateY(-2px)}
.glow-card:hover::before{opacity:1}

/* Number counter */
@keyframes countUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}

/* Typing cursor */
@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
.blink{animation:blink 1s step-end infinite}

/* Gradient line */
.gradient-line{
  height:1px;
  background:linear-gradient(90deg,transparent 0%,rgba(59,130,246,0.4) 30%,rgba(167,139,250,0.4) 70%,transparent 100%);
}

/* Smooth page transition */
.page-enter{animation:pageIn 0.4s cubic-bezier(0.16,1,0.3,1)}
@keyframes pageIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}

/* Scrollbar */
::-webkit-scrollbar{width:4px}
::-webkit-scrollbar-track{background:transparent}
::-webkit-scrollbar-thumb{background:rgba(59,130,246,0.3);border-radius:2px}

/* Focus states */
:focus-visible{outline:2px solid rgba(59,130,246,0.6);outline-offset:2px}
`;

/* ══════════════════════════════════════════════
   THREE.JS PARTICLE FIELD
══════════════════════════════════════════════ */
function useThreeBackground() {
  const mountedRef = useRef(false);
  useEffect(() => {
    if (mountedRef.current) return;
    mountedRef.current = true;
    const canvas = document.getElementById("bg-canvas");
    if (!canvas) return;

    // Minimal WebGL particle field without three.js import
    const gl = canvas.getContext("webgl", { antialias: true, alpha: true });
    if (!gl) return;

    let W = window.innerWidth, H = window.innerHeight;
    canvas.width = W; canvas.height = H;

    const VERT = `
      attribute vec3 aPos;
      attribute float aSize;
      attribute float aAlpha;
      uniform mat4 uMVP;
      uniform float uTime;
      varying float vAlpha;
      void main(){
        vec3 p=aPos;
        p.y+=sin(uTime*0.4+aPos.x*2.0)*0.08;
        p.x+=cos(uTime*0.3+aPos.z*1.5)*0.06;
        gl_Position=uMVP*vec4(p,1.0);
        gl_PointSize=aSize*(1.0+0.3*sin(uTime+aPos.x));
        vAlpha=aAlpha;
      }
    `;
    const FRAG = `
      precision mediump float;
      varying float vAlpha;
      void main(){
        float d=length(gl_PointCoord-0.5)*2.0;
        float a=smoothstep(1.0,0.3,d)*vAlpha;
        gl_FragColor=vec4(0.38,0.62,0.95,a);
      }
    `;

    function compileShader(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src); gl.compileShader(s); return s;
    }
    const prog = gl.createProgram();
    gl.attachShader(prog, compileShader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compileShader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog); gl.useProgram(prog);

    const N = 380;
    const pos = new Float32Array(N * 3);
    const sizes = new Float32Array(N);
    const alphas = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      pos[i*3]   = (Math.random()-0.5)*4;
      pos[i*3+1] = (Math.random()-0.5)*3;
      pos[i*3+2] = (Math.random()-0.5)*2 - 1;
      sizes[i]   = Math.random()*2+0.5;
      alphas[i]  = Math.random()*0.5+0.1;
    }

    const aBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, aBuf);
    gl.bufferData(gl.ARRAY_BUFFER, pos, gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog,"aPos");
    gl.enableVertexAttribArray(aPos); gl.vertexAttribPointer(aPos,3,gl.FLOAT,false,0,0);

    const sBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, sBuf);
    gl.bufferData(gl.ARRAY_BUFFER, sizes, gl.STATIC_DRAW);
    const aSz = gl.getAttribLocation(prog,"aSize");
    gl.enableVertexAttribArray(aSz); gl.vertexAttribPointer(aSz,1,gl.FLOAT,false,0,0);

    const alBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, alBuf);
    gl.bufferData(gl.ARRAY_BUFFER, alphas, gl.STATIC_DRAW);
    const aAl = gl.getAttribLocation(prog,"aAlpha");
    gl.enableVertexAttribArray(aAl); gl.vertexAttribPointer(aAl,1,gl.FLOAT,false,0,0);

    const uMVP = gl.getUniformLocation(prog,"uMVP");
    const uTime = gl.getUniformLocation(prog,"uTime");

    function ortho(l,r,b,t,n,f) {
      return new Float32Array([
        2/(r-l),0,0,0, 0,2/(t-b),0,0, 0,0,-2/(f-n),0,
        -(r+l)/(r-l),-(t+b)/(t-b),-(f+n)/(f-n),1
      ]);
    }

    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.clearColor(0,0,0,0);

    let raf, t0 = performance.now();
    function draw(ts) {
      const t = (ts - t0) * 0.001;
      gl.viewport(0,0,W,H);
      gl.clear(gl.COLOR_BUFFER_BIT);
      const asp = W/H;
      const m = ortho(-asp*1.5,asp*1.5,-1.5,1.5,-1,10);
      gl.uniformMatrix4fv(uMVP,false,m);
      gl.uniform1f(uTime,t);
      gl.drawArrays(gl.POINTS,0,N);
      raf = requestAnimationFrame(draw);
    }
    draw(performance.now());

    function resize() {
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W; canvas.height = H;
    }
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
}

/* ══════════════════════════════════════════════
   CUSTOM CURSOR
══════════════════════════════════════════════ */
function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({x:0,y:0});
  const ring = useRef({x:0,y:0});

  useEffect(() => {
    let raf;
    function onMove(e) {
      pos.current = {x: e.clientX, y: e.clientY};
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + "px";
        dotRef.current.style.top  = e.clientY + "px";
      }
    }
    function lerp(a,b,t){return a+(b-a)*t}
    function animate() {
      ring.current.x = lerp(ring.current.x, pos.current.x, 0.12);
      ring.current.y = lerp(ring.current.y, pos.current.y, 0.12);
      if (ringRef.current) {
        ringRef.current.style.left = ring.current.x + "px";
        ringRef.current.style.top  = ring.current.y + "px";
      }
      raf = requestAnimationFrame(animate);
    }
    animate();
    document.addEventListener("mousemove", onMove);

    const hoverEls = document.querySelectorAll("a,button,.mag-btn,.glow-card");
    hoverEls.forEach(el => {
      el.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
      el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
    });
    document.addEventListener("mousedown", () => document.body.classList.add("cursor-click"));
    document.addEventListener("mouseup", () => document.body.classList.remove("cursor-click"));
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <>
      <div id="cursor-dot" ref={dotRef}/>
      <div id="cursor-ring" ref={ringRef}/>
    </>
  );
}

/* ══════════════════════════════════════════════
   SCROLL REVEAL HOOK
══════════════════════════════════════════════ */
function useScrollReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if(e.isIntersecting) e.target.classList.add("visible"); }),
      {threshold: 0.12, rootMargin: "0px 0px -40px 0px"}
    );
    document.querySelectorAll(".reveal").forEach(el => io.observe(el));
    return () => io.disconnect();
  });
}

/* ══════════════════════════════════════════════
   MAGNETIC BUTTON
══════════════════════════════════════════════ */
function MagBtn({children, className="", onClick, style={}}) {
  const ref = useRef(null);
  function onMove(e) {
    const r = ref.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width/2);
    const dy = e.clientY - (r.top  + r.height/2);
    ref.current.style.transform = `translate(${dx*0.22}px,${dy*0.22}px)`;
  }
  function onLeave() { ref.current.style.transform = "translate(0,0)"; }
  return (
    <button
      ref={ref} className={"mag-btn "+className}
      onMouseMove={onMove} onMouseLeave={onLeave}
      onClick={onClick} style={style}
    >{children}</button>
  );
}

/* ══════════════════════════════════════════════
   GLOW CARD
══════════════════════════════════════════════ */
function GlowCard({children, className="", style={}, onClick}) {
  const ref = useRef(null);
  function onMove(e) {
    const r = ref.current.getBoundingClientRect();
    const x = ((e.clientX-r.left)/r.width*100).toFixed(1)+"%";
    const y = ((e.clientY-r.top)/r.height*100).toFixed(1)+"%";
    ref.current.style.setProperty("--mx",x);
    ref.current.style.setProperty("--my",y);
  }
  return (
    <div ref={ref} className={"glow-card "+className}
      onMouseMove={onMove} style={style} onClick={onClick}
    >{children}</div>
  );
}

/* ══════════════════════════════════════════════
   ANIMATED COUNTER
══════════════════════════════════════════════ */
function Counter({end, suffix="", duration=1800}) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      let start = null;
      function step(ts) {
        if (!start) start = ts;
        const p = Math.min((ts-start)/duration,1);
        setVal(Math.round(p*end));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }, {threshold:0.5});
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [end, duration]);
  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>;
}

/* ══════════════════════════════════════════════
   TYPEWRITER
══════════════════════════════════════════════ */
function Typewriter({words, speed=80}) {
  const [txt, setTxt] = useState("");
  const [wi, setWi] = useState(0);
  const [ci, setCi] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const w = words[wi];
    let timeout;
    if (!del && ci <= w.length) {
      timeout = setTimeout(() => { setTxt(w.slice(0,ci)); setCi(c=>c+1); }, speed);
    } else if (!del && ci > w.length) {
      timeout = setTimeout(() => setDel(true), 1800);
    } else if (del && ci > 0) {
      timeout = setTimeout(() => { setCi(c=>c-1); setTxt(w.slice(0,ci-1)); }, speed/2);
    } else {
      setDel(false); setWi(i=>(i+1)%words.length);
    }
    return () => clearTimeout(timeout);
  }, [ci, del, wi, words, speed]);
  return <span>{txt}<span className="blink" style={{color:"var(--blue2)"}}>|</span></span>;
}

/* ══════════════════════════════════════════════
   HEADER
══════════════════════════════════════════════ */
function Header({page, setPage}) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const nav = ["Home","About","Solutions","Accelerators","OpenClaw","Research","Implementation"];
  return (
    <header style={{
      position:"fixed",top:0,left:0,right:0,zIndex:500,
      background: scrolled ? "rgba(2,4,10,0.85)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
      transition:"all 0.4s cubic-bezier(0.16,1,0.3,1)",
      fontFamily:"var(--font-display)"
    }}>
      <div style={{maxWidth:1280,margin:"0 auto",padding:"0 2rem",height:62,display:"flex",alignItems:"center",gap:"1.5rem"}}>
        {/* Logo */}
        <button onClick={()=>setPage("home")} style={{
          display:"flex",alignItems:"center",gap:"0.6rem",background:"none",border:"none",
          padding:0,color:"var(--text)",flexShrink:0
        }}>
          <div style={{
            width:28,height:28,borderRadius:"50%",border:"2px solid rgba(255,255,255,0.8)",
            display:"flex",alignItems:"center",justifyContent:"center",position:"relative"
          }}>
            <div style={{width:8,height:8,borderRadius:"50%",background:"var(--blue2)"}}/>
            <div style={{position:"absolute",inset:-2,borderRadius:"50%",border:"1px solid rgba(59,130,246,0.3)",animation:"spin 6s linear infinite"}}/>
          </div>
          <span style={{fontSize:15,fontWeight:700,letterSpacing:"-0.02em"}}>AtomsAI</span>
        </button>

        {/* Nav */}
        <nav style={{display:"flex",flex:1,justifyContent:"center",gap:2}}>
          {nav.map(n => {
            const id = n.toLowerCase().replace(/\s/g,"");
            const active = page === id;
            return (
              <button key={n} onClick={()=>setPage(id)} style={{
                background:"none",border:"none",padding:"0.45rem 0.85rem",
                fontSize:13.5,fontWeight:active?500:400,
                color: active ? "var(--text)" : "var(--text2)",
                borderRadius:6,position:"relative",
                transition:"color 0.15s",fontFamily:"var(--font-body)",
                letterSpacing:"-0.01em"
              }}>
                {n}
                {active && <div style={{
                  position:"absolute",bottom:0,left:"50%",transform:"translateX(-50%)",
                  width:20,height:1,background:"var(--blue2)",borderRadius:1
                }}/>}
              </button>
            );
          })}
        </nav>

        {/* CTA */}
        <MagBtn
          onClick={()=>setPage("letsdiscuss")}
          style={{
            padding:"0.5rem 1.4rem",
            background:"linear-gradient(135deg,rgba(59,130,246,0.9),rgba(99,102,241,0.9))",
            border:"1px solid rgba(99,102,241,0.5)",borderRadius:8,
            fontSize:13.5,fontWeight:500,color:"#fff",letterSpacing:"-0.01em",
            boxShadow:"0 0 24px rgba(59,130,246,0.3)",flexShrink:0
          }}
        >Let's Discuss</MagBtn>
      </div>
    </header>
  );
}

/* ══════════════════════════════════════════════
   HOME — HERO
══════════════════════════════════════════════ */
function Hero({setPage}) {
  return (
    <section style={{
      minHeight:"100vh",display:"flex",flexDirection:"column",
      justifyContent:"center",alignItems:"center",textAlign:"center",
      padding:"80px 2rem 2rem",position:"relative",overflow:"hidden"
    }}>
      {/* Grid overlay */}
      <div style={{
        position:"absolute",inset:0,
        backgroundImage:"linear-gradient(rgba(59,130,246,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(59,130,246,0.04) 1px,transparent 1px)",
        backgroundSize:"60px 60px",
        maskImage:"radial-gradient(ellipse 80% 70% at 50% 40%,black 30%,transparent 100%)",
        pointerEvents:"none"
      }}/>

      {/* Radial glow */}
      <div style={{
        position:"absolute",top:"20%",left:"50%",transform:"translateX(-50%)",
        width:600,height:400,
        background:"radial-gradient(ellipse,rgba(59,130,246,0.12) 0%,rgba(99,102,241,0.06) 40%,transparent 70%)",
        filter:"blur(40px)",pointerEvents:"none"
      }}/>

      {/* Eyebrow */}
      <div className="reveal" style={{
        display:"inline-flex",alignItems:"center",gap:"0.5rem",
        background:"rgba(59,130,246,0.08)",border:"1px solid rgba(59,130,246,0.2)",
        borderRadius:20,padding:"0.35rem 1rem",marginBottom:"2rem",
        fontSize:12,fontWeight:500,color:"var(--blue2)",letterSpacing:"0.08em",textTransform:"uppercase"
      }}>
        <div style={{width:6,height:6,borderRadius:"50%",background:"var(--blue)",animation:"pulse 2s infinite"}}/>
        Applied AI Research & Implementation
      </div>

      {/* H1 */}
      <h1 className="reveal reveal-delay-1" style={{
        fontFamily:"var(--font-display)",
        fontSize:"clamp(3rem,7vw,6.5rem)",
        fontWeight:800,lineHeight:1.0,letterSpacing:"-0.04em",
        marginBottom:"1.5rem",maxWidth:900,
      }}>
        Your business moves<br/>
        at the speed of your{" "}
        <span className="shimmer-text">systems.</span>
      </h1>

      {/* Sub */}
      <p className="reveal reveal-delay-2" style={{
        fontSize:"clamp(1rem,2vw,1.2rem)",color:"var(--text2)",
        maxWidth:560,lineHeight:1.7,fontWeight:300,marginBottom:"2.5rem",
        fontFamily:"var(--font-body)"
      }}>
        We automate the messy, high-value work and architect<br/>
        the operating systems that make businesses truly AI-first.
      </p>

      {/* CTAs */}
      <div className="reveal reveal-delay-3" style={{display:"flex",gap:"0.85rem",flexWrap:"wrap",justifyContent:"center",marginBottom:"2.5rem"}}>
        <MagBtn
          onClick={()=>setPage("solutions")}
          style={{
            padding:"0.85rem 2rem",borderRadius:10,fontSize:14,fontWeight:500,
            background:"var(--text)",color:"var(--bg)",border:"none",letterSpacing:"-0.01em"
          }}
        >AI for SMBs →</MagBtn>
        <MagBtn
          onClick={()=>setPage("solutions")}
          style={{
            padding:"0.85rem 2rem",borderRadius:10,fontSize:14,fontWeight:400,
            background:"transparent",color:"var(--text)",
            border:"1px solid var(--border-hover)",letterSpacing:"-0.01em"
          }}
        >AI for Enterprises</MagBtn>
        <button onClick={()=>setPage("research")} style={{
          padding:"0.85rem 1.5rem",borderRadius:10,fontSize:14,fontWeight:400,
          background:"transparent",color:"var(--text2)",border:"none",
          fontFamily:"var(--font-body)"
        }}>Explore Research ↗</button>
      </div>

      {/* Trust badges */}
      <div className="reveal reveal-delay-4" style={{display:"flex",alignItems:"center",gap:"0.75rem",fontSize:12.5,color:"var(--text3)"}}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text3)" strokeWidth="1.5"><path d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" strokeLinecap="round" strokeLinejoin="round"/></svg>
        <span>Security-first by design:</span>
        {["SOC 2 Type II","HIPAA"].map(b=>(
          <span key={b} style={{
            background:"rgba(255,255,255,0.04)",border:"1px solid var(--border)",
            borderRadius:20,padding:"0.2rem 0.75rem",color:"var(--text2)",fontSize:12
          }}>{b}</span>
        ))}
      </div>

      {/* Scroll indicator */}
      <div style={{position:"absolute",bottom:"2.5rem",left:"50%",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:"0.5rem"}}>
        <span style={{fontSize:11,color:"var(--text3)",letterSpacing:"0.1em",textTransform:"uppercase"}}>scroll</span>
        <div style={{width:1,height:40,background:"linear-gradient(to bottom,var(--blue2),transparent)",animation:"scrollPulse 2s ease-in-out infinite"}}/>
      </div>

      <style>{`
        @keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.8)}}
        @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes scrollPulse{0%,100%{opacity:0.3}50%{opacity:1}}
      `}</style>
    </section>
  );
}

/* ══════════════════════════════════════════════
   STATS BAR
══════════════════════════════════════════════ */
function StatsBar() {
  const stats = [
    {n:250,s:"+",label:"Systems deployed"},
    {n:99.9,s:"%",label:"Uptime guarantee"},
    {n:48,s:"h",label:"Avg. time to MVP"},
    {n:12,s:"x",label:"Faster than in-house"},
  ];
  return (
    <div style={{
      borderTop:"1px solid var(--border)",borderBottom:"1px solid var(--border)",
      background:"rgba(6,12,24,0.8)",padding:"2.5rem 2rem"
    }}>
      <div style={{maxWidth:1100,margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"2rem"}}>
        {stats.map((s,i)=>(
          <div key={i} className="reveal" style={{textAlign:"center"}}>
            <div style={{
              fontFamily:"var(--font-display)",fontSize:"clamp(2rem,4vw,3rem)",
              fontWeight:800,letterSpacing:"-0.04em",
              background:"linear-gradient(135deg,#f0f4ff,rgba(96,165,250,0.9))",
              WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",marginBottom:"0.4rem"
            }}>
              <Counter end={s.n} suffix={s.s}/>
            </div>
            <div style={{fontSize:13,color:"var(--text3)",letterSpacing:"0.02em"}}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   WHAT YOU'LL BUILD
══════════════════════════════════════════════ */
function BuildSection() {
  const cards = [
    {n:"01",title:"Intelligence Layers",body:"Decision engines that learn from every interaction, evolving beyond automation into true cognitive partners."},
    {n:"02",title:"Production AI Systems",body:"End-to-end ML pipelines handling millions of requests with sub-second latency and 99.9% uptime."},
    {n:"03",title:"Enterprise Architectures",body:"Scalable systems that integrate with existing infrastructure while transforming how businesses operate."},
    {n:"04",title:"Research Implementations",body:"Bridge cutting-edge research papers to production reality, solving problems that don't have solutions yet."},
  ];
  return (
    <section style={{padding:"8rem 2rem",maxWidth:1100,margin:"0 auto"}}>
      <div className="reveal" style={{marginBottom:"1rem"}}>
        <span style={{fontSize:12,fontWeight:500,color:"var(--blue2)",letterSpacing:"0.1em",textTransform:"uppercase"}}>What You'll Build</span>
      </div>
      <h2 className="reveal reveal-delay-1" style={{
        fontFamily:"var(--font-display)",fontSize:"clamp(2rem,4vw,3.2rem)",
        fontWeight:700,letterSpacing:"-0.03em",marginBottom:"0.75rem",lineHeight:1.1
      }}>We're architecting intelligence.</h2>
      <p className="reveal reveal-delay-2" style={{fontSize:15,color:"var(--text2)",fontWeight:300,maxWidth:600,marginBottom:"3.5rem",lineHeight:1.7}}>
        Not demos. Not prototypes. Real systems that handle messy data, edge cases, and enterprise complexity at scale.
      </p>

      <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:1,background:"var(--border)",border:"1px solid var(--border)",borderRadius:16,overflow:"hidden"}}>
        {cards.map((c,i)=>(
          <GlowCard key={i} className={`reveal reveal-delay-${i%2+1}`} style={{borderRadius:0,border:"none"}}>
            <div style={{padding:"2.5rem"}}>
              <div style={{fontFamily:"var(--font-mono)",fontSize:11,color:"var(--text3)",marginBottom:"1.25rem",letterSpacing:"0.04em"}}>{c.n}</div>
              <h3 style={{fontFamily:"var(--font-display)",fontSize:19,fontWeight:600,letterSpacing:"-0.02em",marginBottom:"0.65rem"}}>{c.title}</h3>
              <p style={{fontSize:14,color:"var(--text2)",lineHeight:1.65,fontWeight:300}}>{c.body}</p>
            </div>
          </GlowCard>
        ))}
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   ROLES TERMINAL
══════════════════════════════════════════════ */
function RolesSection() {
  const [active, setActive] = useState(0);
  const roles = [
    {
      label:"Applied AI Engineers",
      title:"Build systems that think.",
      lines:[
        "You think from first principles, prototype rapidly, and understand that neural networks are tools, not magic.",
        "You'll architect systems that process terabytes of data, deploy models making millions of decisions daily, and build infrastructure that makes AI feel like magic to end users."
      ],
      tags:["PyTorch","MLOps","Distributed Systems","Evals"]
    },
    {
      label:"AI Researchers",
      title:"Theory that ships.",
      lines:[
        "You bridge theory and practice. You've seen research papers fail in production and know exactly why.",
        "You'll publish papers that matter, solve problems that haven't been solved, and turn theoretical breakthroughs into production systems that create billions in value."
      ],
      tags:["LLMs","Fine-tuning","NLP","RLHF"]
    },
    {
      label:"Systems Architects",
      title:"Scale without limits.",
      lines:[
        "You optimize for the right metrics. You choose tools based on requirements, not trends. You know when NOT to use an LLM.",
        "You'll design systems that scale from startup to enterprise, handle complexity that breaks most architectures, and create technical foundations that enable impossible things."
      ],
      tags:["Kubernetes","Data Pipelines","Security","Cost Optimization"]
    }
  ];
  const r = roles[active];

  // Matrix rain
  const matrixRef = useRef(null);
  useEffect(() => {
    if (!matrixRef.current) return;
    const words = ["const","async","await","=>","{}","[]","import","export","type","interface","void","null","true","false","0x1a","0b1101","∇","∫","σ","λ","μ"];
    let txt = "";
    for (let i=0;i<120;i++) txt += words[Math.floor(Math.random()*words.length)]+" "+(Math.random()>.55?"\n":"");
    matrixRef.current.textContent = txt;
  }, [active]);

  return (
    <section style={{padding:"6rem 2rem",background:"linear-gradient(to bottom,var(--bg),var(--bg1))"}}>
      <div style={{maxWidth:1100,margin:"0 auto"}}>
        <div className="reveal" style={{marginBottom:"1rem"}}>
          <span style={{fontSize:12,fontWeight:500,color:"var(--blue2)",letterSpacing:"0.1em",textTransform:"uppercase"}}>Who We're Looking For</span>
        </div>
        <h2 className="reveal reveal-delay-1" style={{
          fontFamily:"var(--font-display)",fontSize:"clamp(1.8rem,3.5vw,2.8rem)",
          fontWeight:700,letterSpacing:"-0.03em",marginBottom:"2.5rem"
        }}>The builders of intelligent infrastructure.</h2>

        {/* Tabs */}
        <div className="reveal reveal-delay-2" style={{
          display:"flex",border:"1px solid var(--border)",borderRadius:10,
          overflow:"hidden",width:"fit-content",marginBottom:"1.5rem",
          background:"var(--bg)"
        }}>
          {roles.map((r,i)=>(
            <button key={i} onClick={()=>setActive(i)} style={{
              padding:"0.6rem 1.4rem",fontSize:13.5,fontWeight:active===i?500:400,
              color:active===i?"var(--text)":"var(--text2)",
              background:active===i?"rgba(59,130,246,0.1)":"transparent",
              border:"none",borderRight:i<2?"1px solid var(--border)":"none",
              fontFamily:"var(--font-body)",letterSpacing:"-0.01em",
              transition:"all 0.2s"
            }}>{r.label}</button>
          ))}
        </div>

        {/* Panel */}
        <GlowCard className="reveal reveal-delay-3" style={{padding:"2.5rem",minHeight:260,position:"relative"}}>
          {/* Matrix bg */}
          <pre ref={matrixRef} style={{
            position:"absolute",inset:0,padding:"1.5rem",
            fontFamily:"var(--font-mono)",fontSize:9.5,lineHeight:1.6,
            color:"rgba(59,130,246,0.07)",overflow:"hidden",pointerEvents:"none",
            whiteSpace:"pre-wrap",wordBreak:"break-word",userSelect:"none"
          }}/>
          {/* Content */}
          <div style={{position:"relative",zIndex:1,animation:"slideIn 0.25s cubic-bezier(0.16,1,0.3,1)"}}>
            <h3 style={{fontFamily:"var(--font-display)",fontSize:22,fontWeight:700,letterSpacing:"-0.02em",marginBottom:"1rem"}}>{r.title}</h3>
            {r.lines.map((l,i)=>(
              <p key={i} style={{fontSize:14.5,color:"var(--text2)",lineHeight:1.72,fontWeight:300,marginBottom:"0.75rem"}}>{l}</p>
            ))}
            <div style={{display:"flex",gap:"0.5rem",marginTop:"1.5rem",flexWrap:"wrap"}}>
              {r.tags.map(t=>(
                <span key={t} style={{
                  background:"rgba(59,130,246,0.08)",border:"1px solid rgba(59,130,246,0.2)",
                  borderRadius:20,padding:"0.25rem 0.75rem",fontSize:12,
                  color:"var(--blue2)",fontFamily:"var(--font-mono)"
                }}>{t}</span>
              ))}
            </div>
          </div>
        </GlowCard>
      </div>
      <style>{`@keyframes slideIn{from{opacity:0;transform:translateX(12px)}to{opacity:1;transform:translateX(0)}}`}</style>
    </section>
  );
}

/* ══════════════════════════════════════════════
   PIPGUARD BAR
══════════════════════════════════════════════ */
function PipguardBar() {
  const [copied, setCopied] = useState(false);
  function copy() {
    navigator.clipboard.writeText("pip install pipguard").catch(()=>{});
    setCopied(true);
    setTimeout(()=>setCopied(false),2200);
  }
  return (
    <div style={{
      borderTop:"1px solid var(--border)",background:"var(--bg1)",
      padding:"1rem 2rem",display:"flex",alignItems:"center",gap:"1.25rem",flexWrap:"wrap"
    }}>
      <div style={{
        width:32,height:32,borderRadius:"50%",
        background:"rgba(59,130,246,0.1)",border:"1px solid rgba(59,130,246,0.25)",
        display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0
      }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--blue2)" strokeWidth="1.5"><path d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </div>
      <span style={{
        background:"var(--bg)",border:"1px solid var(--border-hover)",borderRadius:20,
        padding:"0.2rem 0.6rem",fontSize:11,fontWeight:500,color:"var(--blue2)",
        letterSpacing:"0.05em",textTransform:"uppercase"
      }}>NEW · OPEN SOURCE</span>
      <span style={{fontFamily:"var(--font-display)",fontSize:14,fontWeight:600}}>pipguard</span>
      <span style={{fontSize:13,color:"var(--text3)",flexShrink:0}}>Secure your Python dependency pipeline against supply chain attacks.</span>
      <MagBtn onClick={copy} style={{
        display:"flex",alignItems:"center",gap:"0.75rem",
        background:"var(--bg)",border:"1px solid var(--border)",borderRadius:8,
        padding:"0.4rem 1rem",marginLeft:"auto",flexShrink:0
      }}>
        <span style={{fontFamily:"var(--font-mono)",fontSize:13,color:"var(--text2)"}}>
          <span style={{color:"var(--teal)"}}>pip install</span> pipguard
        </span>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={copied?"var(--teal)":"var(--text3)"} strokeWidth="1.5" style={{transition:"stroke 0.2s"}}>
          {copied
            ? <path d="M4.5 12.75l6 6 9-13.5" strokeLinecap="round" strokeLinejoin="round"/>
            : <><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></>
          }
        </svg>
      </MagBtn>
      <div style={{display:"flex",gap:"1rem"}}>
        {["Know More →","GitHub ↗"].map(l=>(
          <button key={l} style={{background:"none",border:"none",fontSize:13,color:"var(--text2)",fontFamily:"var(--font-body)",transition:"color 0.15s"}}
            onMouseEnter={e=>e.target.style.color="var(--text)"}
            onMouseLeave={e=>e.target.style.color="var(--text2)"}
          >{l}</button>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   LET'S DISCUSS — MULTI-STEP FUNNEL
══════════════════════════════════════════════ */
function DiscussPage() {
  const [step,setStep] = useState(0);
  const [challenge,setChallenge] = useState(null);
  const [industry,setIndustry] = useState(null);
  const [slot,setSlot] = useState(null);
  const [done,setDone] = useState(false);

  const challenges = [
    {id:"scale",icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="22" height="22"><path d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" strokeLinecap="round" strokeLinejoin="round"/></svg>,label:"Scale",desc:"Grow AI without growing complexity"},
    {id:"infra",icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="22" height="22"><path d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008zm-3 6h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008z" strokeLinecap="round" strokeLinejoin="round"/></svg>,label:"Infrastructure",desc:"Build the right foundation from day one"},
    {id:"tune",icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="22" height="22"><path d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,label:"Model Fine-tuning",desc:"Adapt foundation models to your domain"},
  ];
  const industries = ["Healthcare","Finance & Banking","Retail & E-commerce","Manufacturing","Legal & Compliance","Real Estate","Education","Media & Content","Other"];
  const slots = ["Mon 9:00 AM","Mon 2:00 PM","Tue 10:00 AM","Wed 11:00 AM","Thu 3:00 PM","Fri 9:00 AM"];

  if (done) return (
    <div style={{minHeight:"80vh",display:"flex",alignItems:"center",justifyContent:"center",padding:"2rem"}}>
      <div style={{textAlign:"center",maxWidth:480}}>
        <div style={{
          width:64,height:64,borderRadius:"50%",
          background:"rgba(20,184,166,0.1)",border:"1px solid rgba(20,184,166,0.3)",
          display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 2rem",
          animation:"successPop 0.4s cubic-bezier(0.16,1,0.3,1)"
        }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2"><path d="M4.5 12.75l6 6 9-13.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <h2 style={{fontFamily:"var(--font-display)",fontSize:"2rem",fontWeight:700,letterSpacing:"-0.03em",marginBottom:"0.75rem"}}>You're on the calendar.</h2>
        <p style={{color:"var(--text2)",fontWeight:300,lineHeight:1.7}}>We've reserved your session. Confirmation incoming within 5 minutes. We come fully prepared.</p>
        <style>{`@keyframes successPop{from{transform:scale(0.5);opacity:0}to{transform:scale(1);opacity:1}}`}</style>
      </div>
    </div>
  );

  return (
    <div style={{minHeight:"100vh",padding:"8rem 2rem 4rem",maxWidth:720,margin:"0 auto"}} className="page-enter">
      <div style={{textAlign:"center",marginBottom:"3rem"}}>
        <span style={{fontSize:12,fontWeight:500,color:"var(--blue2)",letterSpacing:"0.08em",textTransform:"uppercase",display:"block",marginBottom:"0.5rem"}}>Let's Discuss</span>
        <h1 style={{fontFamily:"var(--font-display)",fontSize:"clamp(2rem,4vw,3rem)",fontWeight:700,letterSpacing:"-0.03em",marginBottom:"0.75rem"}}>Start a Strategic Session</h1>
        <p style={{color:"var(--text2)",fontWeight:300}}>Three steps to the right conversation.</p>
      </div>

      {/* Step indicator */}
      <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:"0.5rem",marginBottom:"3rem"}}>
        {[0,1,2].map(i=>(
          <div key={i} style={{
            width: step===i?24:8,height:8,borderRadius:4,
            background: i<step?"var(--teal)":step===i?"var(--blue)":"var(--border-hover)",
            transition:"all 0.3s cubic-bezier(0.16,1,0.3,1)"
          }}/>
        ))}
      </div>

      {/* Step 1 */}
      {step===0 && (
        <div className="page-enter">
          <p style={{fontSize:12,color:"var(--text3)",letterSpacing:"0.06em",textTransform:"uppercase",marginBottom:"0.5rem"}}>Step 1 of 3</p>
          <h2 style={{fontFamily:"var(--font-display)",fontSize:"1.6rem",fontWeight:600,letterSpacing:"-0.02em",marginBottom:"2rem"}}>What's your core challenge?</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"0.75rem",marginBottom:"2rem"}}>
            {challenges.map(c=>(
              <GlowCard key={c.id} onClick={()=>setChallenge(c.id)} style={{
                padding:"1.75rem 1.25rem",cursor:"pointer",textAlign:"left",
                borderColor: challenge===c.id?"rgba(59,130,246,0.5)":"var(--border)",
                background: challenge===c.id?"rgba(59,130,246,0.06)":"var(--surface)"
              }}>
                <div style={{color:challenge===c.id?"var(--blue2)":"var(--text3)",marginBottom:"0.85rem",transition:"color 0.2s"}}>{c.icon}</div>
                <h4 style={{fontSize:14,fontWeight:500,marginBottom:"0.35rem"}}>{c.label}</h4>
                <p style={{fontSize:12.5,color:"var(--text3)",fontWeight:300,lineHeight:1.5}}>{c.desc}</p>
              </GlowCard>
            ))}
          </div>
          <div style={{display:"flex",justifyContent:"flex-end"}}>
            <MagBtn onClick={()=>challenge&&setStep(1)} style={{
              padding:"0.75rem 2rem",borderRadius:10,fontSize:14,fontWeight:500,
              background:challenge?"var(--text)":"var(--surface)",
              color:challenge?"var(--bg)":"var(--text3)",border:"none",
              opacity:challenge?1:0.5,transition:"all 0.2s"
            }}>Continue →</MagBtn>
          </div>
        </div>
      )}

      {/* Step 2 */}
      {step===1 && (
        <div className="page-enter">
          <p style={{fontSize:12,color:"var(--text3)",letterSpacing:"0.06em",textTransform:"uppercase",marginBottom:"0.5rem"}}>Step 2 of 3</p>
          <h2 style={{fontFamily:"var(--font-display)",fontSize:"1.6rem",fontWeight:600,letterSpacing:"-0.02em",marginBottom:"2rem"}}>Select your industry.</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"0.5rem",marginBottom:"2rem"}}>
            {industries.map(ind=>(
              <button key={ind} onClick={()=>setIndustry(ind)} style={{
                background: industry===ind?"rgba(59,130,246,0.08)":"var(--surface)",
                border:`1px solid ${industry===ind?"rgba(59,130,246,0.4)":"var(--border)"}`,
                borderRadius:8,padding:"0.75rem",fontSize:13.5,
                color:industry===ind?"var(--blue2)":"var(--text2)",
                fontFamily:"var(--font-body)",transition:"all 0.18s",textAlign:"left"
              }}>{ind}</button>
            ))}
          </div>
          <div style={{display:"flex",justifyContent:"space-between"}}>
            <MagBtn onClick={()=>setStep(0)} style={{padding:"0.75rem 1.5rem",borderRadius:10,fontSize:14,background:"transparent",color:"var(--text2)",border:"1px solid var(--border)"}}>← Back</MagBtn>
            <MagBtn onClick={()=>industry&&setStep(2)} style={{padding:"0.75rem 2rem",borderRadius:10,fontSize:14,fontWeight:500,background:industry?"var(--text)":"var(--surface)",color:industry?"var(--bg)":"var(--text3)",border:"none",opacity:industry?1:0.5}}>Continue →</MagBtn>
          </div>
        </div>
      )}

      {/* Step 3 */}
      {step===2 && (
        <div className="page-enter">
          <p style={{fontSize:12,color:"var(--text3)",letterSpacing:"0.06em",textTransform:"uppercase",marginBottom:"0.5rem"}}>Step 3 of 3</p>
          <h2 style={{fontFamily:"var(--font-display)",fontSize:"1.6rem",fontWeight:600,letterSpacing:"-0.02em",marginBottom:"2rem"}}>Book your strategic session.</h2>
          <GlowCard style={{padding:"1.75rem",marginBottom:"1.5rem"}}>
            <p style={{fontSize:14,fontWeight:500,marginBottom:"0.4rem"}}>Choose a time</p>
            <p style={{fontSize:13.5,color:"var(--text2)",fontWeight:300,marginBottom:"1rem"}}>45-minute strategy call with a senior AtomsAI engineer.</p>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"0.5rem"}}>
              {slots.map(s=>(
                <button key={s} onClick={()=>setSlot(s)} style={{
                  background:slot===s?"rgba(59,130,246,0.08)":"var(--bg2)",
                  border:`1px solid ${slot===s?"rgba(59,130,246,0.4)":"var(--border)"}`,
                  borderRadius:8,padding:"0.6rem",fontSize:13,
                  color:slot===s?"var(--blue2)":"var(--text2)",
                  fontFamily:"var(--font-mono)",transition:"all 0.18s"
                }}>{s}</button>
              ))}
            </div>
          </GlowCard>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0.75rem",marginBottom:"0.75rem"}}>
            {[["First Name","Ada"],["Last Name","Lovelace"]].map(([l,p])=>(
              <div key={l}><label style={{fontSize:11,color:"var(--text3)",display:"block",marginBottom:"0.35rem",letterSpacing:"0.03em"}}>{l}</label>
              <input placeholder={p} style={{width:"100%",background:"var(--surface)",border:"1px solid var(--border)",borderRadius:8,padding:"0.65rem 0.9rem",fontSize:14,color:"var(--text)",outline:"none"}}/></div>
            ))}
          </div>
          {[["Work Email","ada@company.com"],["Company","Acme Corp"]].map(([l,p])=>(
            <div key={l} style={{marginBottom:"0.75rem"}}>
              <label style={{fontSize:11,color:"var(--text3)",display:"block",marginBottom:"0.35rem",letterSpacing:"0.03em"}}>{l}</label>
              <input placeholder={p} style={{width:"100%",background:"var(--surface)",border:"1px solid var(--border)",borderRadius:8,padding:"0.65rem 0.9rem",fontSize:14,color:"var(--text)",outline:"none"}}/>
            </div>
          ))}
          <div style={{marginBottom:"1.5rem"}}>
            <label style={{fontSize:11,color:"var(--text3)",display:"block",marginBottom:"0.35rem",letterSpacing:"0.03em"}}>What's the one thing you most want to solve?</label>
            <textarea placeholder="Describe the problem…" rows={3} style={{width:"100%",background:"var(--surface)",border:"1px solid var(--border)",borderRadius:8,padding:"0.65rem 0.9rem",fontSize:14,color:"var(--text)",outline:"none",resize:"vertical"}}/>
          </div>
          <div style={{display:"flex",justifyContent:"space-between"}}>
            <MagBtn onClick={()=>setStep(1)} style={{padding:"0.75rem 1.5rem",borderRadius:10,fontSize:14,background:"transparent",color:"var(--text2)",border:"1px solid var(--border)"}}>← Back</MagBtn>
            <MagBtn onClick={()=>setDone(true)} style={{
              padding:"0.75rem 2rem",borderRadius:10,fontSize:14,fontWeight:500,
              background:"linear-gradient(135deg,rgba(59,130,246,0.9),rgba(99,102,241,0.9))",
              color:"#fff",border:"none",boxShadow:"0 0 24px rgba(59,130,246,0.3)"
            }}>Book Session →</MagBtn>
          </div>
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════
   OTHER PAGES (About, Solutions, etc.)
══════════════════════════════════════════════ */
function GenericPage({title,eyebrow,sub,children}) {
  return (
    <div style={{minHeight:"100vh",paddingTop:"7rem"}} className="page-enter">
      <div style={{maxWidth:1100,margin:"0 auto",padding:"0 2rem"}}>
        <div style={{paddingBottom:"4rem",borderBottom:"1px solid var(--border)"}}>
          <p style={{fontSize:12,fontWeight:500,color:"var(--blue2)",letterSpacing:"0.08em",textTransform:"uppercase",marginBottom:"0.6rem"}}>{eyebrow}</p>
          <h1 style={{fontFamily:"var(--font-display)",fontSize:"clamp(2.2rem,5vw,4rem)",fontWeight:700,letterSpacing:"-0.04em",marginBottom:"1rem",lineHeight:1.05}}>{title}</h1>
          <p style={{color:"var(--text2)",fontSize:16,fontWeight:300,maxWidth:560,lineHeight:1.7}}>{sub}</p>
        </div>
        <div style={{paddingTop:"4rem",paddingBottom:"6rem"}}>{children}</div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   FOOTER
══════════════════════════════════════════════ */
function Footer({setPage}) {
  return (
    <footer style={{background:"var(--bg)",borderTop:"1px solid var(--border)",padding:"2rem 0",position:"relative",zIndex:1}}>
      <div style={{maxWidth:1280,margin:"0 auto",padding:"0 2rem",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"1rem"}}>
        <span style={{fontSize:13,color:"var(--text3)"}}>© 2026 AtomsAI. All rights reserved.</span>
        <div style={{display:"flex",gap:"1.5rem",flexWrap:"wrap"}}>
          {[["AI for SMBs","solutions"],["AI for Enterprises","solutions"],["We're Hiring","about"],["Terms","about"],["Privacy","about"]].map(([l,p])=>(
            <button key={l} onClick={()=>setPage(p)} style={{background:"none",border:"none",fontSize:13,color:"var(--text3)",fontFamily:"var(--font-body)",transition:"color 0.15s"}}
              onMouseEnter={e=>e.currentTarget.style.color="var(--text2)"}
              onMouseLeave={e=>e.currentTarget.style.color="var(--text3)"}
            >{l}</button>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ══════════════════════════════════════════════
   HOME PAGE (assembled)
══════════════════════════════════════════════ */
function HomePage({setPage}) {
  return (
    <div className="page-enter">
      <Hero setPage={setPage}/>
      <PipguardBar/>
      <StatsBar/>
      <BuildSection/>
      <RolesSection/>
      {/* Impact + CTA */}
      <section style={{padding:"7rem 2rem",borderTop:"1px solid var(--border)"}}>
        <div style={{maxWidth:1100,margin:"0 auto",textAlign:"center"}}>
          <p className="reveal" style={{fontSize:12,fontWeight:500,color:"var(--blue2)",letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:"0.75rem"}}>Open Roles</p>
          <h2 className="reveal reveal-delay-1" style={{fontFamily:"var(--font-display)",fontSize:"clamp(2rem,4vw,3.2rem)",fontWeight:700,letterSpacing:"-0.03em",marginBottom:"1rem"}}>
            Ready to Build the Future?
          </h2>
          <p className="reveal reveal-delay-2" style={{color:"var(--text2)",fontWeight:300,marginBottom:"2.5rem",fontSize:15}}>
            We read every application. Quality over quantity — show us how you think.
          </p>
          <div className="reveal reveal-delay-3" style={{display:"flex",gap:"0.5rem",flexWrap:"wrap",justifyContent:"center",marginBottom:"2.5rem"}}>
            {["Applied AI Engineer","AI Researcher","Systems Architect"].map(r=>(
              <span key={r} style={{
                background:"var(--surface)",border:"1px solid var(--border)",
                borderRadius:20,padding:"0.35rem 1rem",fontSize:13,color:"var(--text2)"
              }}>{r}</span>
            ))}
          </div>
          <div className="reveal reveal-delay-4" style={{display:"flex",gap:"1rem",justifyContent:"center",marginBottom:"1.5rem"}}>
            <MagBtn onClick={()=>setPage("letsdiscuss")} style={{
              padding:"0.85rem 2.25rem",borderRadius:10,fontSize:14,fontWeight:500,
              background:"var(--text)",color:"var(--bg)",border:"none"
            }}>Apply Now →</MagBtn>
            <MagBtn onClick={()=>setPage("letsdiscuss")} style={{
              padding:"0.85rem 2.25rem",borderRadius:10,fontSize:14,
              background:"transparent",color:"var(--text)",border:"1px solid var(--border-hover)"
            }}>Ask Questions</MagBtn>
          </div>
          <p style={{fontSize:13,color:"var(--text3)"}}>
            Questions? Email <span style={{color:"var(--blue2)"}}>careers@atomsai.com</span>
          </p>
        </div>
      </section>
    </div>
  );
}

/* ══════════════════════════════════════════════
   SOLUTIONS PAGE
══════════════════════════════════════════════ */
function SolutionsPage({setPage}) {
  return (
    <GenericPage eyebrow="Solutions" title="AI that fits how you operate." sub="Whether you're a scaling startup or a global enterprise, we architect intelligence systems that grow with your business.">
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.5rem"}}>
        {[
          {tag:"For SMBs",title:"AI-Accelerated Operations",items:["Automated customer workflows","Intelligent CRM & pipeline systems","Document processing & extraction","4–8 week rapid deployment cycles"]},
          {tag:"For Enterprises",title:"Enterprise AI Architecture",items:["Custom model fine-tuning & deployment","Enterprise data pipelines & RAG","SOC 2 & HIPAA compliant","Dedicated engineering team"]},
        ].map((s,i)=>(
          <GlowCard key={i} style={{padding:"2.5rem"}}>
            <span style={{background:"rgba(59,130,246,0.08)",border:"1px solid rgba(59,130,246,0.2)",borderRadius:20,padding:"0.25rem 0.75rem",fontSize:12,color:"var(--blue2)",display:"inline-block",marginBottom:"1.25rem"}}>{s.tag}</span>
            <h2 style={{fontFamily:"var(--font-display)",fontSize:"1.35rem",fontWeight:600,letterSpacing:"-0.02em",marginBottom:"0.75rem"}}>{s.title}</h2>
            <ul style={{listStyle:"none",display:"flex",flexDirection:"column",gap:"0.5rem",marginBottom:"2rem"}}>
              {s.items.map(it=>(
                <li key={it} style={{fontSize:13.5,color:"var(--text2)",display:"flex",gap:"0.6rem",fontWeight:300}}>
                  <span style={{color:"var(--teal)"}}>✓</span>{it}
                </li>
              ))}
            </ul>
            <MagBtn onClick={()=>setPage("letsdiscuss")} style={{padding:"0.7rem 1.5rem",borderRadius:8,fontSize:13.5,fontWeight:500,background:"var(--text)",color:"var(--bg)",border:"none"}}>Get Started →</MagBtn>
          </GlowCard>
        ))}
      </div>
    </GenericPage>
  );
}

/* ══════════════════════════════════════════════
   OPENCLAW PAGE
══════════════════════════════════════════════ */
function OpenClawPage() {
  return (
    <GenericPage eyebrow="OpenClaw — Developer Hub" title="Open infrastructure for the AI era." sub="Battle-tested open-source tools from the AtomsAI engineering team. Built in production, shared with the community.">
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"2rem",marginBottom:"3rem"}}>
        <div>
          <div style={{display:"inline-flex",gap:"0.4rem",marginBottom:"1rem"}}>
            {["Python","Security","DevOps"].map(t=>(
              <span key={t} style={{background:"rgba(59,130,246,0.08)",border:"1px solid rgba(59,130,246,0.2)",borderRadius:20,padding:"0.2rem 0.7rem",fontSize:12,color:"var(--blue2)"}}>{t}</span>
            ))}
          </div>
          <h2 style={{fontFamily:"var(--font-display)",fontSize:"1.5rem",fontWeight:600,letterSpacing:"-0.02em",marginBottom:"0.75rem"}}>pipguard</h2>
          <p style={{fontSize:14,color:"var(--text2)",fontWeight:300,lineHeight:1.7}}>Secure your Python dependency pipeline against supply-chain attacks. Automated audit, version pinning verification, and CVE scanning in your CI pipeline.</p>
        </div>
        {/* Terminal */}
        <div style={{background:"#060c18",border:"1px solid var(--border-hover)",borderRadius:14,overflow:"hidden"}}>
          <div style={{background:"#0d1524",padding:"0.75rem 1rem",display:"flex",alignItems:"center",gap:"0.5rem",borderBottom:"1px solid var(--border)"}}>
            {["#ff5f56","#ffbd2e","#27c93f"].map(c=><div key={c} style={{width:10,height:10,borderRadius:"50%",background:c}}/>)}
            <span style={{fontFamily:"var(--font-mono)",fontSize:12,color:"var(--text3)",marginLeft:"0.5rem"}}>pipguard terminal</span>
          </div>
          <div style={{padding:"1.5rem",fontFamily:"var(--font-mono)",fontSize:13,lineHeight:2}}>
            <div><span style={{color:"var(--text3)"}}>$ </span><span style={{color:"var(--teal)"}}>pip install pipguard</span></div>
            <div style={{color:"var(--text2)"}}>Successfully installed <span style={{color:"var(--blue2)"}}>pipguard 0.4.2</span></div>
            <div style={{marginTop:"0.5rem"}}><span style={{color:"var(--text3)"}}>$ </span><span style={{color:"var(--teal)"}}>pipguard scan --strict</span></div>
            <div style={{color:"var(--text2)"}}>Scanning 47 dependencies...</div>
            <div style={{color:"var(--teal)"}}>✓ No vulnerabilities found</div>
            <div style={{color:"var(--teal)"}}>✓ All packages verified</div>
          </div>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"1rem"}}>
        {[{n:"atomsdb",desc:"Lightweight vector store optimized for retrieval in embedded AI apps. Zero-config.",tags:["Vectors","Embeddings"]},{n:"chainlog",desc:"Structured observability for LLM chains. Trace every token, measure every latency.",tags:["Observability","LLMs"]},{n:"promptkit",desc:"Typed prompt templates with version control, A/B testing, and regression testing.",tags:["Prompts","Templates"]}].map(t=>(
          <GlowCard key={t.n} style={{padding:"1.75rem"}}>
            <h3 style={{fontFamily:"var(--font-mono)",fontSize:15,fontWeight:500,marginBottom:"0.6rem",color:"var(--blue2)"}}>{t.n}</h3>
            <p style={{fontSize:13.5,color:"var(--text2)",fontWeight:300,lineHeight:1.6,marginBottom:"1rem"}}>{t.desc}</p>
            <div style={{display:"flex",gap:"0.4rem"}}>{t.tags.map(tg=><span key={tg} style={{background:"rgba(59,130,246,0.06)",border:"1px solid rgba(59,130,246,0.15)",borderRadius:20,padding:"0.2rem 0.6rem",fontSize:11.5,color:"var(--blue2)"}}>{tg}</span>)}</div>
          </GlowCard>
        ))}
      </div>
    </GenericPage>
  );
}

/* ══════════════════════════════════════════════
   MAIN APP
══════════════════════════════════════════════ */
export default function App() {
  const [page, setPage] = useState("home");

  // Inject styles
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = GLOBAL_CSS;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  // WebGL background
  useThreeBackground();

  // Scroll reveal (re-run on page change)
  useScrollReveal();

  const navigate = useCallback((p) => {
    setPage(p);
    setTimeout(() => { window.scrollTo({top:0,behavior:"instant"}); }, 10);
  }, []);

  const pages = {
    home: <HomePage setPage={navigate}/>,
    about: <GenericPage eyebrow="About" title="We architect intelligence at scale." sub="AtomsAI is a team of applied AI engineers, researchers, and systems architects building the operational infrastructure for the next generation of intelligent enterprises.">
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"2rem"}}>
        {[{t:"Production over demos",b:"We build systems that work in messy, real-world conditions. Edge cases are not afterthoughts — they're the spec."},{t:"Engineering discipline",b:"AI systems deserve the same rigor as mission-critical infrastructure — testing, monitoring, and observability baked in from day one."},{t:"Research-backed",b:"We bridge cutting-edge papers and production reality, turning theoretical breakthroughs into tangible business value."},{t:"Ownership culture",b:"Every team member has meaningful equity. You're not just an engineer here — you're a stakeholder in what we're building."}].map(c=>(
          <GlowCard key={c.t} style={{padding:"2rem"}}>
            <h3 style={{fontFamily:"var(--font-display)",fontSize:17,fontWeight:600,letterSpacing:"-0.015em",marginBottom:"0.6rem"}}>{c.t}</h3>
            <p style={{fontSize:14,color:"var(--text2)",fontWeight:300,lineHeight:1.65}}>{c.b}</p>
          </GlowCard>
        ))}
      </div>
    </GenericPage>,
    solutions: <SolutionsPage setPage={navigate}/>,
    accelerators: <GenericPage eyebrow="Accelerators" title="Production-ready AI, faster." sub="Pre-built, battle-tested components that compress months of development into days.">
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:"1rem"}}>
        {[{tag:"RAG",n:"Enterprise RAG Stack",b:"Production-ready retrieval-augmented generation with hybrid search, re-ranking, and observability."},{tag:"Agents",n:"Autonomous Agent Framework",b:"Multi-agent orchestration with tool use, memory management, and failure recovery for production."},{tag:"Eval",n:"AI Evaluation Suite",b:"End-to-end model evaluation. Define metrics, run evals, track regressions across every deployment."},{tag:"Data",n:"Intelligent ETL Pipeline",b:"AI-powered data transformation and enrichment handling unstructured inputs and enterprise formats."}].map(c=>(
          <GlowCard key={c.n} style={{padding:"2rem"}}>
            <span style={{background:"rgba(59,130,246,0.08)",border:"1px solid rgba(59,130,246,0.2)",borderRadius:20,padding:"0.2rem 0.65rem",fontSize:11.5,color:"var(--blue2)",display:"inline-block",marginBottom:"0.9rem"}}>{c.tag}</span>
            <h3 style={{fontFamily:"var(--font-display)",fontSize:16,fontWeight:600,letterSpacing:"-0.015em",marginBottom:"0.5rem"}}>{c.n}</h3>
            <p style={{fontSize:13.5,color:"var(--text2)",fontWeight:300,lineHeight:1.6}}>{c.b}</p>
          </GlowCard>
        ))}
      </div>
    </GenericPage>,
    openclaw: <OpenClawPage/>,
    research: <GenericPage eyebrow="Research" title="Theory that ships to production." sub="Our research agenda is driven by real-world engineering problems. Every paper we publish addresses something we've had to solve.">
      <div style={{display:"flex",flexDirection:"column",gap:"1.5rem"}}>
        {[{year:"2025",t:"Grounded RAG: Reducing Hallucination in Enterprise Document QA",b:"Citation-grounded generation with verifiability scores for enterprise document systems."},{year:"2025",t:"Cascade Eval: Automated Regression Testing for Production LLM Systems",b:"A framework for continuous evaluation that detects silent model degradation in production pipelines."},{year:"2024",t:"LoRA at Scale: Fine-Tuning Foundation Models Under Enterprise Constraints",b:"PEFT techniques adapted for limited compute, proprietary datasets, and strict privacy requirements."}].map(p=>(
          <GlowCard key={p.t} style={{padding:"2rem",display:"grid",gridTemplateColumns:"60px 1fr",gap:"1.5rem",alignItems:"start"}}>
            <span style={{fontFamily:"var(--font-mono)",fontSize:11,color:"var(--text3)",paddingTop:"0.2rem"}}>{p.year}</span>
            <div>
              <h3 style={{fontFamily:"var(--font-display)",fontSize:16,fontWeight:600,letterSpacing:"-0.015em",marginBottom:"0.5rem"}}>{p.t}</h3>
              <p style={{fontSize:13.5,color:"var(--text2)",fontWeight:300}}>{p.b}</p>
            </div>
          </GlowCard>
        ))}
      </div>
    </GenericPage>,
    implementation: <GenericPage eyebrow="Implementation" title="From zero to production AI." sub="Our methodology is built around shipping real systems, not endless discovery phases.">
      <div style={{border:"1px solid var(--border)",borderRadius:14,overflow:"hidden"}}>
        {[{w:"Week 1–2",t:"Discovery & Architecture",b:"Audit your stack, define success metrics, and architect the system before writing a line of code."},
          {w:"Week 3–6",t:"Core Build & Iteration",b:"Rapid sprints with weekly demos. Intelligence layer, data integration, and evaluation benchmarks."},
          {w:"Week 7–8",t:"Hardening & Launch",b:"Load testing, security review, monitoring setup, and production deployment done right."},
          {w:"Ongoing",t:"Retained Engineering",b:"Optional retainer for continuous improvement, model updates, and expanding capabilities."}].map((s,i,arr)=>(
          <div key={s.w} style={{padding:"2rem",borderBottom:i<arr.length-1?"1px solid var(--border)":"none",display:"grid",gridTemplateColumns:"90px 1fr",gap:"1.5rem",alignItems:"start"}}>
            <span style={{fontFamily:"var(--font-mono)",fontSize:11,color:"var(--text3)",paddingTop:"0.25rem",letterSpacing:"0.04em"}}>{s.w}</span>
            <div>
              <h3 style={{fontSize:15,fontWeight:500,marginBottom:"0.4rem"}}>{s.t}</h3>
              <p style={{fontSize:13.5,color:"var(--text2)",fontWeight:300,lineHeight:1.6}}>{s.b}</p>
            </div>
          </div>
        ))}
      </div>
    </GenericPage>,
    letsdiscuss: <DiscussPage/>,
  };

  return (
    <>
      <CustomCursor/>
      <canvas id="bg-canvas"/>
      <div id="app-root">
        <Header page={page} setPage={navigate}/>
        <main>{pages[page] || pages.home}</main>
        <Footer setPage={navigate}/>
      </div>
    </>
  );
}
