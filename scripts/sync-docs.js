/**
 * Sync the CURRENT public documentation of all three FAIRmorph repositories.
 * No cross-repository access token is needed.
 *
 * Every npm run prepare-docs / build / dev fetches origin/main.
 * GitHub Actions rebuilds on the portal's own updates and incoming code-updated dispatches.
 *
 * The portal's own src/content/docs/index.mdx and guide/* are NEVER touched.
 *
 * A source may publish one of its folders as a section of its own: the FAIRmorph
 * Specification lives in the Engine's docs/spec/ and is published at /spec/.
 */
import fs from 'fs-extra';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const SOURCE_CACHE = path.join(ROOT, '.docs-upstream');
const CONTENT_ROOT = path.join(ROOT, 'src/content/docs');
const SOURCES = [
  {
    id: 'engine', label: 'FAIRmorph Engine', url: 'https://github.com/FAIRmorph/fairmorph-engine.git',
    sections: [{ id: 'spec', label: 'FAIRmorph Specification', directory: 'docs/spec' }],
  },
  { id: 'workbench', label: 'FAIRmorph Workbench', url: 'https://github.com/FAIRmorph/fairmorph-workbench.git' },
  { id: 'validations', label: 'FAIRmorph Validations', url: 'https://github.com/FAIRmorph/fairmorph-validations.git' },
];

function git(...args) {
  return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
}

function currentCheckout(source) {
  const destination = path.join(SOURCE_CACHE, source.id);
  if (fs.existsSync(path.join(destination, '.git'))) {
    // Never trust a stale local cache: always fetch main and reset to its HEAD.
    git('-C', destination, 'fetch', '--depth=1', 'origin', 'main');
    git('-C', destination, 'checkout', '--detach', 'FETCH_HEAD');
  } else {
    fs.removeSync(destination);
    git('clone', '--depth=1', '--branch', 'main', source.url, destination);
  }
  return { root: destination, sha: git('-C', destination, 'rev-parse', 'HEAD') };
}

function collectMarkdown(root, relative = '') {
  const found = [];
  for (const entry of fs.readdirSync(path.join(root, relative), { withFileTypes: true })) {
    const next = path.posix.join(relative, entry.name);
    if (entry.isDirectory()) {
      // Do not publish vendored libraries, Git metadata, build outputs or obsolete example internals.
      if (['.git', '.github', 'node_modules', 'vendor', 'target', 'dist', 'legacy', '.venv'].includes(entry.name)) continue;
      found.push(...collectMarkdown(root, next));
    } else if (entry.isFile() && /\.md$/i.test(entry.name)) {
      found.push(next);
    }
  }
  return found.sort();
}

function publishedPath(relative) {
  // Astro Starlight section indexes come from README.md; root README is the section landing page.
  return relative.replace(/(^|\/)README\.md$/i, '$1index.md');
}

// Starlight generates public routes without .md extensions. Use absolute site
// paths so every mirrored link works from nested sections and on GitHub Pages.
// README.md and index.md both represent their containing directory's index.
function documentationUrl(base, relative, fragment = '') {
  const published = publishedPath(relative);
  const route = published.replace(/(^|\/)index\.md$/i, '$1').replace(/\.md$/i, '')
    .toLowerCase().replace(/\./g, '').replace(/_/g, '-');
  const pieces = [base, route].filter(Boolean).join('/');
  const normalized = '/' + pieces.replace(/\/+/g, '/').replace(/\/$/, '') + '/';
  return normalized + (fragment ? '#' + fragment : '');
}

// Where a Markdown file of a source is published: its own section (for example
// docs/spec/ at /spec/) or the source's section, and the path inside it.
function placement(source, file) {
  for (const section of source.sections ?? []) {
    if (file.startsWith(section.directory + '/')) {
      return { base: section.id, relative: file.slice(section.directory.length + 1) };
    }
  }
  return { base: source.id, relative: file };
}

// A repository's landing page is titled with the repository's name, so a reader
// coming from the navigation sees which repository the page is about. A section
// of its own (the specification) keeps "Overview" as the title of its index.
function titleFor(text, source, base, relative) {
  if (relative === 'README.md') return base === source.id ? source.label : 'Overview';
  const heading = text.match(/^#\s+(.+)$/m)?.[1]?.trim();
  if (heading) return heading.replace(/\*\*/g, '').replace(/`/g, '');
  return path.posix.basename(relative, '.md').replace(/[-_]/g, ' ');
}

function updateLinks(text, relative, included, source) {
  // `included` maps every published repository path to its site route.
  return text.replace(/\]\(([^)]+)\)/g, (full, target) => {
    if (/^(https?:|mailto:|#|\/)/i.test(target)) return full;
    const [file, fragment] = target.split('#', 2);
    if (!file) return full;
    const absolute = path.posix.normalize(path.posix.join(path.posix.dirname(relative), file));
    if (included.has(absolute)) {
      const { base, relative: inside } = included.get(absolute);
      return '](' + documentationUrl(base, inside, fragment) + ')';
    }
    // Assets and non-Markdown files remain in the authoritative repository.
    const origin = source.url.replace(/\.git$/, '');
    return '](' + origin + '/blob/main/' + absolute + (fragment ? '#' + fragment : '') + ')';
  });
}

// Starlight renders the frontmatter title as the page's only <h1>.
// Preserve H1 in the original GitHub Markdown; suppress just its mirrored copy.
function removeDuplicateHeading(text) {
  const frontmatter = text.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n/);
  const prefix = frontmatter ? frontmatter[0] : '';
  const body = text.slice(prefix.length);
  return prefix + body.replace(/^(\s*)# [^\r\n]+\r?\n(?:\r?\n)?/, '$1');
}

function ensureFrontmatter(text, title, source, sha) {
  if (/^---\r?\n/.test(text)) return text;
  const desc = 'Mirrored from ' + source.label + ' at commit ' + sha.slice(0, 12);
  return '---\ntitle: ' + JSON.stringify(title) + '\ndescription: ' + JSON.stringify(desc) + '\n---\n\n' + text;
}

fs.ensureDirSync(SOURCE_CACHE);
const revisions = {};
for (const source of SOURCES) {
  const { root, sha } = currentCheckout(source);
  const paths = collectMarkdown(root);
  const included = new Map(paths.map(file => [file, placement(source, file)]));
  // If both docs/README.md and docs/index.md exist, prefer the longer docs README as section index.
  const outputNames = new Set();
  const selected = paths.filter(file => {
    if (file.endsWith('/index.md') && included.has(file.replace(/\/index\.md$/i, '/README.md'))) return false;
    const { base, relative } = included.get(file);
    const outputName = base + '/' + publishedPath(relative);
    if (outputNames.has(outputName)) throw new Error('Duplicate generated slug: ' + outputName);
    outputNames.add(outputName);
    return true;
  });
  if (!selected.includes('README.md')) throw new Error(source.id + ' repository has no root README.md');
  // Remove stale pages from earlier builds after a source document is renamed/deleted.
  for (const base of [source.id, ...(source.sections ?? []).map(section => section.id)]) {
    fs.removeSync(path.join(CONTENT_ROOT, base));
  }
  for (const file of selected) {
    const { base, relative } = included.get(file);
    const output = path.join(CONTENT_ROOT, base, publishedPath(relative));
    let text = fs.readFileSync(path.join(root, file), 'utf8');
    const title = titleFor(text, source, base, relative);
    text = updateLinks(text, file, included, source);
    text = removeDuplicateHeading(text);
    text = ensureFrontmatter(text, title, source, sha);
    fs.ensureDirSync(path.dirname(output));
    fs.writeFileSync(output, text, 'utf8');
  }
  const repository = source.url.replace(/\.git$/, '');
  const count = base => selected.filter(file => included.get(file).base === base).length;
  revisions[source.id] = { repository, commit: sha, pages: count(source.id) };
  for (const section of source.sections ?? []) {
    revisions[section.id] = { repository, directory: section.directory, commit: sha, pages: count(section.id) };
  }
  console.log('Synced ' + source.id + ': ' + selected.length + ' Markdown pages from ' + sha.slice(0, 12));
}
// Generated provenance is a build artifact, not an authored documentation page.
fs.writeFileSync(path.join(SOURCE_CACHE, 'revisions.json'), JSON.stringify(revisions, null, 2) + '\n');
console.log('Docs updated from all upstream main branches; portal-authored pages unchanged.');
