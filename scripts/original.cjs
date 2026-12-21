const { execFileSync } = require('node:child_process');
const { mkdtempSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { sources } = require('./monitor.cjs');

function preparar(entrada) {
  const enlace = /^https:\/\/github\.com\/([^/]+\/[^/]+)\/compare\/([a-f0-9]{40})\.\.\.([a-f0-9]{40})$/i.exec(entrada);
  const repo = sources.find(nombre => nombre.toLowerCase() === (enlace ? enlace[1] : entrada).toLowerCase());
  if (!repo) throw Error('Indica un enlace de comparación del monitor o uno de estos proyectos\n' + sources.join('\n'));

  const ruta = mkdtempSync(join(tmpdir(), 'nuvio-original-'));
  const git = (...args) => execFileSync('git', args, {
    cwd: ruta, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'],
    env: { ...process.env, GIT_TERMINAL_PROMPT: '0' },
  }).trim();
  try {
    git('init', '-q');
    git('remote', 'add', 'origin', 'https://github.com/' + repo + '.git');
    function obtener(ref) {
      git('fetch', '-q', '--depth=1', '--no-tags', 'origin', ref);
      return git('rev-parse', 'FETCH_HEAD');
    }
    const nueva = obtener(enlace ? enlace[3] : 'HEAD');
    git('checkout', '-q', '--detach', nueva);
    if (enlace) {
      const anterior = obtener(enlace[2]);
      git('branch', 'anterior', anterior);
      console.log('Anterior', anterior);
      console.log(git('diff', '--name-status', 'anterior', 'HEAD'));
    }
    console.log(repo, nueva);
    console.log('Carpeta temporal', ruta);
  } catch (error) {
    rmSync(ruta, { recursive: true, force: true });
    throw error;
  }
}

try {
  preparar(process.argv[2] || '');
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
