"use client";
import { useEffect, useRef } from "react";

// Rotate the texture around a sphere while the light stays fixed. A rendered
// still underneath is also the fallback for reduced motion and unavailable GL.
const vertex = `
 attribute vec2 pt;
 varying vec2 pos;
 void main(){
   pos = vec2(pt.x, -pt.y);
   gl_Position = vec4(pt, 0., 1.);
 }`;
const fragment = `
 precision highp float;
 varying vec2 pos;
 uniform sampler2D globe;
 uniform float longitude;
 void main(){
   float d = dot(pos,pos);
   if (d > 1.) discard;
   float z = sqrt(1.-d);
   vec2 uv = vec2(atan(pos.x,z)*.15915494 + longitude, asin(pos.y)*.31830989) + .5;
   vec3 sampleData = texture2D(globe, uv).rgb;
   float inc = dot(pos,vec2(-.73,-.68));
   float light = clamp(inc - .45*z + .2,0.,1.);
   float diff = clamp(light*(.58+.52*sampleData.r),0.,1.);
   float spec = sampleData.g*diff*diff;
   float edge = pow(1.-z,3.2)*(.18+.92*clamp(inc+.12,0.,1.));
   float cities = sampleData.b*clamp((.45-light)*4.,0.,1.);
   vec3 rgb = vec3(5.,10.,28.)+vec3(7.,13.,21.)*sampleData.r
    +vec3(22.,85.,185.)*diff + vec3(142.,144.,93.)*spec
    +vec3(180.,220.,244.)*edge + vec3(238.,174.,92.)*cities;
   gl_FragColor=vec4(rgb/255.,1.);
 }`;

function animate(el: HTMLCanvasElement) {
  const gl = el.getContext("webgl", {
    antialias: false,
    depth: false,
    powerPreference: "low-power",
  });
  if (!gl) return;
  const program = gl.createProgram();
  if (!program) return;
  for (const [type, src] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return;
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const point = gl.getAttribLocation(program, "pt");
  gl.enableVertexAttribArray(point);
  gl.vertexAttribPointer(point, 2, gl.FLOAT, false, 0, 0);
  const offset = gl.getUniformLocation(program, "longitude");
  const texture = gl.createTexture();
  const map = new Image();
  let last = 0,
    longitude = 0,
    timer = 0,
    visible = false,
    ready = false;

  function draw() {
    const now = performance.now();
    longitude -= Math.min(120, now - last) / 132000;
    last = now;
    gl!.uniform1f(offset, longitude);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    timer = window.setTimeout(draw, 50);
  }
  function update() {
    clearTimeout(timer);
    if (ready && visible && !document.hidden && !gl!.isContextLost()) {
      last = performance.now();
      draw();
    }
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  observer.observe(el);
  document.addEventListener("visibilitychange", update);
  map.onload = () => {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, map);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    ready = true;
    update();
  };
  map.src = "/art/surface.webp";
  return () => {
    map.onload = null;
    observer.disconnect();
    document.removeEventListener("visibilitychange", update);
    clearTimeout(timer);
    gl.deleteTexture(texture);
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
  };
}

export default function Planet({ stopped }: { stopped: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current;
    if (!el || stopped) return;
    return animate(el);
  }, [stopped]);
  return (
    <div aria-hidden="true" className="planet">
      <canvas width="768" height="768" ref={canvas} />
    </div>
  );
}

// Use the same ellipse in SVG coordinates for both the ring and its button.
const orbits = [
  { key: "brief", rx: 308, ry: 76, tilt: -4, angle: 207, opacity: 0.58 },
  { key: "db", rx: 359, ry: 111, tilt: -25, angle: -48, opacity: 0.64 },
  { key: "ai", rx: 318, ry: 138, tilt: 37, angle: 42, opacity: 0.52 },
];

export function projectPosition(key: string) {
  const orbit = orbits.find((item) => item.key === key);
  if (!orbit) return;
  const tilt = (orbit.tilt * Math.PI) / 180;
  const angle = (orbit.angle * Math.PI) / 180;
  const x = orbit.rx * Math.cos(angle);
  const y = orbit.ry * Math.sin(angle);
  return {
    left: ((350 + x * Math.cos(tilt) - y * Math.sin(tilt)) / 700 * 100).toFixed(4) + "%",
    top: ((280 + x * Math.sin(tilt) + y * Math.cos(tilt)) / 560 * 100).toFixed(4) + "%",
  };
}

export function Orbits({ front = false }: { front?: boolean }) {
  return (
    <svg
      className={front ? "orbits front" : "orbits"}
      aria-hidden="true"
      viewBox="0 0 700 560"
      fill="none"
      stroke="currentColor"
    >
      {!front && (
        <>
          <circle cx="350" cy="280" r="336" opacity=".14" />
          <circle cx="350" cy="280" r="238" opacity=".35" />
          <circle
            cx="350"
            cy="280"
            r="242"
            strokeWidth="6"
            strokeDasharray="1 14.205"
            opacity=".42"
          />
          <circle
            cx="350"
            cy="280"
            r="246"
            strokeWidth="12"
            strokeDasharray="1.5 75.78"
            opacity=".45"
          />
          <path
            d="M64 357h11m-5.5-5.5v11M595 186h9m-4.5-4.5v9M195 62h7m-3.5-3.5v7M389 477h9m-4.5-4.5v9"
            opacity=".9"
          />
          <circle cx="350" cy="42" r="2.4" fill="currentColor" />
          <circle cx="588" cy="280" r="2.2" fill="currentColor" />
          <circle cx="182" cy="448" r="2.1" fill="currentColor" />
        </>
      )}
      {orbits.map(({ key, rx, ry, tilt, opacity }) => (
        <path
          key={key}
          d={`M${350 + rx} 280a${rx} ${ry} 0 0 ${front ? 1 : 0} ${-2 * rx} 0`}
          transform={`rotate(${tilt} 350 280)`}
          opacity={opacity}
        />
      ))}
    </svg>
  );
}
