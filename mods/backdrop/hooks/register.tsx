import type { Register, ThemeSetArgs } from 'claude-code'

// Night-sky backdrop behind the conversation. Desktop and mobile apps only: the terminal draws no backdrop.
const SCENE = 'night-sky'
const LOOK: ThemeSetArgs = {
  backdrop: { scene: SCENE, glass: { blur: 18, tint: '#0a1226', opacity: 0.55 } },
  overrideColorScheme: 'dark',
}

// Deterministic star field, so the sky is the same on every reload.
function buildSky(): string {
  let seed = 20261114
  const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296)
  const stars: string[] = []
  for (let i = 0; i < 220; i++) {
    const x = (rand() * 1600).toFixed(1)
    const y = (rand() * 900).toFixed(1)
    const r = (rand() * 1.3 + 0.3).toFixed(2)
    const cls = 't' + Math.floor(rand() * 4)
    const delay = (rand() * 6).toFixed(2)
    stars.push(`<circle class="${cls}" cx="${x}" cy="${y}" r="${r}" style="animation-delay:-${delay}s"/>`)
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#050a1c"/><stop offset="0.55" stop-color="#0b1838"/><stop offset="1" stop-color="#1a2a55"/>
</linearGradient>
<radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
<stop offset="0" stop-color="#fdf6d8" stop-opacity="0.45"/><stop offset="1" stop-color="#fdf6d8" stop-opacity="0"/>
</radialGradient>
</defs>
<style>
circle{fill:#eef2ff}
.t0{animation:tw 4s ease-in-out infinite}
.t1{animation:tw 6s ease-in-out infinite}
.t2{animation:tw 9s ease-in-out infinite}
.t3{opacity:.55}
@keyframes tw{0%,100%{opacity:.25}50%{opacity:1}}
.moon{animation:drift 120s ease-in-out infinite alternate}
@keyframes drift{from{transform:translate(0,0)}to{transform:translate(-40px,12px)}}
@media (prefers-reduced-motion:reduce){.t0,.t1,.t2,.moon{animation:none}}
</style>
<rect width="1600" height="900" fill="url(#sky)"/>
${stars.join('')}
<svg x="1100" y="40" width="460" height="300" viewBox="0 0 460 300" preserveAspectRatio="xMaxYMin meet">
<g class="moon">
<circle cx="360" cy="90" r="120" fill="url(#glow)" style="fill:url(#glow)"/>
<circle cx="360" cy="90" r="42" style="fill:#f4efd9"/>
<circle cx="378" cy="80" r="40" style="fill:#0a1430;opacity:.9"/>
</g>
</svg>
</svg>`
}
const SKY = buildSky()

export const register: Register = on => {
  // A reload or --resume drops the theme, so set it on every session start
  on('session.start', async ($, e, next) => {
    const set = await $.theme.set(LOOK)
    if (!set.isDrawn) $.ui.status(set.reason)
    await $.command.register({ name: 'plain', description: 'Take the night-sky backdrop off' })
    await $.command.register({ name: 'backdrop', description: 'Put the night-sky backdrop back on' })
    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') return next(e)
    if (e.props.plugin !== $.plugin.name || e.props.scene !== SCENE) return next(e)
    const { Svg } = $.ui.resolve(e)
    return <Svg source={SKY} alt="A starry night sky with a crescent moon" isInteractive />
  })

  on('command.run', { command: 'plain' }, async $ => {
    const cleared = await $.theme.clear()
    $.ui.status(undefined)
    return { text: cleared.isDrawn ? 'still drawn' : cleared.reason }
  })

  on('command.run', { command: 'backdrop' }, async $ => {
    const set = await $.theme.set(LOOK)
    return { text: set.isDrawn ? 'night sky on' : 'not drawn: ' + set.reason }
  })
}
