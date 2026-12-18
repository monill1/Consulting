'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const RADIUS = 6.5
const INDIGO = new THREE.Color(0x7c83ff)
const EMERALD = new THREE.Color(0x34d399)
const TEAL = new THREE.Color(0x5eead4)

// Shared GLSL: how much a point on the sphere faces the camera (1 = front, -1 = back).
const FACING_VERT = /* glsl */ `
  float facingOf(vec3 pos) {
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vec3 n = normalize(normalMatrix * normalize(pos));
    return dot(n, normalize(-mv.xyz));
  }
`

export function ThreeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const isMobile = () => window.innerWidth < 768
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 150)
    camera.position.z = 28

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
    } catch {
      return
    }
    renderer.setClearColor(0x000000, 0)
    const pixelRatio = () => Math.min(window.devicePixelRatio, 1.7)
    renderer.setPixelRatio(pixelRatio())
    renderer.setSize(window.innerWidth, window.innerHeight, false)

    const disposables: { dispose: () => void }[] = []
    const track = <T extends { dispose: () => void }>(item: T) => { disposables.push(item); return item }
    const glowTexture = track(makeGlowTexture())
    const time = { value: 0 }
    const pr = { value: pixelRatio() }

    // Everything that makes up the globe moves together.
    const globe = new THREE.Group()
    const spinner = new THREE.Group() // rotates the sphere itself
    globe.add(spinner)
    scene.add(globe)

    // ── 1. Depth-shaded wireframe shell ────────────────────────────────
    const shellSource = track(new THREE.IcosahedronGeometry(RADIUS, 3))
    const shellGeometry = track(new THREE.WireframeGeometry(shellSource))
    const shellMaterial = track(new THREE.ShaderMaterial({
      uniforms: { uTime: time, uA: { value: INDIGO }, uB: { value: EMERALD } },
      vertexShader: /* glsl */ `
        ${FACING_VERT}
        varying float vFacing;
        varying float vY;
        void main() {
          vFacing = facingOf(position);
          vY = normalize(position).y;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        uniform float uTime; uniform vec3 uA; uniform vec3 uB;
        varying float vFacing; varying float vY;
        void main() {
          float front = smoothstep(-0.35, 0.9, vFacing);
          float alpha = mix(0.035, 0.42, front);
          // A slow scanning band of light travelling over the sphere.
          float scan = smoothstep(0.09, 0.0, abs(vY - sin(uTime * 0.32) * 0.92));
          vec3 col = mix(uA, uB, smoothstep(-0.9, 0.9, vY));
          col = mix(col, vec3(0.75, 1.0, 0.92), scan * 0.7);
          alpha += scan * 0.45 * front;
          gl_FragColor = vec4(col, alpha);
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }))
    spinner.add(new THREE.LineSegments(shellGeometry, shellMaterial))

    // ── 2. Glowing nodes on every vertex ───────────────────────────────
    const unique = new Map<string, THREE.Vector3>()
    const src = shellSource.getAttribute('position')
    for (let i = 0; i < src.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(src, i)
      unique.set(`${v.x.toFixed(2)},${v.y.toFixed(2)},${v.z.toFixed(2)}`, v)
    }
    const nodes = [...unique.values()]
    const nodePositions = new Float32Array(nodes.length * 3)
    const nodeRand = new Float32Array(nodes.length)
    nodes.forEach((v, i) => { v.toArray(nodePositions, i * 3); nodeRand[i] = Math.random() })
    const nodeGeometry = track(new THREE.BufferGeometry())
    nodeGeometry.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3))
    nodeGeometry.setAttribute('aRand', new THREE.BufferAttribute(nodeRand, 1))
    const nodeMaterial = track(new THREE.ShaderMaterial({
      uniforms: { uTime: time, uPR: pr, uA: { value: TEAL }, uB: { value: INDIGO } },
      vertexShader: /* glsl */ `
        ${FACING_VERT}
        attribute float aRand;
        uniform float uTime; uniform float uPR;
        varying float vAlpha; varying float vRand;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          float front = smoothstep(-0.25, 0.9, facingOf(position));
          float twinkle = 0.45 + 0.55 * sin(uTime * (0.8 + aRand * 2.2) + aRand * 6.283);
          vAlpha = mix(0.03, 1.0, front) * twinkle;
          vRand = aRand;
          float size = aRand > 0.93 ? 9.0 : 3.6;
          gl_PointSize = size * uPR * (22.0 / -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uA; uniform vec3 uB;
        varying float vAlpha; varying float vRand;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float core = smoothstep(0.5, 0.0, d);
          gl_FragColor = vec4(mix(uA, uB, step(0.6, vRand)), core * core * vAlpha);
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }))
    spinner.add(new THREE.Points(nodeGeometry, nodeMaterial))

    // ── 3. Data arcs with travelling pulses ────────────────────────────
    const arcCount = 9
    const segments = 64
    const arcPos: number[] = []
    const arcT: number[] = []
    const arcOffset: number[] = []
    const arcSpeed: number[] = []
    const randomOnSphere = () => new THREE.Vector3().randomDirection()
    for (let a = 0; a < arcCount; a++) {
      const start = randomOnSphere()
      let end = randomOnSphere()
      while (start.angleTo(end) < 0.7 || start.angleTo(end) > 2.0) end = randomOnSphere()
      const offset = Math.random()
      const speed = 0.18 + Math.random() * 0.22
      const lift = 0.18 + start.angleTo(end) * 0.12
      const point = (t: number) => {
        const p = start.clone().lerp(end, t).normalize()
        return p.multiplyScalar(RADIUS * (1.005 + lift * Math.sin(Math.PI * t)))
      }
      for (let s = 0; s < segments; s++) {
        const t0 = s / segments
        const t1 = (s + 1) / segments
        arcPos.push(...point(t0).toArray(), ...point(t1).toArray())
        arcT.push(t0, t1)
        arcOffset.push(offset, offset)
        arcSpeed.push(speed, speed)
      }
    }
    const arcGeometry = track(new THREE.BufferGeometry())
    arcGeometry.setAttribute('position', new THREE.Float32BufferAttribute(arcPos, 3))
    arcGeometry.setAttribute('aT', new THREE.Float32BufferAttribute(arcT, 1))
    arcGeometry.setAttribute('aOffset', new THREE.Float32BufferAttribute(arcOffset, 1))
    arcGeometry.setAttribute('aSpeed', new THREE.Float32BufferAttribute(arcSpeed, 1))
    const arcMaterial = track(new THREE.ShaderMaterial({
      uniforms: { uTime: time, uColor: { value: TEAL } },
      vertexShader: /* glsl */ `
        ${FACING_VERT}
        attribute float aT; attribute float aOffset; attribute float aSpeed;
        varying float vT; varying float vOffset; varying float vSpeed; varying float vFront;
        void main() {
          vT = aT; vOffset = aOffset; vSpeed = aSpeed;
          vFront = smoothstep(-0.4, 0.6, facingOf(position));
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        uniform float uTime; uniform vec3 uColor;
        varying float vT; varying float vOffset; varying float vSpeed; varying float vFront;
        void main() {
          float head = fract(uTime * vSpeed + vOffset) * 1.4 - 0.2;
          float d = head - vT;
          float trail = d >= 0.0 ? exp(-d * 9.0) : smoothstep(-0.015, 0.0, d);
          float alpha = (0.05 + trail * 0.95) * mix(0.12, 1.0, vFront);
          gl_FragColor = vec4(mix(uColor, vec3(1.0), trail * 0.5), alpha);
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }))
    spinner.add(new THREE.LineSegments(arcGeometry, arcMaterial))

    // ── 4. Atmosphere rim ──────────────────────────────────────────────
    const atmosphereGeometry = track(new THREE.SphereGeometry(RADIUS * 1.07, 64, 64))
    const atmosphereMaterial = track(new THREE.ShaderMaterial({
      uniforms: { uA: { value: EMERALD }, uB: { value: INDIGO } },
      vertexShader: /* glsl */ `
        varying float vRim; varying float vY;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vec3 n = normalize(normalMatrix * normal);
          vRim = 1.0 - max(dot(n, normalize(-mv.xyz)), 0.0);
          vY = normal.y;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uA; uniform vec3 uB;
        varying float vRim; varying float vY;
        void main() {
          float glow = pow(vRim, 3.2);
          gl_FragColor = vec4(mix(uB, uA, vY * 0.5 + 0.5), glow * 0.55);
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }))
    globe.add(new THREE.Mesh(atmosphereGeometry, atmosphereMaterial))

    // ── 5. Pulsing inner core ──────────────────────────────────────────
    const coreGeometry = track(new THREE.IcosahedronGeometry(2.4, 1))
    const coreMaterial = track(new THREE.MeshBasicMaterial({ color: EMERALD, wireframe: true, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false }))
    const core = new THREE.Mesh(coreGeometry, coreMaterial)
    globe.add(core)
    const coreGlowGeometry = track(new THREE.SphereGeometry(3.2, 32, 32))
    const coreGlowMaterial = track(new THREE.ShaderMaterial({
      uniforms: { uTime: time, uColor: { value: EMERALD } },
      vertexShader: /* glsl */ `
        varying float vFacing;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vFacing = max(dot(normalize(normalMatrix * normal), normalize(-mv.xyz)), 0.0);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        uniform float uTime; uniform vec3 uColor;
        varying float vFacing;
        void main() {
          float pulse = 0.75 + 0.25 * sin(uTime * 1.6);
          gl_FragColor = vec4(uColor, pow(vFacing, 4.0) * 0.32 * pulse);
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }))
    globe.add(new THREE.Mesh(coreGlowGeometry, coreGlowMaterial))

    // ── 6. Tilted orbit rings with satellites ──────────────────────────
    const orbits = [
      { radius: RADIUS * 1.42, tilt: new THREE.Euler(1.15, 0.3, 0.25), speed: 0.32, color: EMERALD },
      { radius: RADIUS * 1.68, tilt: new THREE.Euler(1.75, -0.55, -0.35), speed: -0.2, color: INDIGO },
    ].map(({ radius, tilt, speed, color }) => {
      const points = Array.from({ length: 160 }, (_, i) => {
        const a = (i / 160) * Math.PI * 2
        return new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, 0)
      })
      const geometry = track(new THREE.BufferGeometry().setFromPoints(points))
      const material = track(new THREE.LineDashedMaterial({ color, transparent: true, opacity: 0.22, dashSize: 0.6, gapSize: 0.45, blending: THREE.AdditiveBlending, depthWrite: false }))
      const line = new THREE.LineLoop(geometry, material)
      line.computeLineDistances()
      const group = new THREE.Group()
      group.rotation.copy(tilt)
      group.add(line)

      const satGeometry = track(new THREE.BufferGeometry())
      satGeometry.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0], 3))
      const satMaterial = track(new THREE.PointsMaterial({ color: color.clone().lerp(new THREE.Color(0xffffff), 0.4), size: 0.55, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, map: glowTexture }))
      const satellite = new THREE.Points(satGeometry, satMaterial)
      group.add(satellite)
      globe.add(group)
      return { satellite, radius, speed }
    })

    // ── 7. Background star dust (parallax depth) ───────────────────────
    const particleCount = isMobile() ? 280 : 760
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      const offset = i * 3
      positions[offset] = (Math.random() - 0.5) * 78
      positions[offset + 1] = (Math.random() - 0.5) * 48
      positions[offset + 2] = (Math.random() - 0.5) * 48
      const color = INDIGO.clone().lerp(EMERALD, Math.random() * 0.65)
      colors[offset] = color.r; colors[offset + 1] = color.g; colors[offset + 2] = color.b
    }
    const particleGeometry = track(new THREE.BufferGeometry())
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    const particleMaterial = track(new THREE.PointsMaterial({ size: 0.09, vertexColors: true, transparent: true, opacity: 0.68, sizeAttenuation: true }))
    const particles = new THREE.Points(particleGeometry, particleMaterial)
    scene.add(particles)

    // ── Layout, pointer and scroll ─────────────────────────────────────
    const basePosition = () => new THREE.Vector3(isMobile() ? 3.2 : 8.2, -0.5, -1)
    let base = basePosition()
    globe.position.copy(base)

    const pointer = { x: 0, y: 0 }
    const target = { x: 0, y: 0 }
    const onPointerMove = (event: PointerEvent) => {
      target.x = (event.clientX / window.innerWidth) * 2 - 1
      target.y = (event.clientY / window.innerHeight) * 2 - 1
    }
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      pr.value = pixelRatio()
      renderer.setPixelRatio(pr.value)
      renderer.setSize(window.innerWidth, window.innerHeight, false)
      base = basePosition()
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('resize', onResize)

    // Size follows the exact scroll position: the same spot on the page always gives the same size.
    const scrollProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      return max > 0 ? THREE.MathUtils.clamp(window.scrollY / max, 0, 1) : 0
    }
    let smoothProgress = scrollProgress()
    const easeInOut = (t: number) => 0.5 - Math.cos(Math.PI * t) / 2

    const timer = new THREE.Timer()
    let frame = 0
    const render = () => {
      frame = requestAnimationFrame(render)
      if (document.hidden) return
      const still = reducedMotion.matches
      timer.update()
      const elapsed = timer.getElapsed()
      time.value = still ? 0 : elapsed

      pointer.x += (target.x - pointer.x) * 0.03
      pointer.y += (target.y - pointer.y) * 0.03
      smoothProgress += (scrollProgress() - smoothProgress) * 0.08
      const p = easeInOut(smoothProgress)

      // Scroll: grow and come closer going down, shrink and recede going up.
      const [minScale, maxScale] = isMobile() ? [0.82, 1.4] : [0.88, 1.9]
      globe.scale.setScalar(THREE.MathUtils.lerp(minScale, maxScale, p))
      globe.position.set(base.x - p * (isMobile() ? 0.5 : 1.6), base.y + Math.sin(p * Math.PI) * 1.2, base.z + p * 4)

      // Tilt toward the pointer, and turn with scroll so the globe feels tied to the page.
      globe.rotation.x = 0.18 + pointer.y * 0.16
      globe.rotation.y = -0.3 + pointer.x * 0.22 + p * Math.PI * 0.9
      if (!still) {
        spinner.rotation.y = elapsed * 0.06
        spinner.rotation.x = Math.sin(elapsed * 0.08) * 0.12
        core.rotation.x = -elapsed * 0.3
        core.rotation.y = elapsed * 0.22
        core.scale.setScalar(1 + Math.sin(elapsed * 1.6) * 0.06)
        orbits.forEach(({ satellite, radius, speed }) => {
          const a = elapsed * speed
          satellite.position.set(Math.cos(a) * radius, Math.sin(a) * radius, 0)
        })
        particles.rotation.y = elapsed * 0.004 + pointer.x * 0.012
      }
      particles.rotation.x = pointer.y * 0.008
      particles.position.y = smoothProgress * 6

      // Gentle camera parallax for depth.
      camera.position.x = pointer.x * 0.9
      camera.position.y = -pointer.y * 0.6
      camera.lookAt(0, 0, 0)

      renderer.render(scene, camera)
    }
    render()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', onResize)
      disposables.forEach((d) => d.dispose())
      timer.dispose()
      renderer.dispose()
    }
  }, [])

  return <canvas ref={canvasRef} className="three-background-canvas" />
}

// Soft round sprite used for satellites.
function makeGlowTexture() {
  const size = 64
  const c = document.createElement('canvas')
  c.width = c.height = size
  const ctx = c.getContext('2d')
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
    g.addColorStop(0, 'rgba(255,255,255,1)')
    g.addColorStop(0.25, 'rgba(255,255,255,0.7)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, size, size)
  }
  return new THREE.CanvasTexture(c)
}
