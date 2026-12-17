const { spawnSync } = require('node:child_process');

const result = spawnSync(process.execPath, [
  require.resolve('typescript/bin/tsc'), '-p', 'tsconfig.build.json',
  '--outDir', '.local-build', '--incremental', 'false',
  '--declaration', 'false', '--sourceMap', 'false',
], { stdio: 'inherit' });
if (result.status !== 0) process.exit(result.status || 1);

// The Nest config module loads backend/.env for every start command.
require('../.local-build/main');
