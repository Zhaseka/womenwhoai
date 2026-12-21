// @ts-nocheck
// ASCII-жидкость с bluehour.vip, перенесена без изменений логики: WebGL-симуляция жидкости (адвекция, давление,
// дивергенция, 14 итераций), курсор вносит в неё скорость и «краску», а краска рисуется ASCII-символами по сетке.
// Обёртка-компонент и малиновые цвета в ascii-fluid.tsx.
export const G_=" .'`^\",:;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$",Nm={ink:"#18181b",paper:"#fafafa"},zm={ink:"#e4e4e7",paper:"#09090b"},o2=`
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`,s2=`
precision highp float;
varying vec2 v_uv;
uniform sampler2D u_target;
uniform vec2 u_point;
uniform vec3 u_color;
uniform float u_radius;
uniform float u_aspect;
uniform float u_velocityField;
vec2 dec(vec2 e) { return (e - 0.5) / 0.05; }
vec2 enc(vec2 v) { return clamp(v * 0.05 + 0.5, 0.0, 1.0); }
void main() {
  vec2 p = v_uv - u_point;
  p.x *= u_aspect;
  float d = exp(-dot(p, p) / max(u_radius, 0.0001));
  vec3 base = texture2D(u_target, v_uv).xyz;
  if (u_velocityField > 0.5) {
    vec2 next = dec(base.xy) + u_color.xy * d;
    gl_FragColor = vec4(enc(next), 0.5, 1.0);
  } else {
    gl_FragColor = vec4(base + u_color * d, 1.0);
  }
}
`,l2=`
precision highp float;
varying vec2 v_uv;
uniform sampler2D u_velocity;
uniform sampler2D u_source;
uniform vec2 u_texel;
uniform float u_dt;
uniform float u_dissipation;
uniform float u_velocityField;
vec2 dec(vec2 e) { return (e - 0.5) / 0.05; }
vec2 enc(vec2 v) { return clamp(v * 0.05 + 0.5, 0.0, 1.0); }
void main() {
  vec2 vel = dec(texture2D(u_velocity, v_uv).xy);
  vec2 coord = v_uv - u_dt * vel * u_texel * 110.0;
  vec4 src = texture2D(u_source, clamp(coord, 0.0, 1.0));
  if (u_velocityField > 0.5) {
    vec2 next = dec(src.xy) * u_dissipation;
    gl_FragColor = vec4(enc(next), 0.5, 1.0);
  } else {
    gl_FragColor = vec4(src.xyz * u_dissipation, 1.0);
  }
}
`,a2=`
precision highp float;
varying vec2 v_uv;
uniform sampler2D u_velocity;
uniform vec2 u_texel;
vec2 dec(vec2 e) { return (e - 0.5) / 0.05; }
void main() {
  float L = dec(texture2D(u_velocity, v_uv - vec2(u_texel.x, 0.0)).xy).x;
  float R = dec(texture2D(u_velocity, v_uv + vec2(u_texel.x, 0.0)).xy).x;
  float B = dec(texture2D(u_velocity, v_uv - vec2(0.0, u_texel.y)).xy).y;
  float T = dec(texture2D(u_velocity, v_uv + vec2(0.0, u_texel.y)).xy).y;
  float div = 0.5 * ((R - L) + (T - B));
  gl_FragColor = vec4(div * 0.05 + 0.5, 0.0, 0.0, 1.0);
}
`,u2=`
precision highp float;
varying vec2 v_uv;
uniform sampler2D u_pressure;
uniform sampler2D u_divergence;
uniform vec2 u_texel;
float dec1(float e) { return (e - 0.5) / 0.05; }
float enc1(float v) { return clamp(v * 0.05 + 0.5, 0.0, 1.0); }
void main() {
  float L = dec1(texture2D(u_pressure, v_uv - vec2(u_texel.x, 0.0)).x);
  float R = dec1(texture2D(u_pressure, v_uv + vec2(u_texel.x, 0.0)).x);
  float B = dec1(texture2D(u_pressure, v_uv - vec2(0.0, u_texel.y)).x);
  float T = dec1(texture2D(u_pressure, v_uv + vec2(0.0, u_texel.y)).x);
  float C = dec1(texture2D(u_divergence, v_uv).x);
  float p = (L + R + B + T - C) * 0.25;
  gl_FragColor = vec4(enc1(p), 0.0, 0.0, 1.0);
}
`,c2=`
precision highp float;
varying vec2 v_uv;
uniform sampler2D u_pressure;
uniform sampler2D u_velocity;
uniform vec2 u_texel;
float dec1(float e) { return (e - 0.5) / 0.05; }
vec2 dec(vec2 e) { return (e - 0.5) / 0.05; }
vec2 enc(vec2 v) { return clamp(v * 0.05 + 0.5, 0.0, 1.0); }
void main() {
  float L = dec1(texture2D(u_pressure, v_uv - vec2(u_texel.x, 0.0)).x);
  float R = dec1(texture2D(u_pressure, v_uv + vec2(u_texel.x, 0.0)).x);
  float B = dec1(texture2D(u_pressure, v_uv - vec2(0.0, u_texel.y)).x);
  float T = dec1(texture2D(u_pressure, v_uv + vec2(0.0, u_texel.y)).x);
  vec2 vel = dec(texture2D(u_velocity, v_uv).xy);
  vel -= vec2(R - L, T - B) * 0.5;
  gl_FragColor = vec4(enc(vel), 0.5, 1.0);
}
`,f2=`
precision highp float;
varying vec2 v_uv;
uniform sampler2D u_dye;
uniform sampler2D u_atlas;
uniform vec2 u_resolution;
uniform vec2 u_cell;
uniform float u_charCount;
uniform vec3 u_ink;
uniform vec3 u_paper;
uniform float u_time;
uniform float u_animate;
float hash21(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
void main() {
  vec2 pixel = v_uv * u_resolution;
  vec2 cell = floor(pixel / u_cell);
  vec2 cellUv = (cell + 0.5) * u_cell / u_resolution;
  float dens = clamp(texture2D(u_dye, cellUv).x, 0.0, 1.0);
  // Soft neighborhood sample for a low-res glow halo under the glyphs
  vec2 texel = u_cell / u_resolution;
  float glow =
    dens * 0.40 +
    texture2D(u_dye, cellUv + vec2( texel.x, 0.0)).x * 0.15 +
    texture2D(u_dye, cellUv - vec2( texel.x, 0.0)).x * 0.15 +
    texture2D(u_dye, cellUv + vec2(0.0,  texel.y)).x * 0.15 +
    texture2D(u_dye, cellUv - vec2(0.0,  texel.y)).x * 0.15;
  glow = clamp(glow, 0.0, 1.0);
  glow = pow(glow, 1.35);
  float lit = dens;
  if (u_animate > 0.5) {
    float flicker = hash21(cell + floor(u_time * 10.0)) - 0.5;
    lit = clamp(lit + flicker * 0.05, 0.0, 1.0);
  }
  float idx = min(floor(lit * (u_charCount - 0.001)), u_charCount - 1.0);
  vec2 local = fract(pixel / u_cell);
  float u0 = (idx + local.x) / u_charCount;
  float glyph = texture2D(u_atlas, vec2(u0, local.y)).r;
  float alpha = glyph * smoothstep(0.02, 0.12, dens);
  // Paper → soft ink wash → sharp ASCII on top
  float wash = glow * 0.22;
  vec3 col = mix(u_paper, u_ink, wash);
  col = mix(col, u_ink, clamp(alpha, 0.0, 1.0));
  gl_FragColor = vec4(col, 1.0);
}
`;function Om(t){const e=t.replace("#","").trim(),r=e.length===3?e.split("").map(i=>i+i).join(""):e.padEnd(6,"0").slice(0,6),n=Number.parseInt(r,16);return Number.isNaN(n)?[.1,.1,.12]:[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}function d2(){if(typeof document>"u")return!1;const t=document.documentElement;if(t.classList.contains("dark"))return!0;if(t.classList.contains("light"))return!1;const e=t.getAttribute("data-theme");return e==="dark"?!0:e==="light"?!1:window.matchMedia("(prefers-color-scheme: dark)").matches}function p2(t){return t==="dark"?!0:t==="light"?!1:d2()}function Q_(t,e,r){const n=t.createShader(e);return n?(t.shaderSource(n,r),t.compileShader(n),t.getShaderParameter(n,t.COMPILE_STATUS)?n:(t.deleteShader(n),null)):null}function go(t,e,r){const n=Q_(t,t.FRAGMENT_SHADER,r);if(!n)return null;const i=t.createProgram();return i?(t.attachShader(i,e),t.attachShader(i,n),t.linkProgram(i),t.getProgramParameter(i,t.LINK_STATUS)?{program:i,fs:n}:(t.deleteProgram(i),t.deleteShader(n),null)):(t.deleteShader(n),null)}function id(t,e,r,n){const i=t.createTexture(),o=t.createFramebuffer();return!i||!o?null:(t.bindTexture(t.TEXTURE_2D,i),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,e,r,0,t.RGBA,t.UNSIGNED_BYTE,null),t.bindFramebuffer(t.FRAMEBUFFER,o),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,i,0),t.bindFramebuffer(t.FRAMEBUFFER,null),{tex:i,fbo:o,w:e,h:r})}function Ac(t,e,r,n){const i=id(t,e,r,n),o=id(t,e,r,n);return!i||!o?null:{read:i,write:o,swap(){const s=this.read;this.read=this.write,this.write=s}}}function Lm(t,e){const r=Math.max(e.length,1),n=64,i=document.createElement("canvas");i.width=n*r,i.height=n;const o=i.getContext("2d");if(!o)return null;o.fillStyle="#000",o.fillRect(0,0,i.width,i.height),o.fillStyle="#fff",o.font=`700 ${Math.floor(n*.72)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`,o.textAlign="center",o.textBaseline="middle";for(let l=0;l<r;l++){const a=e[l]??" ";a!==" "&&o.fillText(a,n*(l+.5),n*.55)}const s=t.createTexture();return s?(t.bindTexture(t.TEXTURE_2D,s),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,1),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,i),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,0),{tex:s,count:r}):null}function h2(t,e={}){let r={charset:G_,cellSize:12,force:1,dissipation:.05,brush:.55,animate:!0,interactive:!0,theme:"auto",...e};const n={x:.5,y:.5,dx:0,dy:0,moved:!1,inside:!1};let i=!1,o="";const s=t.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!s)return null;const l=Q_(s,s.VERTEX_SHADER,o2);if(!l)return null;const a=go(s,l,s2),u=go(s,l,l2),c=go(s,l,a2),f=go(s,l,u2),p=go(s,l,c2),d=go(s,l,f2);if(!a||!u||!c||!f||!p||!d)return null;const y=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,y),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),s.STATIC_DRAW);const m=D=>{s.useProgram(D);const j=s.getAttribLocation(D,"a_position");s.enableVertexAttribArray(j),s.vertexAttribPointer(j,2,s.FLOAT,!1,0,0)},T=180,g=Ac(s,T,T,s.LINEAR),h=Ac(s,T,T,s.LINEAR),_=Ac(s,T,T,s.NEAREST),w=id(s,T,T,s.NEAREST);if(!g||!h||!_||!w)return null;const k=Lm(s,r.charset);if(!k)return null;let E=k;o=r.charset;const S=D=>{D?(s.bindFramebuffer(s.FRAMEBUFFER,D.fbo),s.viewport(0,0,D.w,D.h)):(s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,t.width,t.height)),s.drawArrays(s.TRIANGLES,0,6)},x=(D,j=0,B=0,O=0)=>{s.bindFramebuffer(s.FRAMEBUFFER,D.fbo),s.viewport(0,0,D.w,D.h),s.clearColor(j,B,O,1),s.clear(s.COLOR_BUFFER_BIT)};x(g.read,.5,.5,.5),x(g.write,.5,.5,.5),x(h.read),x(h.write);let C=0,P=!0,F=performance.now();const z=F,N=()=>{const D=t.parentElement;if(!D)return;const j=Math.min(window.devicePixelRatio||1,2),B=D.clientWidth,O=D.clientHeight;B<=0||O<=0||(t.width=Math.max(1,Math.floor(B*j)),t.height=Math.max(1,Math.floor(O*j)),t.style.width=`${B}px`,t.style.height=`${O}px`)};N();const U=new ResizeObserver(N);t.parentElement&&U.observe(t.parentElement);const V=window.matchMedia("(prefers-reduced-motion: reduce)"),$=()=>{i=V.matches};$(),V.addEventListener("change",$);const I=D=>{if(!r.interactive)return;const j=t.parentElement;if(!j)return;const B=j.getBoundingClientRect();if(B.width<=0||B.height<=0)return;const O=(D.clientX-B.left)/B.width,Q=1-(D.clientY-B.top)/B.height;n.inside=O>=0&&O<=1&&Q>=0&&Q<=1,n.dx=O-n.x,n.dy=Q-n.y,n.x=O,n.y=Q,n.moved=!0},M=()=>{n.inside=!1};window.addEventListener("pointermove",I,{passive:!0});const L=t.parentElement;L==null||L.addEventListener("pointerleave",M,{passive:!0});const v=D=>{if(!P)return;const j=Math.min((D-F)/1e3,.033);F=D;const B=(D-z)/1e3,O=r;if(O.charset!==o){const pe=Lm(s,O.charset);pe&&(s.deleteTexture(E.tex),E=pe,o=O.charset)}const Q=p2(O.theme),K=Om(O.color??(Q?zm.ink:Nm.ink)),re=Om(O.backgroundColor??(Q?zm.paper:Nm.paper)),se=[1/T,1/T],te=t.width/Math.max(t.height,1),Ke=12e-5+Math.max(.05,Math.min(1,O.brush))*.0011;if(O.interactive&&n.moved&&n.inside&&!i){const pe=Math.hypot(n.dx,n.dy),Z=O.force*(18+pe*120);m(a.program),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,g.read.tex),s.uniform1i(s.getUniformLocation(a.program,"u_target"),0),s.uniform2f(s.getUniformLocation(a.program,"u_point"),n.x,n.y),s.uniform3f(s.getUniformLocation(a.program,"u_color"),n.dx*Z,n.dy*Z,0),s.uniform1f(s.getUniformLocation(a.program,"u_radius"),Ke),s.uniform1f(s.getUniformLocation(a.program,"u_aspect"),te),s.uniform1f(s.getUniformLocation(a.program,"u_velocityField"),1),S(g.write),g.swap();const ye=Math.min(1.4,.45+pe*8)*O.force;s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,h.read.tex),s.uniform1i(s.getUniformLocation(a.program,"u_target"),0),s.uniform2f(s.getUniformLocation(a.program,"u_point"),n.x,n.y),s.uniform3f(s.getUniformLocation(a.program,"u_color"),ye,0,0),s.uniform1f(s.getUniformLocation(a.program,"u_radius"),Ke*1.15),s.uniform1f(s.getUniformLocation(a.program,"u_aspect"),te),s.uniform1f(s.getUniformLocation(a.program,"u_velocityField"),0),S(h.write),h.swap(),n.moved=!1,n.dx=0,n.dy=0}if(O.animate&&!i&&!n.inside){const pe=Math.sin(B*.55)*.22,Z=Math.cos(B*.42)*.22;m(a.program),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,g.read.tex),s.uniform1i(s.getUniformLocation(a.program,"u_target"),0),s.uniform2f(s.getUniformLocation(a.program,"u_point"),.5+Math.sin(B*.23)*.22,.5+Math.cos(B*.19)*.18),s.uniform3f(s.getUniformLocation(a.program,"u_color"),pe,Z,0),s.uniform1f(s.getUniformLocation(a.program,"u_radius"),.0018),s.uniform1f(s.getUniformLocation(a.program,"u_aspect"),te),s.uniform1f(s.getUniformLocation(a.program,"u_velocityField"),1),S(g.write),g.swap()}if(!i){m(u.program),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,g.read.tex),s.uniform1i(s.getUniformLocation(u.program,"u_velocity"),0),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,g.read.tex),s.uniform1i(s.getUniformLocation(u.program,"u_source"),1),s.uniform2f(s.getUniformLocation(u.program,"u_texel"),se[0],se[1]),s.uniform1f(s.getUniformLocation(u.program,"u_dt"),j),s.uniform1f(s.getUniformLocation(u.program,"u_dissipation"),1-Math.min(.18,O.dissipation*2.5)),s.uniform1f(s.getUniformLocation(u.program,"u_velocityField"),1),S(g.write),g.swap(),m(c.program),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,g.read.tex),s.uniform1i(s.getUniformLocation(c.program,"u_velocity"),0),s.uniform2f(s.getUniformLocation(c.program,"u_texel"),se[0],se[1]),S(w),x(_.read,.5,.5,.5),x(_.write,.5,.5,.5),m(f.program);for(let pe=0;pe<14;pe++)s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,_.read.tex),s.uniform1i(s.getUniformLocation(f.program,"u_pressure"),0),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,w.tex),s.uniform1i(s.getUniformLocation(f.program,"u_divergence"),1),s.uniform2f(s.getUniformLocation(f.program,"u_texel"),se[0],se[1]),S(_.write),_.swap();m(p.program),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,_.read.tex),s.uniform1i(s.getUniformLocation(p.program,"u_pressure"),0),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,g.read.tex),s.uniform1i(s.getUniformLocation(p.program,"u_velocity"),1),s.uniform2f(s.getUniformLocation(p.program,"u_texel"),se[0],se[1]),S(g.write),g.swap(),m(u.program),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,g.read.tex),s.uniform1i(s.getUniformLocation(u.program,"u_velocity"),0),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,h.read.tex),s.uniform1i(s.getUniformLocation(u.program,"u_source"),1),s.uniform2f(s.getUniformLocation(u.program,"u_texel"),se[0],se[1]),s.uniform1f(s.getUniformLocation(u.program,"u_dt"),j),s.uniform1f(s.getUniformLocation(u.program,"u_dissipation"),1-Math.min(.22,Math.max(.02,O.dissipation))),s.uniform1f(s.getUniformLocation(u.program,"u_velocityField"),0),S(h.write),h.swap()}m(d.program),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,h.read.tex),s.uniform1i(s.getUniformLocation(d.program,"u_dye"),0),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,E.tex),s.uniform1i(s.getUniformLocation(d.program,"u_atlas"),1),s.uniform2f(s.getUniformLocation(d.program,"u_resolution"),t.width,t.height);const Se=Math.max(7,O.cellSize)*Math.min(window.devicePixelRatio||1,2);s.uniform2f(s.getUniformLocation(d.program,"u_cell"),Se,Se),s.uniform1f(s.getUniformLocation(d.program,"u_charCount"),E.count),s.uniform3f(s.getUniformLocation(d.program,"u_ink"),K[0],K[1],K[2]),s.uniform3f(s.getUniformLocation(d.program,"u_paper"),re[0],re[1],re[2]),s.uniform1f(s.getUniformLocation(d.program,"u_time"),B),s.uniform1f(s.getUniformLocation(d.program,"u_animate"),O.animate&&!i?1:0),S(null),C=requestAnimationFrame(v)};return C=requestAnimationFrame(v),{setOptions(D){r={...r,...D}},destroy(){P=!1,cancelAnimationFrame(C),U.disconnect(),V.removeEventListener("change",$),window.removeEventListener("pointermove",I),L==null||L.removeEventListener("pointerleave",M),s.deleteProgram(a.program),s.deleteProgram(u.program),s.deleteProgram(c.program),s.deleteProgram(f.program),s.deleteProgram(p.program),s.deleteProgram(d.program),s.deleteShader(l),s.deleteShader(a.fs),s.deleteShader(u.fs),s.deleteShader(c.fs),s.deleteShader(f.fs),s.deleteShader(p.fs),s.deleteShader(d.fs),s.deleteBuffer(y),s.deleteTexture(E.tex);for(const D of[g.read,g.write,h.read,h.write,_.read,_.write,w])s.deleteTexture(D.tex),s.deleteFramebuffer(D.fbo)}}}
export const createAsciiFluid = h2;
