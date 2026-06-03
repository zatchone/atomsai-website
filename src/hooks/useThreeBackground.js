import { useEffect, useRef } from "react";

export function useThreeBackground() {
  const mountedRef = useRef(false);

  useEffect(() => {
    if (mountedRef.current) return;
    mountedRef.current = true;

    const canvas = document.getElementById("bg-canvas");
    if (!canvas) return;

    const gl = canvas.getContext("webgl", { antialias: true, alpha: true });
    if (!gl) return;

    let W = window.innerWidth;
    let H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;

    const VERT = `
      attribute vec3 aPos;
      attribute float aSize;
      attribute float aAlpha;
      uniform mat4 uMVP;
      uniform float uTime;
      varying float vAlpha;
      void main(){
        vec3 p=aPos;
        p.y+=sin(uTime*0.2+aPos.x*1.5)*0.05;
        p.x+=cos(uTime*0.15+aPos.z*1.0)*0.04;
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
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    }

    const prog = gl.createProgram();
    gl.attachShader(prog, compileShader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compileShader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const N = 180;
    const pos = new Float32Array(N * 3);
    const sizes = new Float32Array(N);
    const alphas = new Float32Array(N);

    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 4;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 3;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 2 - 1;
      sizes[i] = Math.random() * 2 + 0.5;
      alphas[i] = Math.random() * 0.5 + 0.1;
    }

    const bindAttrib = (data, name, size) => {
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    };

    bindAttrib(pos, "aPos", 3);
    bindAttrib(sizes, "aSize", 1);
    bindAttrib(alphas, "aAlpha", 1);

    const uMVP = gl.getUniformLocation(prog, "uMVP");
    const uTime = gl.getUniformLocation(prog, "uTime");

    const ortho = (l, r, b, t, n, f) =>
      new Float32Array([
        2 / (r - l), 0, 0, 0,
        0, 2 / (t - b), 0, 0,
        0, 0, -2 / (f - n), 0,
        -(r + l) / (r - l), -(t + b) / (t - b), -(f + n) / (f - n), 1,
      ]);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.clearColor(0, 0, 0, 0);

    let raf;
    const t0 = performance.now();

    function draw(ts) {
      const t = (ts - t0) * 0.001;
      gl.viewport(0, 0, W, H);
      gl.clear(gl.COLOR_BUFFER_BIT);
      const asp = W / H;
      gl.uniformMatrix4fv(uMVP, false, ortho(-asp * 1.5, asp * 1.5, -1.5, 1.5, -1, 10));
      gl.uniform1f(uTime, t);
      gl.drawArrays(gl.POINTS, 0, N);
      raf = requestAnimationFrame(draw);
    }

    draw(performance.now());

    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;
    }

    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);
}
