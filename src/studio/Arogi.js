import * as T from "three";

const TAU = 2 * Math.PI;
const { sin, cos, abs } = Math;

// The embroidery follows the mesh UVs. Lighting uses view-space normals so
// the satin and twisted gold catch the light as the visitor turns the emblem.
const vertexShader = `
varying vec3 N,V;
varying vec2 thread;
void main(){
  vec4 p=modelViewMatrix*vec4(position,1.);
  V=-p.xyz;
  N=normalMatrix*normal;
  thread=uv;
  gl_Position=projectionMatrix*p;
}`;
const fragmentShader = `
varying vec3 N,V;
varying vec2 thread;
float strand(float phase){
  return cos(phase)*exp(-.16*pow(length(vec2(dFdx(phase),dFdy(phase))),2.));
}
void main(){
  vec3 n=normalize(N),v=normalize(V);
  vec3 key=normalize(vec3(-.47,.83,.6));
  vec3 halfDir=normalize(key+v);
  float facing=abs(dot(n,v));
  float light=.5+.5*dot(n,key);
  float reflection=clamp(dot(n,halfDir),0.,1.);
  float u=thread.x, w=thread.y;
  #ifdef CORD
    float twist=strand(u+3.*w);
    float shine=clamp(.56+.34*cos(10.*dot(n,halfDir))+.23*twist+.25*light,0.,1.);
    vec3 col=mix(vec3(.46,.19,.018),vec3(1.,.69,.19),shine*shine);
    col+=vec3(.67,.7,.55)*pow(shine,9.)*light;
  #else
    float ridge=abs(cos(w));
    float fiber=64.*cos(w)+3.*sin(2.*u+3.*cos(w))+2.*sin(u)+4.*u;
    float grain=.07*strand(fiber)+.055*strand(1.75*fiber+2.*sin(u*3.));
    float stitch=.5+.5*strand(2.*u+6.*cos(w));
    float glow=clamp(.16+.58*light+.16*facing-.29*ridge*ridge+grain+.065*stitch,0.,1.);
    vec3 col=mix(vec3(.39,.047,.006),vec3(1.,.36,.008),smoothstep(.05,.78,glow));
    col+=vec3(.35,.34,.09)*(pow(reflection,13.)+.38*pow(glow,5.));
    col*=.88+.12*stitch+grain;
  #endif
  gl_FragColor=vec4(col,1.);
}`;

// Sweep a closed, oval cross-section around a pair of polar outlines.
// Each hem is a separate raised gold cord, including on the reverse side.
function band(group, outline, depth, segments, turns, trim = true) {
  function sweep(side) {
    const around = side ? 8 : 20;
    const points = [],
      uv = [],
      tri = [];
    for (let i = 0; i <= segments; i++) {
      const a = (TAU * i) / segments,
        [inner, outer] = outline(a);
      const mid = (outer + inner) / 2,
        width = (outer - inner) / 2;
      for (let j = 0; j <= around; j++) {
        const b = (TAU * j) / around;
        const r = side
          ? mid + side * (width + 0.004) + 0.016 * cos(b)
          : mid + width * cos(b);
        const z = side
          ? 0.018 * sin(b)
          : depth * sin(b) * Math.min(1, width / 0.05);
        points.push(r * cos(a), r * sin(a), z);
        uv.push(a * (side ? Math.round(segments * 0.24) : turns), b);
        if (i && j) {
          const k = i * (around + 1) + j,
            l = k - around - 1;
          tri.push(l - 1, k - 1, k, l - 1, k, l);
        }
      }
    }
    const geometry = new T.BufferGeometry();
    geometry.setAttribute("position", new T.Float32BufferAttribute(points, 3));
    geometry.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    geometry.setIndex(tri);
    geometry.computeVertexNormals();
    const material = new T.ShaderMaterial({
      vertexShader,
      fragmentShader,
      defines: side ? { CORD: 1 } : {},
    });
    group.add(new T.Mesh(geometry, material));
  }
  sweep(0);
  if (trim) {
    sweep(-1);
    sweep(1);
  }
}

// The waist and the tip are both pointed, with a curved shoulder between.
function petal(a, count) {
  const u = Math.abs((((a * count) / TAU) % 1) - 0.5) * 2;
  return u + 0.062 * sin(TAU * u);
}
export function arogi(root) {
  const layers = [];
  function layer(z, outline, depth, steps, turns, trim = true) {
    const group = new T.Group();
    root.add(group);
    layers.push({ group, z });
    band(group, outline, depth, steps, turns, trim);
  }
  layer(
    -0.15,
    (a) => {
      const t = petal(a, 8);
      return [1.04 + 0.46 * t, 1.31 + 0.41 * t];
    },
    0.078,
    768,
    48,
  );
  layer(
    -0.045,
    (a) => {
      const t = petal(a, 16);
      return [0.81 + 0.34 * t, 1.01 + 0.34 * t];
    },
    0.081,
    768,
    48,
  );
  layer(0.058, () => [0.68, 0.856], 0.082, 448, 28);
  layer(0.02, (a) => [0.364 + 0.116 * petal(a, 16), 0.586], 0.067, 512, 32);
  layer(
    0.105,
    (a) => [0.004, 0.165 + 0.072 * petal(a, 12)],
    0.065,
    288,
    24,
    false,
  );
  return {
    root,
    update(t, offset, focus, sweep = 0) {
      root.rotation.set(
        0.08 * sin(t * 0.6),
        -0.09 + 0.16 * sin(t * 0.53),
        0.053 * t,
      );
      for (const { group, z } of layers) {
        group.position.z = z * (1 + 3.2 * abs(sweep));
        group.rotation.z = z * 0.92 * sweep;
      }
    },
  };
}
