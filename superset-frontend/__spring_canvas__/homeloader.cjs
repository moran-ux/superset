// Preview-only: the stand-in shell serves the SPA at "/", so mount Home there.
module.exports = function (src) {
  return src.replace("HOME: '/welcome/'", "HOME: '/'");
};
