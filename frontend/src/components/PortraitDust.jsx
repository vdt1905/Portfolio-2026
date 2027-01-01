import { useEffect, useRef } from 'react'
import { useMotion } from '../lib/hooks'

/* As the hero scrolls away, bubbles lift off the portrait, float apart and settle into a wave. */
const VERTEX = `
attribute vec2 a_uv;
attribute vec3 a_spot; // random delay, then row and column in the wave
attribute float a_light;
uniform vec2 u_size;
uniform vec4 u_face;
uniform float u_scroll, u_shift, u_time, u_dpr;
varying float v_alpha, v_big;
void main() {
  float p = smoothstep(a_spot.x * .24, a_spot.x * .24 + .46, u_scroll);
  vec2 face = u_face.xy + a_uv * u_face.zw + vec2(0., u_shift);

  // a sheet of dots seen at a low angle, wider and looser towards the viewer
  float depth = a_spot.y;
  float x = (a_spot.z - .5) * (1.1 + depth * .7);
  float swell = sin(x * 9. + u_time * .8 + depth * 5.) * .5 + sin(x * 4. - u_time * .5 + depth * 9.) * .5;
  vec2 sheet = vec2(.5 + x, .56 + depth * depth * .4 + swell * (.02 + depth * .035)) * u_size;

  vec2 away = (a_uv - vec2(.5, .42)) * u_face.zw;
  float mid = p * (1. - p) * 4.;
  vec2 drift = away * .4 + vec2(sin(a_uv.y * 14. + u_time), cos(a_uv.x * 12. + u_time)) * 16.;
  v_big = step(.94, fract(a_spot.x * 37.)); // a few large, hollow bubbles among the small ones
  drift.y -= (30. + 70. * fract(a_spot.x * 91.)) * (1. + v_big);
  vec2 pos = mix(face, sheet, p) + drift * mid;

  gl_Position = vec4(pos.x / u_size.x * 2. - 1., 1. - pos.y / u_size.y * 2., 0., 1.);
  gl_PointSize = (1.8 + a_light * 1.2 + depth * p * 1.2 + v_big * p * (5. + 8. * fract(a_spot.x * 53.))) * u_dpr;
  float seen = smoothstep(0., .08, u_scroll) * (1. - smoothstep(.75, 1., u_scroll));
  v_alpha = seen * mix(.3 + a_light * .7, .14 + depth * .4, p);
}`
const FRAGMENT = `
precision mediump float;
varying float v_alpha, v_big;
void main() {
  float d = length(gl_PointCoord - .5);
  float shape = mix(1., .18 + smoothstep(.26, .44, d), v_big) * (1. - smoothstep(.38, .5, d));
  gl_FragColor = vec4(vec3(.93), 1.) * v_alpha * shape;
}`

/* One dot per bright spot of the picture: x, y, delay, wave row, wave column, brightness.
   Each band of the face unrolls into one row of the wave, so the dots travel in order. */
function sample(img, cols) {
  const rows = Math.round(cols * img.naturalHeight / img.naturalWidth)
  const canvas = document.createElement('canvas')
  canvas.width = cols
  canvas.height = rows
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.drawImage(img, 0, 0, cols, rows)
  const { data } = ctx.getImageData(0, 0, cols, rows)
  const dots = []
  for (let y = 0; y < rows; y++) {
    const fade = Math.min(1, Math.max(0, (0.94 - y / rows) / 0.42)) // matches the portrait's CSS mask
    for (let x = 0; x < cols; x++) {
      const light = data[(y * cols + x) * 4] / 255 * fade
      if (light < 0.07) continue
      dots.push([(x + 0.5) / cols, (y + 0.5) / rows, Math.random(), 0, 0, Math.min(1, light * 1.7)])
    }
  }
  const lanes = Math.round(Math.sqrt(dots.length / 4))
  const perLane = Math.ceil(dots.length / lanes)
  for (let i = 0; i < lanes; i++) {
    const lane = dots.slice(i * perLane, (i + 1) * perLane).sort((a, b) => a[0] - b[0])
    lane.forEach((dot, n) => { dot[3] = i / lanes; dot[4] = n / lane.length })
  }
  return new Float32Array(dots.flat())
}

function createProgram(gl) {
  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null
}

export default function PortraitDust({ portrait }) {
  const ref = useRef(null)
  const { motion } = useMotion()

  useEffect(() => {
    if (!motion) return
    const canvas = ref.current
    const box = portrait.current
    const img = box.querySelector('img')
    const gl = canvas.getContext('webgl', { antialias: false })
    const program = gl && createProgram(gl)
    if (!program) return // the portrait still fades without the dots

    const at = (name) => gl.getUniformLocation(program, name)
    const u = { size: at('u_size'), face: at('u_face'), scroll: at('u_scroll'), shift: at('u_shift'), time: at('u_time'), dpr: at('u_dpr') }
    const buffer = gl.createBuffer()
    let count = 0, raf = 0, gone = false

    const draw = (now) => {
      raf = 0
      const scroll = window.scrollY / window.innerHeight
      gl.clear(gl.COLOR_BUFFER_BIT)
      if (!count || scroll <= 0 || scroll >= 1) return // nothing to show: rest until the next scroll
      gl.uniform1f(u.scroll, scroll)
      gl.uniform1f(u.shift, scroll * window.innerHeight * 0.55) // same drift as .hero-portrait
      gl.uniform1f(u.time, now / 1000)
      gl.drawArrays(gl.POINTS, 0, count)
      raf = requestAnimationFrame(draw)
    }
    const wake = () => { if (!raf) raf = requestAnimationFrame(draw) }
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = canvas.clientWidth, h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(u.size, w, h)
      gl.uniform1f(u.dpr, dpr)
      gl.uniform4f(u.face, box.offsetLeft - box.offsetWidth / 2, box.offsetTop, box.offsetWidth, box.offsetHeight)
      wake()
    }
    const load = () => {
      if (gone) return
      const dots = sample(img, window.innerWidth < 700 ? 120 : 190)
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
      gl.bufferData(gl.ARRAY_BUFFER, dots, gl.STATIC_DRAW)
      for (const [name, size, offset] of [['a_uv', 2, 0], ['a_spot', 3, 8], ['a_light', 1, 20]]) {
        const spot = gl.getAttribLocation(program, name)
        gl.enableVertexAttribArray(spot)
        gl.vertexAttribPointer(spot, size, gl.FLOAT, false, 24, offset)
      }
      count = dots.length / 6
      wake()
    }

    gl.useProgram(program)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    window.addEventListener('scroll', wake, { passive: true })
    img.decode().then(load, () => {})
    return () => {
      gone = true
      cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener('scroll', wake)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    }
  }, [motion, portrait])

  return <canvas ref={ref} className="hero-dust" aria-hidden="true" />
}
