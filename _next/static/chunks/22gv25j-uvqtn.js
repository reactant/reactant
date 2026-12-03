(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,1995,a=>{"use strict";let b,c,d=Math.sqrt(8/3),e=26*Math.PI/180,f=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],g=a=>{let b=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/b,a[1]/b,a[2]/b]},h=(a,b,c)=>a+(b-a)*c,i=(a,b,c)=>Math.min(c,Math.max(b,a)),j=(a,b,c)=>{let d=i((c-a)/(b-a),0,1);return d*d*(3-2*d)},k=[0,0,0,1];function l(a,b){let[c,d,e]=g(a),f=Math.sin(b/2);return[c*f,d*f,e*f,Math.cos(b/2)]}function m(a,b){let[c,d,e,f]=a,[g,h,i,j]=b;return[f*g+c*j+d*i-e*h,f*h-c*i+d*j+e*g,f*i+c*h-d*g+e*j,f*j-c*g-d*h-e*i]}function n(a,b){let c=[a[0],a[1],a[2]],d=f(c,b).map(a=>2*a),e=f(c,d);return[b[0]+a[3]*d[0]+e[0],b[1]+a[3]*d[1]+e[1],b[2]+a[3]*d[2]+e[2]]}function o(a,b){let[c,d,e,f]=a;return b[0]=1-2*(d*d+e*e),b[1]=2*(c*d+e*f),b[2]=2*(c*e-d*f),b[3]=2*(c*d-e*f),b[4]=1-2*(c*c+e*e),b[5]=2*(d*e+c*f),b[6]=2*(c*e+d*f),b[7]=2*(d*e-c*f),b[8]=1-2*(c*c+d*d),b}function p(a,b,c,d){for(let b=0;b<3;b++){for(let e=0;e<3;e++)d[4*b+e]=a[3*b+e]*c[b];d[4*b+3]=0}return d[12]=b[0],d[13]=b[1],d[14]=b[2],d[15]=1,d}let q=Array.from({length:8},(a,b)=>[1&b?1:-1,2&b?1:-1,4&b?1:-1]),r=q.flatMap((a,b)=>[1,2,4].map(a=>({a:b,b:b|a,axis:Math.log2(a)})).filter(({a:a,b})=>b!==a)),s=q.map((a,b)=>[1^b,2^b,4^b]),t=(a,b)=>r.findIndex(c=>c.a===a&&c.b===b||c.a===b&&c.b===a),u=[l([0,0,1],-Math.PI/2),k,l([1,0,0],Math.PI/2)],v=m(l([0,0,1],-Math.atan2((c=n(b=function(a,b){let c=a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+1;if(c<1e-6)return[1,0,0,0];let[d,e,g]=f(a,b),h=Math.hypot(d,e,g,c);return[d/h,e/h,g/h,c/h]}(g([1,1,1]),[0,0,1]),[-1,0,0]))[1],c[0])),b),w=`
attribute vec3 aPosition;
attribute vec3 aNormal;
uniform mat4 uModel;
uniform mat3 uRotation;
uniform mat4 uProjection;
uniform float uDistance;
varying vec3 vNormal;
varying vec3 vView;
varying float vAxis;
void main() {
  vec4 position = uModel * vec4(aPosition, 1.0);
  position.z -= uDistance;
  vView = position.xyz;
  vNormal = uRotation * aNormal;
  vAxis = aPosition.y + 0.5;
  gl_Position = uProjection * position;
}`,x=`
precision mediump float;
varying vec3 vNormal;
varying vec3 vView;
uniform vec3 uTint;
uniform vec3 uEdge;
uniform float uOpacity;
uniform float uFlash;
uniform float uSide;
uniform float uDark;

vec3 studio(vec3 r) {
  float key = max(dot(r, normalize(vec3(-0.55, 0.7, 0.45))), 0.0);
  float fill = max(dot(r, normalize(vec3(0.85, 0.05, 0.55))), 0.0);
  float kick = max(dot(r, normalize(vec3(-0.25, -0.85, 0.45))), 0.0);
  return vec3(1.0) * (pow(key, 48.0) * 2.6 + pow(key, 6.0) * 0.16)
    + vec3(0.30, 0.70, 1.0) * pow(fill, 8.0) * 0.9
    + vec3(0.60, 0.50, 1.0) * pow(kick, 5.0) * 0.75;
}

void main() {
  vec3 n = normalize(vNormal) * uSide;
  vec3 v = normalize(-vView);
  float facing = clamp(dot(n, v), 0.0, 1.0);
  float fresnel = pow(1.0 - facing, 3.0);
  vec3 r = reflect(-v, n);
  vec3 light = studio(r);
  vec3 iridescence = mix(
    vec3(0.42, 0.86, 1.0),
    vec3(0.68, 0.54, 1.0),
    clamp(0.5 + 0.5 * (r.y - n.x * 0.6), 0.0, 1.0)
  );
  float front = step(0.0, uSide);
  float alpha;
  vec3 color;
  if (uDark > 0.5) {
    alpha = (0.1 + 0.55 * fresnel) * mix(0.5, 1.0, front);
    color = uTint * alpha
      + iridescence * fresnel * 0.9
      + light * mix(0.3, 1.0, front)
      + uEdge * uFlash * 0.4;
  } else {
    alpha = (0.14 + 0.72 * fresnel) * mix(0.5, 1.0, front);
    color = mix(uTint, uEdge, fresnel) * alpha
      + light * 0.5 * front
      + uEdge * uFlash * 0.2 * alpha;
  }
  gl_FragColor = vec4(color, alpha) * uOpacity;
}`,y=`
precision mediump float;
varying vec3 vNormal;
varying vec3 vView;
varying float vAxis;
uniform vec3 uColor;
uniform float uIntensity;
uniform float uDark;
uniform vec4 uPulses;
void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(-vView);
  float facing = clamp(dot(n, v), 0.0, 1.0);
  vec4 d = vec4(vAxis) - uPulses;
  vec4 pulse = exp(-d * d * 220.0);
  float boost = pulse.x + pulse.y + pulse.z + pulse.w;
  float glow = (0.35 + 1.25 * pow(facing, 1.2)) * (uIntensity + boost * 2.2);
  if (uDark > 0.5) {
    vec3 color = uColor * glow + vec3(1.0) * pow(facing, 8.0) * 0.5 * uIntensity;
    gl_FragColor = vec4(color, 0.0);
  } else {
    float alpha = clamp(glow * 0.5, 0.0, 0.92);
    gl_FragColor = vec4(uColor * alpha, alpha);
  }
}`,z=`
attribute vec2 aCorner;
uniform vec3 uCenter;
uniform float uSize;
uniform mat4 uProjection;
varying vec2 vUv;
void main() {
  vUv = aCorner;
  gl_Position = uProjection * vec4(uCenter + vec3(aCorner * uSize, 0.0), 1.0);
}`,A=`
precision mediump float;
varying vec2 vUv;
uniform vec3 uColor;
uniform float uIntensity;
uniform float uFalloff;
uniform float uDark;
void main() {
  float d2 = dot(vUv, vUv);
  float a = exp(-d2 * uFalloff) * (1.0 - smoothstep(0.75, 1.0, d2)) * uIntensity;
  gl_FragColor = uDark > 0.5 ? vec4(uColor * a, 0.0) : vec4(uColor * a, a);
}`,B=`
attribute vec3 aPosition;
attribute float aSeed;
uniform mat4 uProjection;
uniform mat3 uRotation;
uniform float uTime;
uniform float uDistance;
uniform float uPointScale;
varying float vAlpha;
void main() {
  float angle = uTime * (0.04 + aSeed * 0.07);
  float c = cos(angle);
  float s = sin(angle);
  vec3 p = vec3(c * aPosition.x - s * aPosition.z, aPosition.y, s * aPosition.x + c * aPosition.z);
  p = uRotation * p;
  p.z -= uDistance;
  gl_Position = uProjection * vec4(p, 1.0);
  gl_PointSize = (1.2 + aSeed * 2.4) * uPointScale / -p.z;
  float twinkle = 0.5 + 0.5 * sin(uTime * (0.7 + aSeed * 1.9) + aSeed * 40.0);
  float edge = 1.0 - smoothstep(0.7, 0.98, length(gl_Position.xy / gl_Position.w));
  float depth = clamp((p.z + uDistance + 3.5) / 7.0, 0.0, 1.0);
  vAlpha = (0.25 + 0.75 * twinkle) * edge * (0.35 + 0.65 * depth);
}`,C=`
precision mediump float;
varying float vAlpha;
uniform vec3 uColor;
uniform float uDark;
uniform float uOpacity;
void main() {
  vec2 d = gl_PointCoord - 0.5;
  float r2 = dot(d, d) * 4.0;
  float a = exp(-r2 * 3.0) * (1.0 - smoothstep(0.6, 1.0, r2)) * vAlpha * uOpacity;
  gl_FragColor = uDark > 0.5 ? vec4(uColor * a, 0.0) : vec4(uColor * a, a) * 0.7;
}`;function D(a,b,c,d,e){let f=a.createProgram();for(let[d,e]of[[a.VERTEX_SHADER,b],[a.FRAGMENT_SHADER,c]]){let b=a.createShader(d);if(!b)throw Error("Could not create a shader");if(a.shaderSource(b,e),a.compileShader(b),!a.getShaderParameter(b,a.COMPILE_STATUS))throw Error(a.getShaderInfoLog(b)??"Shader error");a.attachShader(f,b),a.deleteShader(b)}if(a.linkProgram(f),!a.getProgramParameter(f,a.LINK_STATUS))throw Error(a.getProgramInfoLog(f)??"Program error");return{program:f,uniforms:Object.fromEntries(d.map(b=>[b,a.getUniformLocation(f,b)])),attributes:Object.fromEntries(e.map(b=>[b,a.getAttribLocation(f,b)]))}}let E={tint:[.16,.42,.78],edge:[.45,.78,1],core:[.25,.66,.96],halo:[.2,.55,1],pulse:[.72,.9,1],dust:[.55,.78,1],haloIntensity:.26,haloFlash:.45},F={tint:[.62,.8,.98],edge:[.05,.38,.78],core:[.15,.56,.93],halo:[.36,.66,.98],pulse:[.1,.45,.92],dust:[.2,.5,.9],haloIntensity:.22,haloFlash:.26};a.s(["createMoleculeScene",0,function(a,b,{onReady:c,onFail:f}={}){let g,G,H,I,J={alpha:!0,antialias:!0,premultipliedAlpha:!0,depth:!1,powerPreference:"high-performance"},K=a.getContext("webgl2",J)??a.getContext("webgl",J);if(!K||K.isContextLost())return null;try{let a=["uModel","uRotation","uProjection","uDistance"];g=D(K,w,x,[...a,"uTint","uEdge","uOpacity","uFlash","uSide","uDark"],["aPosition","aNormal"]),G=D(K,w,y,[...a,"uColor","uIntensity","uDark","uPulses"],["aPosition","aNormal"]),H=D(K,z,A,["uCenter","uSize","uProjection","uColor","uIntensity","uFalloff","uDark"],["aCorner"]),I=D(K,B,C,["uProjection","uRotation","uTime","uDistance","uPointScale","uColor","uDark","uOpacity"],["aPosition","aSeed"])}catch(a){return console.error("Could not start the hero scene",a),null}let L=[],M=(a,b=K.ARRAY_BUFFER)=>{let c=K.createBuffer();return K.bindBuffer(b,c),K.bufferData(b,a,K.STATIC_DRAW),L.push(c),c},N=a=>({position:M(new Float32Array(a.positions)),normal:M(new Float32Array(a.normals)),index:M(new Uint16Array(a.indices),K.ELEMENT_ARRAY_BUFFER),count:a.indices.length}),O=N(function(){let a=[],b=[];for(let b=0;b<=28;b++){let c=b/28*Math.PI;for(let b=0;b<=40;b++){let d=b/40*Math.PI*2;a.push(Math.sin(c)*Math.cos(d),Math.cos(c),Math.sin(c)*Math.sin(d))}}for(let a=0;a<28;a++)for(let c=0;c<40;c++){let d=41*a+c,e=d+40+1;b.push(d,d+1,e,e,d+1,e+1)}return{positions:a,normals:a,indices:b}}()),P=N(function(){let a=[],b=[],c=[];for(let c=0;c<=28;c++){let d=c/28*Math.PI*2,e=Math.cos(d),f=Math.sin(d);a.push(e,-.5,f,e,.5,f),b.push(e,0,f,e,0,f)}for(let a=0;a<28;a++){let b=2*a;c.push(b,b+1,b+2,b+1,b+3,b+2)}return{positions:a,normals:b,indices:c}}()),Q=M(new Float32Array([-1,-1,1,-1,-1,1,1,1])),R=new Float32Array(440);for(let a=0;a<110;a++){let b=1.9+1.3*Math.random(),c=Math.acos(2*Math.random()-1),d=Math.random()*Math.PI*2;R.set([b*Math.sin(c)*Math.cos(d),b*Math.cos(c)*.7,b*Math.sin(c)*Math.sin(d),Math.random()],4*a)}let S=M(R),T=new Float32Array(16),U=new Float32Array(16),V=new Float32Array(9),W=o(k,new Float32Array(9)),X=new Float32Array(9),Y=window.matchMedia("(prefers-reduced-motion: reduce)"),Z=document.documentElement.classList.contains("dark"),$=15,_=1,aa=!1,ab=!0,ac=0,ad=!1,ae=0,af=performance.now(),ag=0,ah={x:0,y:0,targetX:0,targetY:0},ai=k,aj={x:0,y:0},ak=null,al=-1/0,am=1.4,an=new Float32Array(8),ao=[],ap=v,aq=q.map(()=>({x:0,y:0,z:0,r:0}));function ar(){let b,c=Math.min(window.devicePixelRatio||1,2),f=a.clientWidth*c,g=a.clientHeight*c;if(f*g>32e5){let a=Math.sqrt(32e5/(f*g));f*=a,g*=a}a.width=Math.max(1,Math.round(f)),a.height=Math.max(1,Math.round(g)),K.viewport(0,0,a.width,a.height);let h=a.width/a.height;b=1/Math.tan(e/2),T.fill(0),T[0]=b/h,T[5]=b,T[10]=-100.1/99.9,T[11]=-1,T[14]=-20/99.9,$=1/Math.tan(e/2)*d*Math.min(1,1/h)/.47,_=.0065*a.height*$,aw()||av()}function as(a,b,c){if(b.has(a)){an[a]=Math.max(an[a],.35);return}for(let d of(b.add(a),an[a]=1,s[a]))if(!(d===c||b.has(d))){if(ao.length>=48)break;ao.push({bond:t(a,d),from:a,to:d,start:ae,reaction:b})}}function at(a,b){let c=a.attributes.aPosition,d=a.attributes.aNormal;K.bindBuffer(K.ARRAY_BUFFER,b.position),K.enableVertexAttribArray(c),K.vertexAttribPointer(c,3,K.FLOAT,!1,0,0),K.bindBuffer(K.ARRAY_BUFFER,b.normal),K.enableVertexAttribArray(d),K.vertexAttribPointer(d,3,K.FLOAT,!1,0,0),K.bindBuffer(K.ELEMENT_ARRAY_BUFFER,b.index)}function au(a){a&&Z?K.blendFuncSeparate(K.ONE,K.ONE,K.ZERO,K.ONE):K.blendFunc(K.ONE,K.ONE_MINUS_SRC_ALPHA)}function av(){if(!K||aa||a.width<2)return;let b=Z?E:F;K.clearColor(0,0,0,0),K.clear(K.COLOR_BUFFER_BIT),K.enable(K.BLEND),K.disable(K.DEPTH_TEST),K.enable(K.CULL_FACE),o(ap,X);let d=q.map(a=>n(ap,a)),f=a=>h(.16,1,j(-1.6,.6,a)),i=1/Math.tan(e/2),k=a.width/a.height;d.forEach(([a,b,c],d)=>{let e=$-c;aq[d].x=a*i/k/e*.5+.5,aq[d].y=.5-b*i/e*.5,aq[d].z=c,aq[d].r=.27*i/e*.5}),(({program:a})=>K.useProgram(a))(I),au(!0),K.uniformMatrix4fv(I.uniforms.uProjection,!1,T),K.uniformMatrix3fv(I.uniforms.uRotation,!1,X),K.uniform1f(I.uniforms.uTime,ae),K.uniform1f(I.uniforms.uDistance,$),K.uniform1f(I.uniforms.uPointScale,_),K.uniform3fv(I.uniforms.uColor,b.dust),K.uniform1f(I.uniforms.uDark,+!!Z),K.uniform1f(I.uniforms.uOpacity,1),K.bindBuffer(K.ARRAY_BUFFER,S),K.enableVertexAttribArray(I.attributes.aPosition),K.vertexAttribPointer(I.attributes.aPosition,3,K.FLOAT,!1,16,0),K.enableVertexAttribArray(I.attributes.aSeed),K.vertexAttribPointer(I.attributes.aSeed,1,K.FLOAT,!1,16,12),K.drawArrays(K.POINTS,0,110),K.disableVertexAttribArray(I.attributes.aSeed),(({program:a})=>K.useProgram(a))(H),au(!0),K.uniformMatrix4fv(H.uniforms.uProjection,!1,T),K.uniform1f(H.uniforms.uDark,+!!Z),K.bindBuffer(K.ARRAY_BUFFER,Q),K.enableVertexAttribArray(H.attributes.aCorner),K.vertexAttribPointer(H.attributes.aCorner,2,K.FLOAT,!1,0,0),K.uniform3fv(H.uniforms.uColor,b.halo),K.uniform1f(H.uniforms.uFalloff,5),d.forEach(([a,c,d],e)=>{K.uniform3f(H.uniforms.uCenter,a,c,d-$),K.uniform1f(H.uniforms.uSize,.27*(3.4+1.6*an[e])),K.uniform1f(H.uniforms.uIntensity,(b.haloIntensity+an[e]*b.haloFlash)*f(d)),K.drawArrays(K.TRIANGLE_STRIP,0,4)});let l=r.map(()=>[-9,-9,-9,-9]);for(let a of ao){let b=l[a.bond],c=b.indexOf(-9);if(c<0)continue;let d=j(0,1,(ae-a.start)/.62);b[c]=r[a.bond].a===a.from?d:1-d}for(let a of[...d.map((a,b)=>({kind:"atom",index:b,z:a[2]})),...r.map((a,b)=>({kind:"bond",index:b,z:(d[a.a][2]+d[a.b][2])/2}))].sort((a,b)=>a.z-b.z)){let c=f(a.z);if("atom"===a.kind){let e=d[a.index];s(O,W,e,.27,c,an[a.index]),w(O,W,e,[.1,.1,.1],b.core,(.75+1.8*an[a.index])*c,null),s(O,W,e,.27,c,an[a.index],!0)}else{let e=r[a.index],f=d[e.a],g=d[e.b],h=[(f[0]+g[0])/2,(f[1]+g[1])/2,(f[2]+g[2])/2];o(m(ap,u[e.axis]),V);let i=.5*Math.max(an[e.a],an[e.b]);t(h,1.541,c,i,!1),w(P,V,h,[.02,1.541,.02],b.core,(.32+i)*c,l[a.index]),t(h,1.541,c,i,!0)}}for(let a of((({program:a})=>K.useProgram(a))(H),au(!0),K.bindBuffer(K.ARRAY_BUFFER,Q),K.vertexAttribPointer(H.attributes.aCorner,2,K.FLOAT,!1,0,0),K.uniform3fv(H.uniforms.uColor,b.pulse),K.uniform1f(H.uniforms.uFalloff,7),ao)){let b=d[a.from],c=d[a.to],e=(ae-a.start)/.62;for(let a=0;a<3;a++){let d=j(0,1,e-.07*a);if(d<=0)continue;let g=[h(b[0],c[0],d),h(b[1],c[1],d),h(b[2],c[2],d)];K.uniform3f(H.uniforms.uCenter,g[0],g[1],g[2]-$),K.uniform1f(H.uniforms.uSize,.22-.05*a),K.uniform1f(H.uniforms.uIntensity,(1.1-.35*a)*f(g[2])),K.drawArrays(K.TRIANGLE_STRIP,0,4)}}function s(a,b,c,d,e,f,g=!1){v(a,b,c,[d,d,d],e,f,g)}function t(a,b,c,d,e){v(P,V,a,[.076,b,.076],.9*c,d,e)}function v(a,c,d,e,f,h,i){(({program:a})=>K.useProgram(a))(g),au(!1),K.cullFace(i?K.BACK:K.FRONT),at(g,a),K.uniformMatrix4fv(g.uniforms.uModel,!1,p(c,d,e,U)),K.uniformMatrix3fv(g.uniforms.uRotation,!1,c),K.uniformMatrix4fv(g.uniforms.uProjection,!1,T),K.uniform1f(g.uniforms.uDistance,$),K.uniform3fv(g.uniforms.uTint,b.tint),K.uniform3fv(g.uniforms.uEdge,b.edge),K.uniform1f(g.uniforms.uOpacity,f),K.uniform1f(g.uniforms.uFlash,h),K.uniform1f(g.uniforms.uSide,i?1:-1),K.uniform1f(g.uniforms.uDark,+!!Z),K.drawElements(K.TRIANGLES,a.count,K.UNSIGNED_SHORT,0)}function w(a,b,c,d,e,f,g){(({program:a})=>K.useProgram(a))(G),au(!0),K.cullFace(K.BACK),at(G,a),K.uniformMatrix4fv(G.uniforms.uModel,!1,p(b,c,d,U)),K.uniformMatrix3fv(G.uniforms.uRotation,!1,b),K.uniformMatrix4fv(G.uniforms.uProjection,!1,T),K.uniform1f(G.uniforms.uDistance,$),K.uniform3fv(G.uniforms.uColor,e),K.uniform1f(G.uniforms.uIntensity,f),K.uniform1f(G.uniforms.uDark,+!!Z),K.uniform4fv(G.uniforms.uPulses,g??[-9,-9,-9,-9]),K.drawElements(K.TRIANGLES,a.count,K.UNSIGNED_SHORT,0)}K.disableVertexAttribArray(H.attributes.aCorner),ad||(ad=!0,c?.())}let aw=()=>0!==ac;function ax(a){ac=0;let b=Math.min(.05,(a-af)/1e3);af=a,function(a){ae+=a;let b=Y.matches,c=j(0,1,ag=b?0:Math.min(1,ag+a/3.2)),d=1-Math.exp(-(3*a));ah.x+=((b?0:ah.targetX)-ah.x)*d,ah.y+=((b?0:ah.targetY)-ah.y)*d;let e=c*(.44*Math.sin(.23*ae)+.12*Math.sin(.57*ae))+.34*ah.x,f=.27*Math.sin(.19*ae+1.2)*c-.26*ah.y,g=.12*c*Math.sin(.11*ae+.4);if(ak?.rotates)al=ae;else{var i,n;let b,c,d,e=Math.hypot(aj.x,aj.y);e>1e-4&&(ai=m(l([aj.y,aj.x,0],e*a),ai),aj.x*=Math.exp(-(2.6*a)),aj.y*=Math.exp(-(2.6*a))),i=ai,n=1-Math.exp(-(.9*a)),b=i[0]*k[0]+i[1]*k[1]+i[2]*k[2]+i[3]*k[3]<0,d=Math.hypot(...c=i.map((a,c)=>h(a,b?-k[c]:k[c],n)))||1,ai=c.map(a=>a/d)}ap=m(ai,m(m(l([0,1,0],e),l([1,0,0],f)),m(l([0,0,1],g),v)));for(let b=0;b<8;b++)an[b]*=Math.exp(-(2.4*a));let o=[];for(let a of(ao=ao.filter(a=>ae-a.start<.62||(o.push(a),!1)),o))as(a.to,a.reaction,a.from);!b&&ae>am&&(ae-al>4&&as(am<2?7:Math.floor(8*Math.random()),new Set,-1),am=ae+3.4+2.2*Math.random())}(b),av(),ay()}function ay(){aa||ac||!ab||document.hidden||(!Y.matches||ao.length>0||an.some(a=>a>.02))&&(af=performance.now(),ac=requestAnimationFrame(ax))}function az(){ac&&cancelAnimationFrame(ac),ac=0}function aA(b){let c,{x:d,y:e}=(c=a.getBoundingClientRect(),{x:(b.clientX-c.left)/c.width,y:(b.clientY-c.top)/c.height}),f=a.getBoundingClientRect(),g=f.width/f.height,h=-1,i=1/0;return aq.forEach((a,b)=>{let c=(d-a.x)*g,f=e-a.y,j=1.7*a.r,k=Math.hypot(c,f),l=k-.001*a.z;k<j&&l<i&&(i=l,h=b)}),h}function aB(a){if(ak&&a.pointerId===ak.id){let b=a.clientX-ak.x,c=a.clientY-ak.y,d=Math.max(1,a.timeStamp-ak.time)/1e3;if(ak.x=a.clientX,ak.y=a.clientY,ak.time=a.timeStamp,Math.hypot(a.clientX-ak.startX,a.clientY-ak.startY)>4&&(ak.moved=!0),!ak.rotates)return;let e=.009*Math.hypot(b,c);e>0&&(ai=m(l([c,b,0],e),ai),aj.x=i(.009*b/d,-6,6),aj.y=i(.009*c/d,-6,6)),ay();return}if("mouse"!==a.pointerType||!ab)return;let c=b.getBoundingClientRect();ah.targetX=i((a.clientX-c.left)/c.width*2-1,-1.2,1.2),ah.targetY=i((a.clientY-c.top)/c.height*2-1,-1.2,1.2),a.target instanceof Node&&b.contains(a.target)&&(b.style.cursor=aC(a))}function aC(a){return aA(a)>=0?"pointer":Y.matches?"":"grab"}function aD(a){if(0!==a.button)return;let c="touch"!==a.pointerType&&!Y.matches;ak={id:a.pointerId,x:a.clientX,y:a.clientY,startX:a.clientX,startY:a.clientY,time:a.timeStamp,moved:!1,rotates:c},c&&(aj.x=0,aj.y=0,b.setPointerCapture(a.pointerId),b.style.cursor="grabbing",a.preventDefault())}function aE(a){if(!ak||a.pointerId!==ak.id)return;let{moved:c}=ak;if(ak=null,b.hasPointerCapture(a.pointerId)&&b.releasePointerCapture(a.pointerId),!c){let b=aA(a);b>=0&&(al=ae,as(b,new Set,-1))}"mouse"===a.pointerType&&(b.style.cursor=aC(a)),ay()}function aF(a){ak?.id===a.pointerId&&(ak=null)}function aG(){ah.targetX=0,ah.targetY=0}let aH=new ResizeObserver(ar);aH.observe(a);let aI=new IntersectionObserver(([a])=>{(ab=a.isIntersecting)?ay():az()});aI.observe(b);let aJ=new MutationObserver(()=>{let a=document.documentElement.classList.contains("dark");a!==Z&&(Z=a,aw()||av())});aJ.observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});let aK=()=>document.hidden?az():ay(),aL=()=>{Y.matches||ay()},aM=a=>{a.preventDefault(),az(),aa=!0,f?.()};return document.addEventListener("visibilitychange",aK),Y.addEventListener("change",aL),a.addEventListener("webglcontextlost",aM),window.addEventListener("pointermove",aB,{passive:!0}),b.addEventListener("pointerdown",aD),b.addEventListener("pointerup",aE),b.addEventListener("pointercancel",aF),b.addEventListener("pointerleave",aG),ar(),av(),ay(),{dispose(){for(let{program:c}of(aa=!0,az(),aH.disconnect(),aI.disconnect(),aJ.disconnect(),document.removeEventListener("visibilitychange",aK),Y.removeEventListener("change",aL),a.removeEventListener("webglcontextlost",aM),window.removeEventListener("pointermove",aB),b.removeEventListener("pointerdown",aD),b.removeEventListener("pointerup",aE),b.removeEventListener("pointercancel",aF),b.removeEventListener("pointerleave",aG),b.style.cursor="",[g,G,H,I]))K.deleteProgram(c);for(let a of L)K.deleteBuffer(a)}}}])}]);