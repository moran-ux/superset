import { spawn } from 'node:child_process';
const child = spawn(process.execPath, ['--max_old_space_size=4096', './node_modules/webpack-dev-server/bin/webpack-dev-server.js', '--config', '__spring_canvas__/webpack.preview.config.mjs', '--mode=development', '--port', process.env.PORT || '9000', '--host', '127.0.0.1'], { stdio: 'inherit', env: { ...process.env, NODE_ENV: 'development', BABEL_ENV: 'development' } });
const stop = () => { child.kill('SIGTERM'); process.exit(0); };
process.on('SIGTERM', stop);
process.on('SIGINT', stop);
child.on('exit', c => process.exit(c ?? 0));
