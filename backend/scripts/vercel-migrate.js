import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';

if (process.env.VERCEL_ENV === 'production') {
  const require = createRequire(import.meta.url);
  const result = spawnSync(process.execPath, [require.resolve('prisma/build/index.js'), 'migrate', 'deploy'], {
    stdio: 'inherit',
    env: process.env
  });
  if (result.error) throw result.error;
  process.exit(result.status ?? 1);
}

console.log('Migrasi dilewati untuk deployment non-production.');
