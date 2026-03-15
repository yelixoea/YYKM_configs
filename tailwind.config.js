module.exports = {
  content: ["./index.html"],
  safelist: [
    {
      pattern: /^alert-(info|error)$/,
    },
  ],
  plugins: [
    require('daisyui'),
  ],
}
