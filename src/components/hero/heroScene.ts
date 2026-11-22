import * as THREE from 'three'

/**
 * Ambient 3D backdrop for the hero: a wireframe "lens" icosahedron, floating
 * shoji/film panels and drifting dust, with gentle mouse parallax.
 *
 * Written against three r128 originally; the settings below reproduce that
 * look on current three (no colour management, legacy light falloff/intensity).
 */
export function createHeroScene(canvas: HTMLCanvasElement, host: HTMLElement) {
  THREE.ColorManagement.enabled = false
  const LEGACY_INTENSITY = Math.PI

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setClearColor(0x000000, 0)
  renderer.setSize(canvas.offsetWidth, canvas.offsetHeight, false)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(55, canvas.offsetWidth / canvas.offsetHeight, 0.1, 100)
  camera.position.set(0, 0, 7)

  // ── Materials ──
  const amber = new THREE.Color(0xc8923a)
  const washi = new THREE.Color(0xf0ede6)
  const moss = new THREE.Color(0x4a5240)

  const irisWireMat = new THREE.MeshBasicMaterial({ color: amber, wireframe: true, transparent: true, opacity: 0.22 })
  const irisSolidMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x1a1208),
    transparent: true,
    opacity: 0.55,
    roughness: 0.9,
    metalness: 0.1,
  })
  const shojiMat = new THREE.MeshStandardMaterial({
    color: washi,
    transparent: true,
    opacity: 0.04,
    roughness: 1,
    metalness: 0,
    side: THREE.DoubleSide,
  })
  const shojiEdgeMat = new THREE.LineBasicMaterial({
    color: new THREE.Color(0xe8e4dc),
    transparent: true,
    opacity: 0.12,
  })
  const dustMat = new THREE.PointsMaterial({
    color: amber,
    size: 0.018,
    transparent: true,
    opacity: 0.45,
    sizeAttenuation: true,
  })

  // ── Lights ──
  scene.add(new THREE.AmbientLight(0x1a1208, 0.6 * LEGACY_INTENSITY))
  const keyLight = new THREE.PointLight(0xc8923a, 2.2 * LEGACY_INTENSITY, 18, 1)
  keyLight.position.set(4, 2, 4)
  scene.add(keyLight)
  const fillLight = new THREE.PointLight(0x4a5240, 0.8 * LEGACY_INTENSITY, 14, 1)
  fillLight.position.set(-5, -1, 2)
  scene.add(fillLight)
  const rimLight = new THREE.DirectionalLight(0xf0ede6, 0.25 * LEGACY_INTENSITY)
  rimLight.position.set(-2, 3, -2)
  scene.add(rimLight)

  // ── Iris (camera lens) ──
  const irisGeo = new THREE.IcosahedronGeometry(1.8, 1)
  const irisGroup = new THREE.Group()
  irisGroup.add(new THREE.Mesh(irisGeo, irisSolidMat), new THREE.Mesh(irisGeo, irisWireMat))
  irisGroup.position.set(2.2, 0.3, -1.5)
  irisGroup.rotation.set(0.4, 0.3, 0.1)
  scene.add(irisGroup)

  const irisSmallGeo = new THREE.IcosahedronGeometry(1.1, 1)
  const irisSmallMat = new THREE.MeshBasicMaterial({ color: moss, wireframe: true, transparent: true, opacity: 0.14 })
  const irisSmall = new THREE.Mesh(irisSmallGeo, irisSmallMat)
  irisSmall.position.set(-1.8, 1.2, -2.8)
  irisSmall.rotation.set(0.8, 0.5, 0.2)
  scene.add(irisSmall)

  // ── Shoji panels (suspended film frames) ──
  const disposables: { dispose(): void }[] = [
    irisGeo,
    irisSmallGeo,
    irisWireMat,
    irisSolidMat,
    irisSmallMat,
    shojiMat,
    shojiEdgeMat,
    dustMat,
  ]
  const makePanel = (w: number, h: number, x: number, y: number, z: number, ry: number) => {
    const geo = new THREE.PlaneGeometry(w, h)
    const edges = new THREE.EdgesGeometry(geo)
    const panelMat = shojiMat.clone()
    const edgeMat = shojiEdgeMat.clone()
    disposables.push(geo, edges, panelMat, edgeMat)
    const group = new THREE.Group()
    group.add(new THREE.Mesh(geo, panelMat), new THREE.LineSegments(edges, edgeMat))
    group.position.set(x, y, z)
    group.rotation.y = ry
    return { group, edgeMat }
  }
  const panels = [
    makePanel(1.4, 2.2, -3.2, 0.4, -1, 0.18),
    makePanel(1.0, 1.6, 3.5, -0.8, -2, -0.22),
    makePanel(1.8, 1.1, 0.6, -2.2, -2.5, 0.08),
  ]
  panels.forEach((p) => scene.add(p.group))

  // ── Dust ──
  const dustCount = 280
  const dustPos = new Float32Array(dustCount * 3)
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 14
    dustPos[i * 3 + 1] = (Math.random() - 0.5) * 9
    dustPos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1
  }
  const dustGeo = new THREE.BufferGeometry()
  const dustAttr = new THREE.BufferAttribute(dustPos, 3)
  dustGeo.setAttribute('position', dustAttr)
  scene.add(new THREE.Points(dustGeo, dustMat))

  // ── Horizon line ──
  const lineGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(-8, -0.05, -1),
    new THREE.Vector3(8, -0.05, -1),
  ])
  const lineMat = new THREE.LineBasicMaterial({ color: amber, transparent: true, opacity: 0.08 })
  scene.add(new THREE.Line(lineGeo, lineMat))
  disposables.push(dustGeo, lineGeo, lineMat)

  // ── Mouse parallax ──
  let mx = 0
  let my = 0
  let tmx = 0
  let tmy = 0
  const onMove = (e: MouseEvent) => {
    const r = host.getBoundingClientRect()
    mx = ((e.clientX - r.left) / r.width) * 2 - 1
    my = -(((e.clientY - r.top) / r.height) * 2 - 1)
  }
  const onLeave = () => {
    mx = 0
    my = 0
  }
  host.addEventListener('mousemove', onMove)
  host.addEventListener('mouseleave', onLeave)

  const onResize = () => {
    const w = canvas.offsetWidth
    const h = canvas.offsetHeight
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    renderer.setSize(w, h, false)
  }
  window.addEventListener('resize', onResize)

  // ── Animate ──
  let t = 0
  let frame = 0
  const [p1, p2, p3] = panels.map((p) => p.group)
  const animate = () => {
    frame = requestAnimationFrame(animate)
    t += 0.0045

    tmx += (mx - tmx) * 0.028
    tmy += (my - tmy) * 0.028
    camera.position.x = tmx * 0.35
    camera.position.y = tmy * 0.22
    camera.lookAt(0, 0, 0)

    irisGroup.rotation.x += 0.0018
    irisGroup.rotation.y += 0.0026
    irisSmall.rotation.x -= 0.0012
    irisSmall.rotation.y += 0.002

    p1.rotation.y = 0.18 + Math.sin(t * 0.4) * 0.04
    p1.position.y = 0.4 + Math.sin(t * 0.3) * 0.08
    p2.rotation.y = -0.22 + Math.cos(t * 0.35) * 0.035
    p2.position.y = -0.8 + Math.cos(t * 0.28) * 0.1
    p3.rotation.y = 0.08 + Math.sin(t * 0.32) * 0.03
    p3.position.y = -2.2 + Math.sin(t * 0.25) * 0.06

    panels.forEach((p, i) => {
      p.edgeMat.opacity = 0.08 + Math.sin(t * 0.5 + i) * 0.04
    })

    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3 + 1] += 0.0018
      if (dustPos[i * 3 + 1] > 4.5) dustPos[i * 3 + 1] = -4.5
    }
    dustAttr.needsUpdate = true

    keyLight.position.x = 4 + Math.sin(t * 0.2) * 1.5
    keyLight.position.y = 2 + Math.cos(t * 0.15) * 0.8

    renderer.render(scene, camera)
  }
  animate()

  return () => {
    cancelAnimationFrame(frame)
    host.removeEventListener('mousemove', onMove)
    host.removeEventListener('mouseleave', onLeave)
    window.removeEventListener('resize', onResize)
    disposables.forEach((d) => d.dispose())
    renderer.dispose()
  }
}
