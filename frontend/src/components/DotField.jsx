import { useEffect, useRef } from 'react'
import { useMotion } from '../lib/hooks'

const COLS = 46
const ROWS = 30
const TAU = Math.PI * 2

/* Every shape places the same COLS×ROWS points, so any one can morph into another. */
const shapes = {
  wave: (c, r, t) => {
    const u = c / (COLS - 1) - 0.5
    const v = r / (ROWS - 1) - 0.5
    return [u * 1.5 + Math.sin(v * 9 + t) * 0.012, v * 1.5 + Math.sin(u * 10 + t * 1.2 + v * 4) * 0.035]
  },
  orbit: (c, r, t) => {
    const lat = (r / (ROWS - 1) - 0.5) * Math.PI
    const lon = (c / COLS) * TAU + t * 0.25
    const x = Math.cos(lat) * Math.cos(lon)
    const z = Math.cos(lat) * Math.sin(lon)
    const y = Math.sin(lat)
    return [x * 0.78, (y * 0.93 + z * 0.36) * 0.78]
  },
  ripple: (c, r, t) => {
    const a = (c / COLS) * TAU
    const d = 0.1 + (r / (ROWS - 1)) * 0.76 + Math.sin(r * 0.55 - t * 1.6) * 0.022
    return [Math.cos(a) * d, Math.sin(a) * d]
  },
}

export default function DotField({ shape }) {
  const canvasRef = useRef(null)
  const shapeRef = useRef(shape)
  const redraw = useRef(() => {})
  const { motion } = useMotion()

  useEffect(() => {
    shapeRef.current = shape
    redraw.current()
  }, [shape])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const points = new Float32Array(COLS * ROWS * 2)
    const pointer = { x: -9, y: -9 }
    let raf = 0, t = 0, size = 1, w = 0, h = 0, visible = false, primed = false

    const draw = () => {
      const place = shapes[shapeRef.current]
      const ease = motion && primed ? 0.07 : 1
      primed = true
      ctx.clearRect(0, 0, w, h)
      for (let r = 0, i = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++, i += 2) {
          const [x, y] = place(c, r, t)
          points[i] += (x - points[i]) * ease
          points[i + 1] += (y - points[i + 1]) * ease
          const dx = points[i] - pointer.x
          const dy = points[i + 1] - pointer.y
          const near = Math.max(0, 1 - Math.hypot(dx, dy) / 0.32)
          ctx.fillStyle = near > 0.05 ? `rgba(255,255,255,${0.5 + near * 0.5})` : 'rgba(190,190,190,.5)'
          const s = 1.3 + near * 1.5
          ctx.fillRect(w / 2 + (points[i] + dx * near * 0.18) * size, h / 2 + (points[i + 1] + dy * near * 0.18) * size, s, s)
        }
      }
    }
    const loop = () => { t += 0.016; draw(); raf = requestAnimationFrame(loop) }
    const sync = () => {
      cancelAnimationFrame(raf)
      if (motion && visible) raf = requestAnimationFrame(loop)
    }
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth; h = canvas.clientHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      size = Math.min(w, h) * 0.56
      draw()
    }
    const move = (e) => {
      const b = canvas.getBoundingClientRect()
      pointer.x = (e.clientX - b.left - w / 2) / size
      pointer.y = (e.clientY - b.top - h / 2) / size
    }
    const leave = () => { pointer.x = pointer.y = -9 }

    redraw.current = () => { if (!motion) draw() }
    const ro = new ResizeObserver(resize)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync() })
    ro.observe(canvas); io.observe(canvas)
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect()
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerleave', leave)
    }
  }, [motion])

  return <canvas ref={canvasRef} className="dot-field" aria-hidden="true" />
}
