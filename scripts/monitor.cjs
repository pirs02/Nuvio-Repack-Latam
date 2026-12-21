// Solo se descargan metadatos de Git y los manifiestos de los originales.
const { createHash } = require('node:crypto');
const sources = [
  'ticolibre/NuvioLatam',
  'Droydr13/pluggin-latino',
  'Digitalito/Nuvio-lat-plugin',
  'latinokodi/latinuvio-V2',
  'rualesjer-netizen/Nuvio-plugin-es',
  'Nahiro18/Nuvio',
];
const branch = 'repack-monitor';
const marker = '<!-- nuvio-repack:upstream:v1 -->';
const title = 'Actualizaciones pendientes de los repositorios originales';
const hash = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const decode = blob => JSON.parse(Buffer.from(blob.content, 'base64').toString().replace(/^\uFEFF/, ''));

function snapshot(sha, manifest, tree) {
  if (!Array.isArray(manifest.scrapers) || !manifest.scrapers.length) {
    throw Error('Manifiesto sin proveedores. Revisar antes de registrar una retirada masiva.');
  }
  const files = new Map(tree.filter(x => x.type === 'blob').map(x => [x.path, x.sha]));
  const providers = new Map();
  for (const item of manifest.scrapers) {
    if (!item.id || typeof item.id !== 'string' || typeof item.filename !== 'string' ||
        !item.filename || providers.has(item.id)) throw Error('Entrada inválida o ID duplicado');
    const path = item.filename.replace(/^\.\//, '');
    const { logo, description, ...metadata } = item;
    const sorted = Object.keys(metadata).sort().map(key => [key, metadata[key]]);
    providers.set(item.id, hash([sorted, files.get(path) || null]));
  }
  for (const item of manifest.scrapers) files.delete(item.filename.replace(/^\.\//, ''));
  const extras = [...files].filter(([path]) =>
    /^(providers|src|lib|scripts|shared|utils)\/.*\.(?:[cm]?[jt]s|json)$/i.test(path) ||
    /^(?:package(?:-lock)?\.json|yarn\.lock|pnpm-lock\.yaml|[\w.-]+\.[cm]?[jt]s)$/i.test(path)
  );
  return { sha, providers: Object.fromEntries([...providers].sort()), extras: Object.fromEntries(extras.sort()) };
}

function diff(before, after) {
  return [...new Set([...Object.keys(before), ...Object.keys(after)])].sort()
    .filter(key => before[key] !== after[key])
    .map(key => [key, !Object.hasOwn(before, key) ? '+' : !Object.hasOwn(after, key) ? '-' : '~']);
}

function changes(base, latest) {
  return Object.keys(latest).flatMap(repo => {
    if (!base[repo]) return [];
    const from = base[repo], to = latest[repo];
    const providers = diff(from.providers, to.providers);
    const extras = diff(from.extras, to.extras);
    return providers.length || extras.length ? [{ repo, from: from.sha, to: to.sha, providers, extras }] : [];
  });
}

// Evitar menciones y Markdown suministrados por archivos externos.
const label = value => '`' + value.replace(/[^\p{L}\p{N}._/ -]/gu, '_').slice(0, 60) + '`';
function report(pending) {
  const lines = [marker, 'Cambios acumulados desde la última revisión atendida. Cierra esta incidencia cuando termines de revisarlos. Guarda las notas en comentarios, porque el informe se regenera.', ''];
  if (!pending.length) lines.push('Los cambios detectados se revirtieron. No quedan diferencias relevantes.');
  for (const { repo, from, to, providers, extras } of pending) {
    lines.push('## [' + repo + '](https://github.com/' + repo + '/compare/' + from + '...' + to + ')', '');
    for (const [symbol, name] of [['+', 'Nuevos'], ['~', 'Modificados'], ['-', 'Eliminados']]) {
      const keys = providers.filter(([, op]) => op === symbol).map(([id]) => label(id));
      if (keys.length) lines.push('- **' + name + ' (' + keys.length + ')** ' + keys.slice(0, 35).join(', '));
    }
    if (extras.length) lines.push('- **Otros archivos (' + extras.length + ')** ' +
      extras.slice(0, 20).map(([path, op]) => op + ' ' + label(path)).join(', '));
    lines.push('');
  }
  lines.push('Se muestran hasta 35 identificadores por categoría y 20 archivos adicionales. Consulta los enlaces para ver el detalle completo.');
  return lines.join('\n');
}

async function api(path, method = 'GET', data, optional = false) {
  const response = await fetch('https://api.github.com/repos/' + path, {
    method, headers: { Authorization: 'Bearer ' + process.env.GH_TOKEN, Accept: 'application/vnd.github+json' },
    body: data && JSON.stringify(data), signal: AbortSignal.timeout(30000),
  });
  if (optional && response.status === 404) return null;
  if (!response.ok) throw Error(method + ' ' + path + ' HTTP ' + response.status);
  return response.json();
}

async function scan(repo, previous, request) {
  const info = await request(repo);
  const head = await request(repo + '/commits/' + encodeURIComponent(info.default_branch));
  if (previous?.sha === head.sha) return previous;
  const tree = await request(repo + '/git/trees/' + head.commit.tree.sha + '?recursive=1');
  if (tree.truncated) throw Error(repo + ' tiene un árbol incompleto');
  const file = tree.tree.find(x => x.path === 'manifest.json');
  if (!file) throw Error(repo + ' sin manifest.json');
  const result = snapshot(head.sha, decode(await request(repo + '/git/blobs/' + file.sha)), tree.tree);
  return previous && !changes({ [repo]: previous }, { [repo]: result }).length ? previous : result;
}

async function findOpen(home, request) {
  for (let page = 1; ; page++) {
    const items = await request(home + '/issues?state=open&per_page=100&page=' + page);
    const issue = items.find(x => !x.pull_request && x.user.login === 'github-actions[bot]' &&
      x.body?.startsWith(marker));
    if (issue || items.length < 100) return issue;
  }
}

async function monitor(home, request = api) {
  const ref = await request(home + '/git/ref/heads/' + branch, 'GET', undefined, true);
  const file = ref && await request(home + '/contents/state.json?ref=' + ref.object.sha);
  const state = file && decode(file);
  if (ref && (!state?.last || !state.base)) throw Error('Estado incompatible. Revisar la rama del monitor.');
  const last = {};
  // Completar todas las lecturas antes de modificar la incidencia o la referencia.
  for (const repo of sources) last[repo] = await scan(repo, state?.last[repo], request);
  let base = last, number = null;
  if (state) {
    if (hash(state.last) === hash(last)) return 'Sin cambios relevantes';
    const open = await findOpen(home, request);
    base = open && open.number === state.number ? state.base : state.last;
    const pending = changes(base, last);
    if (pending.length || open) {
      const body = report(pending);
      if (open) {
        number = open.number;
        if (open.body !== body) await request(home + '/issues/' + number, 'PATCH', { body });
      } else {
        number = (await request(home + '/issues', 'POST', { title, body })).number;
      }
    }
  }
  const content = JSON.stringify({ last, base, number });
  if (!ref) {
    // Rama independiente sin copias del código ni historial de main.
    const tree = await request(home + '/git/trees', 'POST', {
      tree: [{ path: 'state.json', mode: '100644', type: 'blob', content }],
    });
    const commit = await request(home + '/git/commits', 'POST', {
      message: 'Registrar versiones iniciales', tree: tree.sha, parents: [],
    });
    await request(home + '/git/refs', 'POST', { ref: 'refs/heads/' + branch, sha: commit.sha });
    return 'Referencia inicial guardada sin abrir incidencias';
  }
  await request(home + '/contents/state.json', 'PUT', {
    branch, sha: file.sha, message: 'Registrar revisión de fuentes', content: Buffer.from(content).toString('base64'),
  });
  return number ? 'Informe en la incidencia #' + number : 'Referencia actualizada';
}

module.exports = { monitor, sources, snapshot, changes };
if (require.main === module) {
  if (!process.env.GITHUB_REPOSITORY || !process.env.GH_TOKEN) throw Error('Ejecutar desde GitHub Actions');
  monitor(process.env.GITHUB_REPOSITORY).then(console.log).catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
