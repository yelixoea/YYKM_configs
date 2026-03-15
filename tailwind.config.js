module.exports = {
  content: ["./index.html", "./js/**/*.js"],
  safelist: [
    {
      pattern: /^alert-(info|error)$/,
    },
  ],
  plugins: [
    require('daisyui'),
  ],
}
