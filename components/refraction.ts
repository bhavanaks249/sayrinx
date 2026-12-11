// Sayrinx Refraction, web version. Same maths as design/shaders/refraction-lab.html and the Figma
// shader in design/shaders/sayrinx-refraction/main.ts. Scroll turns the phase; nothing moves on its own.

export type Lens = {
  lens: number; source: number; slice: number; strength: number; cell: number; angle: number; step: number; phase: number;
  /** Share of the band loop shown across the pattern (default 1). Under 1 makes each band broader. */
  spread?: number;
  /** Ring and lens centre as a share of width and height (default 0.5, 0.5); can sit outside the pattern. */
  center?: [number, number];
};

const HX = ["131313", "302D2B", "514D49", "756F6A", "9B958F", "BEB7B1", "DED7D1", "F2EBE5", "FFF9F4", "FFE8D5", "FFD2B0", "FFAD75", "F18032", "D26B2A", "934A1C", "4E270D", "2E1708", "120A04"];
const PAL = new Float32Array(HX.flatMap((h) => [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)));

const VS = `#version 300 es
in vec2 a;out vec2 vUv;void main(){vUv=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}`;
const FS = `#version 300 es
precision highp float;
in vec2 vUv;out vec4 o;
uniform vec4 uA,uB,uC,uD;uniform vec3 uPal[18];
vec2 rot(vec2 v,float a){float c=cos(a),s=sin(a);return vec2(c*v.x-s*v.y,s*v.x+c*v.y);}
int band(float t,int sl){float f=fract(t);
 if(sl==0)return int(floor(f*18.));
 if(sl==4){int N[18]=int[18](0,1,2,3,4,5,6,7,8,12,8,7,6,5,4,3,2,1);return N[clamp(int(floor(f*18.)),0,17)];}
 if(sl==5){int n=7;float u=f*float(2*n);int k=int(floor(u));if(fract(u)>.72)return 17;return 9+(k<n?k:2*n-1-k);} // ember rings, P100-P700, dark gaps
 int a=6,b=13;if(sl==1){a=5;b=12;}if(sl==2){a=11;b=17;}
 int n=b-a+1;int k=int(floor(f*float(2*n)));return a+(k<n?k:2*n-1-k);}
vec3 shade(vec2 p){
 float W=uA.x,H=uA.y;vec2 c=uB.xy;float cell=max(uB.z,2.),str=uB.w,ang=uC.x,seg=uC.y,phase=uC.z,stp=uC.w;
 int lens=int(uD.x),src=int(uD.y),sl=int(uD.z);
 vec2 v=p-c;
 if(seg>.5){float w=6.2831853/seg,r=length(v);float a=atan(v.y,v.x)-w*.5;a=a-w*floor(a/w);a=min(a,w-a);v=r*vec2(cos(a),sin(a));}
 vec2 q=rot(v,-ang),d=vec2(0.);float y=q.y;if(stp>.5)y=(floor(y/stp)+.5)*stp;
 if(lens==0)d=-(fract(q/cell)-.5)*cell*2.*str;
 if(lens==1)d.x=(abs(fract(y/cell)-.5)*2.-.5)*cell*str*1.6;
 if(lens==2)d.x=-(fract(q.x/cell)-.5)*cell*2.*str;
 if(lens==3)d.x=sin(y/cell*1.5707963)*cell*str*.9;
 vec2 pp=c+rot(q+d,ang);float t=pp.x/W;if(src==1)t=length(pp-c)/(max(W,H)*.75);t*=uA.w;
 return uPal[clamp(band(t+phase,sl),0,17)];}
void main(){float px=.25/uA.z;vec2 p=vUv*uA.xy;
 o=vec4((shade(p+vec2(-px,-px*.5))+shade(p+vec2(px,px*.5))+shade(p+vec2(-px*.5,px))+shade(p+vec2(px*.5,-px)))*.25,1.);}`;

const SCROLL_LOOPS = 0.5; // phase turned by scrolling the pattern from entering to leaving the viewport
const BAND = "-25% 0px -25% 0px"; // the bands move only while the container overlaps the middle half of the viewport
const MAX_SPEED = 0.15; // loops a second: 18 bands × 0.15 < 3 changes a second (WCAG 2.3.1)

/** Draws the lens into the canvas and ties its phase to scroll. Returns a cleanup, or null without WebGL2. */
export function startRefraction(canvas: HTMLCanvasElement, s: Lens): (() => void) | null {
  const gl = canvas.getContext("webgl2", { antialias: false });
  if (!gl) return null;
  const sh = (type: number, src: string) => {
    const x = gl.createShader(type)!;
    gl.shaderSource(x, src);
    gl.compileShader(x);
    if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x) ?? "shader");
    return x;
  };
  const pr = gl.createProgram()!;
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(pr);
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
  const al = gl.getAttribLocation(pr, "a");
  gl.enableVertexAttribArray(al);
  gl.vertexAttribPointer(al, 2, gl.FLOAT, false, 0, 0);
  const U = (n: string) => gl.getUniformLocation(pr, n);
  gl.uniform3fv(U("uPal"), PAL);

  const draw = (phase: number) => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = canvas.clientWidth;
    const H = canvas.clientHeight;
    if (!W || !H) return;
    const pw = Math.round(W * dpr);
    const ph = Math.round(H * dpr);
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw;
      canvas.height = ph;
    }
    gl.viewport(0, 0, pw, ph);
    gl.uniform4f(U("uA"), W, H, dpr, s.spread ?? 1);
    gl.uniform4f(U("uB"), W * (s.center?.[0] ?? 0.5), H * (s.center?.[1] ?? 0.5), s.cell, s.strength);
    gl.uniform4f(U("uC"), (s.angle * Math.PI) / 180, 0, phase, s.step);
    gl.uniform4f(U("uD"), s.lens, s.source, s.slice, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  };

  const html = document.documentElement;
  const target = () => {
    if (html.dataset.motion === "reduce") return s.phase; // set from the system setting or the display settings toggle
    const r = canvas.getBoundingClientRect();
    const prog = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
    return s.phase + prog * SCROLL_LOOPS;
  };

  let phase = target();
  let raf = 0;
  let last = 0;
  let visible = false;
  const tick = (now: number) => {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    const gap = target() - phase;
    // reduced motion snaps to rest instead of gliding there
    phase = html.dataset.motion === "reduce" ? target() : phase + Math.sign(gap) * Math.min(Math.abs(gap), MAX_SPEED * dt);
    draw(phase);
    raf = visible && Math.abs(target() - phase) > 1e-4 ? requestAnimationFrame(tick) : 0;
  };
  const wake = () => {
    if (visible && !raf) raf = requestAnimationFrame((now) => ((last = now), tick(now)));
  };

  // Animate only once the container is 25% in from the bottom edge, and until it is 25% from the top edge.
  const io = new IntersectionObserver(
    ([e]) => {
      visible = e.isIntersecting;
      wake();
    },
    { rootMargin: BAND },
  );
  io.observe(canvas.parentElement ?? canvas);
  const ro = new ResizeObserver(() => draw(phase));
  ro.observe(canvas);
  addEventListener("scroll", wake, { passive: true });
  const mo = new MutationObserver(wake);
  mo.observe(html, { attributes: true, attributeFilter: ["data-motion"] });
  draw(phase);

  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    removeEventListener("scroll", wake);
    mo.disconnect();
    // no loseContext(): a remount on the same canvas gets this context back, and a lost one can't compile
  };
}
