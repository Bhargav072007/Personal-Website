import * as T from "three";

// View-dependent pencil shading on the real airframe. Keep the glTF UVs
// for features like the cockpit glass, cabin windows and engine intakes.
const vertexShader = `
varying vec3 n,eye;
varying vec2 st;
void main(){
  st=uv;
  n=normalize(normalMatrix*normal);
  vec4 p=modelViewMatrix*vec4(position,1.);
  eye=-p.xyz;
  gl_Position=projectionMatrix*p;
}`;
const fragmentShader = `
uniform sampler2D plate;
varying vec3 n,eye;
varying vec2 st;
float grain(vec2 p){
  vec3 h=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
  h+=dot(h,h.yzx+33.33);
  return fract((h.x+h.y)*h.z);
}
float hatch(float a,float width){
 float d=abs(fract(a)-.5);
 return 1.-smoothstep(width,width+.13,d);
}
void main(){
 vec3 N=normalize(n);
 float diffuse=dot(N,normalize(vec3(-.44,.78,.46)));
 float rim=abs(dot(N,normalize(eye)));
 vec3 tex=texture2D(plate,st).rgb;
 float base=dot(tex,vec3(.27,.64,.09));
 float shade=clamp(.42-.45*diffuse+.24*(1.-rim)+.44*(1.-sqrt(base)),0.,1.);
 vec2 p=gl_FragCoord.xy;
 float noise=grain(floor(p))-.5;
 float a=hatch((p.x+p.y*.78)*.135+noise*.085,.13);
 float b=hatch((p.x-p.y*.71)*.114+noise*.07,.105);
 float hatchInk=.79*a*smoothstep(.14,.68,shade)+.62*b*smoothstep(.47,.91,shade);
 float value=clamp(shade*.38+hatchInk+noise*.075+.8*(1.-smoothstep(.015,.17,rim))+.64*(1.-smoothstep(.02,.32,base)),0.,1.);
 vec3 paper=mix(vec3(1.,.952,.82),vec3(.54,.88,.85),smoothstep(.21,.66,shade)*.66);
 vec3 pencil=vec3(.035,.105,.145);
 gl_FragColor=vec4(mix(paper,pencil,value),1.);
}`;
export function drawAirframe(mount, template) {
  const plane = template.clone(true);
  const parts = [];
  plane.traverse((o) => {
    if (o.isMesh) parts.push(o);
  });
  for (const part of parts) {
    const map = part.material.map.clone();
    map.needsUpdate = true;
    part.geometry = part.geometry.clone();
    const mat = new T.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: { plate: { value: map } },
      side: T.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    });
    mat.addEventListener("dispose", () => map.dispose());
    part.material = mat;
    const edges = new T.EdgesGeometry(part.geometry, 15);
    const strokes = new T.LineSegments(
      edges,
      new T.LineBasicMaterial({
        color: 0x12212b,
        transparent: true,
        opacity: 0.84,
      }),
    );
    part.add(strokes);
  }
  mount.add(plane);
  // Projection lines extend to the wing tips and the longitudinal axis.
  const points = [];
  function mark(x, z, u, v) {
    points.push(x, 0, z, u, 0, v);
  }
  mark(0, -3, 0, 2.95);
  mark(-2.77, -0.36, 2.77, -0.36);
  for (const z of [-2.37, 2.37]) mark(-0.69, z, 0.69, z);
  for (const x of [-2.18, 2.18]) {
    mark(x, -1.65, x, 0.46);
    mark(x - 0.1, -0.48, x + 0.1, -0.24);
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  const projection = new T.LineSegments(
    geo,
    new T.LineDashedMaterial({
      color: 0xff926e,
      dashSize: 0.063,
      gapSize: 0.035,
      opacity: 0.78,
      transparent: true,
    }),
  );
  projection.computeLineDistances();
  mount.add(projection);
}
