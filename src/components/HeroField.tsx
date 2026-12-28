import { useEffect, useRef } from 'react'
import * as THREE from 'three'

type HeroFieldProps = {
  theme: 'light' | 'dark'
}

function readColors(theme: 'light' | 'dark') {
  if (theme === 'dark') {
    return { node: 0xd8d4cc, line: 0x6f6b64, packet: 0xf0ece4 }
  }
  return { node: 0x1c1c1a, line: 0x6f6c66, packet: 0x161614 }
}

export function HeroField({ theme }: HeroFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const themeRef = useRef(theme)
  themeRef.current = theme

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mobile = window.innerWidth < 720
    const count = mobile ? 28 : 56
    const colors = readColors(themeRef.current)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: !mobile,
        alpha: true,
        powerPreference: 'low-power',
      })
    } catch {
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.25 : 1.75))
    renderer.setClearColor(0x000000, 0)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 40)
    camera.position.set(0, 0, 7.2)

    const group = new THREE.Group()
    scene.add(group)

    const positions = new Float32Array(count * 3)
    const nodes: THREE.Vector3[] = []
    for (let i = 0; i < count; i += 1) {
      const v = new THREE.Vector3(
        (Math.random() - 0.5) * 9.4,
        (Math.random() - 0.5) * 3.4,
        (Math.random() - 0.5) * 3.2,
      )
      nodes.push(v)
      positions[i * 3] = v.x
      positions[i * 3 + 1] = v.y
      positions[i * 3 + 2] = v.z
    }

    const nodeGeometry = new THREE.BufferGeometry()
    nodeGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const nodeMaterial = new THREE.PointsMaterial({
      color: colors.node,
      size: mobile ? 0.045 : 0.038,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.85,
    })
    group.add(new THREE.Points(nodeGeometry, nodeMaterial))

    const linePositions: number[] = []
    const maxDist = mobile ? 1.85 : 1.7
    for (let i = 0; i < count; i += 1) {
      for (let j = i + 1; j < count; j += 1) {
        if (nodes[i].distanceTo(nodes[j]) < maxDist) {
          linePositions.push(nodes[i].x, nodes[i].y, nodes[i].z)
          linePositions.push(nodes[j].x, nodes[j].y, nodes[j].z)
        }
      }
    }
    const lineGeometry = new THREE.BufferGeometry()
    lineGeometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(linePositions, 3),
    )
    const lineMaterial = new THREE.LineBasicMaterial({
      color: colors.line,
      transparent: true,
      opacity: 0.48,
    })
    group.add(new THREE.LineSegments(lineGeometry, lineMaterial))

    const packetCount = mobile ? 4 : 7
    const packets: { mesh: THREE.Mesh; a: THREE.Vector3; b: THREE.Vector3; t: number; speed: number }[] =
      []
    const packetGeometry = new THREE.SphereGeometry(0.035, 8, 8)
    const packetMaterial = new THREE.MeshBasicMaterial({ color: colors.packet })
    for (let i = 0; i < packetCount; i += 1) {
      const a = nodes[Math.floor(Math.random() * count)]
      const b = nodes[Math.floor(Math.random() * count)]
      const mesh = new THREE.Mesh(packetGeometry, packetMaterial)
      mesh.position.copy(a)
      group.add(mesh)
      packets.push({ mesh, a, b, t: Math.random(), speed: 0.12 + Math.random() * 0.18 })
    }

    const pointer = { x: 0, y: 0 }
    const target = { x: 0, y: 0 }

    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      target.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      target.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1)
    }

    const resize = () => {
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      renderer.setSize(width, height, false)
      camera.aspect = width / Math.max(height, 1)
      camera.updateProjectionMatrix()
    }

    const applyTheme = () => {
      const next = readColors(themeRef.current)
      nodeMaterial.color.setHex(next.node)
      lineMaterial.color.setHex(next.line)
      packetMaterial.color.setHex(next.packet)
    }

    resize()
    applyTheme()

    let frame = 0
    let running = true
    const timer = new THREE.Timer()
    timer.connect(document)

    const render = () => {
      applyTheme()
      renderer.render(scene, camera)
    }

    const tick = () => {
      if (!running) return
      timer.update()
      const dt = timer.getDelta()
      pointer.x += (target.x - pointer.x) * 0.04
      pointer.y += (target.y - pointer.y) * 0.04
      group.rotation.y = pointer.x * 0.18
      group.rotation.x = pointer.y * 0.1
      for (const packet of packets) {
        packet.t += packet.speed * dt
        if (packet.t > 1) {
          packet.t = 0
          packet.a = packet.b
          packet.b = nodes[Math.floor(Math.random() * count)]
        }
        packet.mesh.position.lerpVectors(packet.a, packet.b, packet.t)
      }
      render()
      frame = window.requestAnimationFrame(tick)
    }

    const onVisibility = () => {
      if (document.hidden) {
        running = false
        window.cancelAnimationFrame(frame)
      } else if (!reduced) {
        running = true
        timer.update()
        frame = window.requestAnimationFrame(tick)
      }
    }

    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)
    if (!reduced) {
      window.addEventListener('pointermove', onPointer, { passive: true })
      frame = window.requestAnimationFrame(tick)
    } else {
      render()
    }

    return () => {
      running = false
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointer)
      document.removeEventListener('visibilitychange', onVisibility)
      nodeGeometry.dispose()
      nodeMaterial.dispose()
      lineGeometry.dispose()
      lineMaterial.dispose()
      packetGeometry.dispose()
      packetMaterial.dispose()
      timer.dispose()
      renderer.dispose()
    }
  }, [theme])

  return <canvas ref={canvasRef} className="hero-field" aria-hidden="true" />
}
