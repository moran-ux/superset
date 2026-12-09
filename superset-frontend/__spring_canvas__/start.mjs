process.env.NODE_ENV = 'development';
process.env.BABEL_ENV = 'development';
const bin = new URL('../node_modules/webpack-dev-server/bin/webpack-dev-server.js', import.meta.url).pathname;
const conf = new URL('./webpack.preview.config.mjs', import.meta.url).pathname;
process.argv = [process.argv[0], bin, '--mode=development', '--port', '9000', '--config', conf];
await import(bin);
