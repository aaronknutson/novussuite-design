// Preview app Tailwind config.
// Consumes THIS repo's design preset via a relative path — nothing is published yet,
// so we never reference a package name. All steel/accent/status/type/radius/motion
// tokens come from the preset; we add nothing here but the content globs.
module.exports = {
  presets: [require('../tailwind-preset.js')],
  content: ['./index.html', './src/**/*.{js,jsx}'],
};
