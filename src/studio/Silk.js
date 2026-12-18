import * as T from "three";
// Each filament runs continuously from the portrait loop into a projected wake.
// Authored coordinates use the proportions of the two-section artboard.
const vertexShader = `
uniform float phase, progress, mobile, trail, lightMode, reveal;
varying vec4 dye;
vec2 bez(vec2 a,vec2 b,vec2 c,vec2 d,float t){
 float r=1.-t;
 return r*r*r*a+3.*r*r*t*b+3.*r*t*t*c+t*t*t*d;
}
void main(){
 float u=position.x;
 float v=position.y;
 float seed=position.z;
 float t=phase;
 float bend=sin(t*.66+v*1.5);
 float k=v*.039+.007*bend;
 vec2 p;
 float w=u*4.;
 vec2 A=vec2(.24+k*1.8,.56);
 vec2 B=vec2(.63+k*.55,.38+k);
 vec2 C=vec2(.93+k,.235-k);
 vec2 D=vec2(.51+k,.335-k*.8);
 vec2 E=vec2(1.12,.36+k);
 if(w<1.)p=bez(A,vec2(.27+k,.415+k*.5),vec2(.45,.31+k),B,w);
 else if(w<2.)p=bez(B,vec2(.82,.465+k),vec2(.94+k,.297+k),C,w-1.);
 else if(w<3.)p=bez(C,vec2(1.09+k,.025-k),vec2(.544+k,.09-k),D,w-2.);
 else p=bez(D,vec2(.37+k,.54-k),vec2(.93,.31+k),E,w-3.);
 // The depth of the twist changes the perceived spacing between silk strands.
 float depth=sin(18.*u+t*.7+v*.75);
 p+=vec2(.012*cos(t*.45+9.*u),.012*depth+.004*sin(v*3.+u*31.+t));
 p.x+=.018*v*depth+.005*seed;
 p.x=mix(p.x,.5+(p.x-.73)*1.46,mobile);
 p.y=mix(p.y,.275+p.y*.53,mobile);
 float a=clamp((progress+u*.25-.08)*1.07,0.,1.);
 float blend=mix(smoothstep(0.,1.,a),1.,trail);
 float x=u*1.36-.16;
 float y=.866-.24*x+.037*sin(9.*x+phase*.42+v*.6)+v*(.055+.027*cos(8.*x+phase*.46));
 y=mix(y,.925-.104*x+.017*sin(9.*x+phase*.42+v*.6)+v*.028,mobile);
 vec2 q=vec2(x,y);
 vec2 pos=mix(p,q,blend);
 pos.x+=.09*sin(blend*3.14159)*sin(7.*u+v);
 pos.y+=.027*sin(blend*3.14159)*sin(16.*u+1.2*v+phase);
 float bright=pow(.5+.5*cos(21.*u-1.15*t+v*1.8),5.);
 float glint=pow(.5+.5*cos(32.*u+t*1.3-v*.2),22.);
 float metal=clamp(.18+.42*seed+.42*bright+.24*glint+.17*depth,0.,1.);
 vec3 night=mix(vec3(.84,.165,.006),vec3(1.,.66,.08),metal);
 night=mix(night,vec3(1.,.94,.65),bright*.81);
 vec3 day=mix(vec3(.8,.18,.0),vec3(1.,.71,.12),metal);
 float alpha=(.22+.52*seed+.25*bright+.13*glint);
 float seam=mix(.506,.541,mobile);
 // A diagonal travelling reveal makes the leading threads cross first.
 float fade=1.-smoothstep(seam-.012,seam+.002,pos.y);
 float leftMask=mix(smoothstep(.32,.56,pos.x),1.,smoothstep(.34,.47,pos.y));
 float body=mix(1.,.25,smoothstep(.49,.98,blend));
 float mask=mix(leftMask*max(fade, smoothstep(.03,.27,progress)),.86*reveal,trail);
 mask*=mix(body,1.,trail);
 mask*=mix(1.,smoothstep(.34,.416,pos.y),mobile);
 mask*=mix(1.,smoothstep(.23,.55,pos.x),smoothstep(seam,seam+.15,pos.y));
 dye=vec4(mix(night,day,lightMode),alpha*mask);
 gl_Position=vec4(2.*pos.x-1.,1.-2.*pos.y,0.,1.);
}`;
export function silkLayer(trail) {
  const coords = [],
    indices = [];
  const count = trail ? 65 : 112,
    segments = 228;
  for (let i = 0; i < count; i++) {
    const seed = (((Math.sin(i * 57.92) * 9851.247) % 1) + 1) % 1;
    for (let j = 0; j <= segments; j++) {
      const n = coords.length / 3;
      coords.push(j / segments, (2 * i) / (count - 1) - 1, seed);
      if (j) indices.push(n - 1, n);
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(coords, 3));
  geo.setIndex(indices);
  const uniforms = {
    phase: { value: 0 },
    progress: { value: 0 },
    mobile: { value: 0 },
    lightMode: { value: 0 },
    reveal: { value: 1 },
    trail: { value: trail ? 1 : 0 },
  };
  const material = new T.ShaderMaterial({
    uniforms,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    vertexShader,
    fragmentShader: `varying vec4 dye;void main(){gl_FragColor=dye;}`,
  });
  const mesh = new T.LineSegments(geo, material);
  mesh.frustumCulled = false;
  return { mesh, uniforms };
}
