// Comprobaciones estáticas. No ejecuta los scripts de los proveedores.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const dir = path.join(root, 'providers');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8'));
const entries = manifest.scrapers;
const ids = new Set();
const files = new Set();
const disk = fs.readdirSync(dir).filter(name => name.endsWith('.js'));
const errors = [];
const hasText = value => typeof value === 'string' && value.trim().length > 0;

if (!hasText(manifest.name) || !hasText(manifest.version) ||
    !Array.isArray(entries) || !entries.length) {
  throw new Error('Revisar name, version y scrapers del manifiesto');
}

for (const [index, item] of entries.entries()) {
  const label = item?.id || 'scrapers[' + index + ']';
  if (!item || !hasText(item.id) || !/^[a-z0-9_-]+$/.test(item.id)) {
    errors.push('Identificador inválido en scrapers[' + index + ']');
    continue;
  }
  if (ids.has(item.id)) errors.push(label + ' tiene un ID duplicado');
  ids.add(item.id);
  if (!hasText(item.name) || !hasText(item.version) || typeof item.enabled !== 'boolean') {
    errors.push(label + ' requiere nombre, versión y estado booleano');
  }
  for (const key of ['supportedTypes', 'contentLanguage']) {
    const values = item[key];
    if (!Array.isArray(values) || !values.length || !values.every(hasText) ||
        (key === 'supportedTypes' && values.some(v => !['movie', 'tv'].includes(v)))) {
      errors.push(label + ' tiene un valor inválido en ' + key);
    }
  }
  const name = item.id + '.js';
  if (item.filename !== 'providers/' + name || !disk.includes(name)) {
    errors.push(label + ' requiere providers/' + name);
    continue;
  }
  files.add(name);
}

for (const name of disk) {
  if (!files.has(name)) errors.push('Archivo sin entrada válida en el manifiesto: ' + name);
  try {
    const code = fs.readFileSync(path.join(dir, name), 'utf8');
    if (!code.trim()) errors.push(name + ' está vacío');
    new vm.Script(code, { filename: name });
  } catch (error) {
    errors.push(name + ' — ' + error.message);
  }
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  const disabled = entries.filter(item => !item.enabled).map(item => item.id);
  console.log('Versión ' + manifest.version + ' | Total ' + entries.length +
    ' | Activos ' + (entries.length - disabled.length) +
    ' | Inactivos ' + (disabled.join(', ') || 'ninguno'));
}
