process.env.superset = 'http://superset-backend.example.test';
process.env.NODE_ENV = 'development';
process.env.BABEL_ENV = 'development';
const bin = new URL('../node_modules/webpack-dev-server/bin/webpack-dev-server.js', import.meta.url).pathname;
process.argv = [process.argv[0], bin, '--mode=development', '--port', '9000'];
await import(bin);
