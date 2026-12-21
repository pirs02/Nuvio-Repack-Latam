const test = require('node:test');
const assert = require('node:assert/strict');
const { monitor, sources, snapshot, changes } = require('./monitor.cjs');

const blob = (path, sha) => ({ path, sha, type: 'blob' });
const encode = value => ({ content: Buffer.from(JSON.stringify(value)).toString('base64') });
const manifest = { scrapers: [{ id: 'cine', filename: 'providers/cine.js' }] };

test('Clasifica altas, bajas, archivos recuperados y dependencias', () => {
  const a = snapshot('a', { scrapers: [...manifest.scrapers, { id: 'old', filename: 'old.js' }] }, []);
  const b = snapshot('b', { scrapers: [...manifest.scrapers, { id: 'new', filename: 'new.js' }] },
    [blob('providers/cine.js', '2'), blob('package.json', '3'), blob('README.md', 'r'), blob('logo.jpg', 'i')]);
  const [delta] = changes({ repo: a }, { repo: b });
  assert.deepEqual(delta.providers, [['cine', '~'], ['new', '+'], ['old', '-']]);
  assert.deepEqual(delta.extras, [['package.json', '+']]);
  assert.throws(() => snapshot('x', { scrapers: [] }, []));
});

test('Referencia silenciosa, una incidencia acumulativa, fallo, reversión y cierre', async () => {
  let file, issue, revision = 0, broken = false, creations = 0, edits = 0;
  const versions = sources.map(() => 'a');
  async function mock(path, method, data) {
    const idx = sources.findIndex(repo => path === repo || path.startsWith(repo + '/'));
    if (idx >= 0) {
      if (broken && idx === 5) throw Error('sin conexión');
      if (path === sources[idx]) return { default_branch: 'main' };
      if (path.includes('/commits/')) return { sha: 'sha' + revision, commit: { tree: { sha: 'tree' } } };
      if (path.includes('/trees/')) return { tree: [blob('manifest.json', 'm'),
        blob('providers/cine.js', versions[idx]), blob('README.md', String(revision))] };
      return encode(manifest);
    }
    if (path.includes('/git/ref/')) return file ? { object: { sha: 'state' } } : null;
    if (path.endsWith('/git/trees')) {
      file = encode(JSON.parse(data.tree[0].content));
      return { sha: 'tree' };
    }
    if (path.endsWith('/git/commits') || path.endsWith('/git/refs')) return { sha: 'state' };
    if (path.includes('/contents/')) {
      if (method === 'PUT') file = data;
      return file;
    }
    if (path.includes('/issues?')) return issue ? [issue] : [];
    if (method === 'POST') {
      issue = { number: ++creations, body: data.body, user: { login: 'github-actions[bot]' } };
      return issue;
    }
    assert.equal(method, 'PATCH');
    issue.body = data.body;
    edits++;
  }
  const run = () => monitor('test/home', mock);
  await run();
  revision++;
  await run();
  assert.equal(creations, 0);
  versions[0] = 'b';
  revision++;
  broken = true;
  await assert.rejects(run, /sin conexión/);
  assert.equal(creations, 0);
  broken = false;
  await run();
  await run();
  assert.equal(creations, 1);
  assert.equal(edits, 0);
  versions[1] = 'c';
  revision++;
  await run();
  assert.equal(edits, 1);
  assert.ok(issue.body.includes(sources[0]) && issue.body.includes(sources[1]));
  versions.fill('a');
  revision++;
  await run();
  assert.match(issue.body, /revirtieron/);
  versions[0] = 'b';
  revision++;
  await run();
  issue = null;
  await run();
  assert.equal(creations, 1);
  versions[2] = 'c';
  revision++;
  await run();
  assert.equal(creations, 2);
  assert.ok(!issue.body.includes(sources[0]) && issue.body.includes(sources[2]));
});
