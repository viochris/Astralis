import { useEffect, useRef } from 'react';

interface Star3DCanvasProps {
  coreHex: string;
  glowHex: string;
  spotStrength?: number;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

const VERT_SRC = `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision highp float;
  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec3 uCoreColor;
  uniform vec3 uGlowColor;
  uniform float uYaw;
  uniform float uPitch;
  uniform float uSpotStrength;

  // Hash & 3D Value Noise for seamless spherical solar granulation
  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  float noise3(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);

    return mix(
      mix(
        mix(hash31(i + vec3(0.0, 0.0, 0.0)), hash31(i + vec3(1.0, 0.0, 0.0)), f.x),
        mix(hash31(i + vec3(0.0, 1.0, 0.0)), hash31(i + vec3(1.0, 1.0, 0.0)), f.x),
        f.y
      ),
      mix(
        mix(hash31(i + vec3(0.0, 0.0, 1.0)), hash31(i + vec3(1.0, 0.0, 1.0)), f.x),
        mix(hash31(i + vec3(0.0, 1.0, 1.0)), hash31(i + vec3(1.0, 1.0, 1.0)), f.x),
        f.y
      ),
      f.z
    );
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 5; i++) {
      v += amp * noise3(p);
      p = p * 2.05 + vec3(13.1, 7.7, 5.3);
      amp *= 0.5;
    }
    return v;
  }

  mat3 rotateY(float a) {
    float c = cos(a), s = sin(a);
    return mat3(c, 0.0, s, 0.0, 1.0, 0.0, -s, 0.0, c);
  }

  mat3 rotateX(float a) {
    float c = cos(a), s = sin(a);
    return mat3(1.0, 0.0, 0.0, 0.0, c, -s, 0.0, s, c);
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 p = (vUv * 2.0 - 1.0) * aspect;

    float radius = 0.62;
    float r2 = dot(p, p);
    float R2 = radius * radius;

    vec3 bg = vec3(0.0);
    float distFromCenter = length(p);

    // Soft natural volumetric corona outside & around the sphere
    float coronaDist = max(distFromCenter - radius, 0.0);
    float angle = atan(p.y, p.x);
    float streamerNoise = noise3(vec3(cos(angle) * 3.0, sin(angle) * 3.0, uTime * 0.18));
    float corona = exp(-coronaDist * 6.5) * (0.55 + 0.35 * streamerNoise);
    float halo = exp(-coronaDist * 2.8) * 0.24;
    vec3 coronaCol = uGlowColor * (corona + halo);

    if (r2 <= R2) {
      float z = sqrt(R2 - r2);
      vec3 N = normalize(vec3(p.x, p.y, z));
      float mu = clamp(N.z, 0.0, 1.0);

      // Rotate surface normal smoothly in 3D space
      mat3 rot = rotateY(uTime * 0.14 + uYaw) * rotateX(0.18 + uPitch);
      vec3 sPos = rot * N;

      // Domain-warped 3D convection plasma granulation
      vec3 q = vec3(
        fbm(sPos * 3.2 + vec3(0.0, uTime * 0.03, 0.0)),
        fbm(sPos * 3.2 + vec3(5.2, -uTime * 0.025, 1.3)),
        fbm(sPos * 3.2 + vec3(-2.1, 3.4, uTime * 0.02))
      );
      float cells = fbm(sPos * 5.6 + q * 1.45);
      float fineGranules = fbm(sPos * 16.0 - q * 0.8 + vec3(uTime * 0.04));

      float plasma = clamp(cells * 0.68 + fineGranules * 0.32, 0.0, 1.0);

      // Subtle natural sunspot pores & magnetic active regions
      float spotField = fbm(sPos * 2.7 + vec3(4.1, -1.7, 2.9));
      float sunspot = smoothstep(0.68, 0.78, spotField) * uSpotStrength;

      // Physically inspired solar limb darkening
      float limb = pow(mu, 0.48);
      float rimFlare = pow(1.0 - mu, 3.2) * 0.55;

      vec3 deepSurface = uGlowColor * 0.42;
      vec3 midSurface = mix(uGlowColor, uCoreColor, 0.55);
      vec3 hotSurface = mix(uCoreColor, vec3(1.0, 0.99, 0.96), 0.72);

      vec3 surfaceCol = mix(deepSurface, midSurface, smoothstep(0.25, 0.58, plasma));
      surfaceCol = mix(surfaceCol, hotSurface, smoothstep(0.56, 0.86, plasma));

      // Apply sunspots & limb darkening
      surfaceCol *= (1.0 - sunspot * 0.68);
      surfaceCol *= mix(0.32, 1.08, limb);
      surfaceCol += uGlowColor * rimFlare;

      // Antialiased horizon edge blending into corona
      float edgeAA = smoothstep(radius, radius - 0.012, distFromCenter);
      vec3 col = mix(coronaCol, surfaceCol, edgeAA);
      float alpha = clamp(edgeAA + corona * 0.85 + halo, 0.0, 1.0);
      gl_FragColor = vec4(col, alpha);
    } else {
      float alpha = clamp(corona * 0.85 + halo, 0.0, 1.0);
      gl_FragColor = vec4(coronaCol, alpha);
    }
  }
`;

export function Star3DCanvas({ coreHex, glowHex, spotStrength = 0.65 }: Star3DCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetColorsRef = useRef({
    core: hexToRgb(coreHex),
    glow: hexToRgb(glowHex),
    spot: spotStrength
  });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0, yaw: 0, pitch: 0 });

  useEffect(() => {
    targetColorsRef.current = {
      core: hexToRgb(coreHex),
      glow: hexToRgb(glowHex),
      spot: spotStrength
    };
  }, [coreHex, glowHex, spotStrength]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false });
    if (!gl) return;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, 'uTime');
    const uResolution = gl.getUniformLocation(program, 'uResolution');
    const uCoreColor = gl.getUniformLocation(program, 'uCoreColor');
    const uGlowColor = gl.getUniformLocation(program, 'uGlowColor');
    const uYaw = gl.getUniformLocation(program, 'uYaw');
    const uPitch = gl.getUniformLocation(program, 'uPitch');
    const uSpotStrength = gl.getUniformLocation(program, 'uSpotStrength');

    const currentCore = [...targetColorsRef.current.core];
    const currentGlow = [...targetColorsRef.current.glow];
    let currentSpot = targetColorsRef.current.spot;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };
    resize();
    window.addEventListener('resize', resize);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      resize();
      const elapsed = reducedMotion ? 0 : (now - start) * 0.001;
      const target = targetColorsRef.current;

      for (let i = 0; i < 3; i++) {
        currentCore[i] += (target.core[i] - currentCore[i]) * 0.08;
        currentGlow[i] += (target.glow[i] - currentGlow[i]) * 0.08;
      }
      currentSpot += (target.spot - currentSpot) * 0.08;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform3f(uCoreColor, currentCore[0], currentCore[1], currentCore[2]);
      gl.uniform3f(uGlowColor, currentGlow[0], currentGlow[1], currentGlow[2]);
      gl.uniform1f(uYaw, dragRef.current.yaw);
      gl.uniform1f(uPitch, dragRef.current.pitch);
      gl.uniform1f(uSpotStrength, currentSpot);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive 3D rotating star simulation"
      onPointerDown={(e) => {
        dragRef.current.active = true;
        dragRef.current.lastX = e.clientX;
        dragRef.current.lastY = e.clientY;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!dragRef.current.active) return;
        const dx = e.clientX - dragRef.current.lastX;
        const dy = e.clientY - dragRef.current.lastY;
        dragRef.current.yaw += dx * 0.008;
        dragRef.current.pitch = Math.max(-0.8, Math.min(0.8, dragRef.current.pitch + dy * 0.008));
        dragRef.current.lastX = e.clientX;
        dragRef.current.lastY = e.clientY;
      }}
      onPointerUp={(e) => {
        dragRef.current.active = false;
        e.currentTarget.releasePointerCapture(e.pointerId);
      }}
      className="h-64 w-64 cursor-grab active:cursor-grabbing sm:h-72 sm:w-72"
    />
  );
}
