// Build outside the active standalone directory. Keep the previous release for rollback.
import { execFileSync } from 'node:child_process'
import { access, cp, mkdtemp, rename, rm, symlink } from 'node:fs/promises'
import { join, resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const stage = await mkdtemp(join(root, '.clinic-build-'))
const live = join(root, '.next')
const backup = join(stage, 'previous')
let saved = false
try {
  for (const name of ['package.json', 'package-lock.json', 'src', 'public', 'next.config.mjs',
    'tsconfig.json', 'postcss.config.mjs', 'tailwind.config.ts', 'scripts']) {
    await cp(join(root, name), join(stage, name), { recursive: true })
  }
  await symlink(join(root, 'node_modules'), join(stage, 'node_modules'), 'dir')
  const env = { ...process.env, UV_THREADPOOL_SIZE: '2', RAYON_NUM_THREADS: '1', NODE_OPTIONS: [process.env.NODE_OPTIONS,
    '--disable-wasm-trap-handler --max-old-space-size=960'].filter(Boolean).join(' ') }
  const options = { cwd: stage, env, stdio: 'inherit' }
  execFileSync(process.execPath, [
    '--v8-pool-size=1', '--wasm-num-compilation-tasks=1', '--no-wasm-tier-up',
    'node_modules/next/dist/bin/next', 'build', '--webpack',
  ], options)
  execFileSync(process.execPath, ['scripts/prepare-standalone.mjs'], options)
  await access(join(stage, '.next/standalone/server.js'))
  try {
    await rename(live, backup)
    saved = true
  } catch (err) {
    if (err.code !== 'ENOENT') throw err
  }
  try {
    await rename(join(stage, '.next'), live)
  } catch (err) {
    if (saved) await rename(backup, live)
    throw err
  }
  console.log('New build installed.')
} finally {
  if (!saved) await rm(stage, { recursive: true, force: true })
  else console.log('Rollback directory:', backup)
}
