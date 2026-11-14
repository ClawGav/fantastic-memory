// Backdrop mod. Needs Claude Code v2.1.323+ and the Desktop or mobile app (the terminal draws no backdrop).
const SCENE = 'night-sky'

export function register(on) {
  // A reload or --resume drops the backdrop, so set it on every session start
  on('session.start', async ($, e, next) => {
    await $.theme.set({ backdrop: { scene: SCENE }, overrideColorScheme: 'dark' })
    await $.command.register({ name: 'plain', description: 'Take the backdrop off' })
    await $.command.register({ name: 'backdrop', description: 'Put the backdrop back on' })
    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, async ($, e, next) => {
    // Runs for every mod's backdrop; only draw our own scene
    if (e.props.plugin !== $.plugin.name || e.props.scene !== SCENE) return next(e)
    const { Box, Text } = $.ui.resolve(e)
    return Box({ backgroundColor: '#0b1530', children: [Text({ children: ['✦'] })] })
  })

  on('command.run', { command: 'plain' }, async ($) => {
    const cleared = await $.theme.clear()
    return { text: cleared.reason }
  })

  on('command.run', { command: 'backdrop' }, async ($) => {
    const r = await $.theme.set({ backdrop: { scene: SCENE }, overrideColorScheme: 'dark' })
    return { text: r.isDrawn ? 'backdrop on' : 'not drawn: ' + r.reason }
  })
}
