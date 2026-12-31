// Sample text must never reach the live site. The pages already leave it out of
// a normal build. This is the second lock: it reads the built HTML and rejects
// the build if any sample is in it. `npm run build:draft` allows samples, for
// looking at locally, and is refused on GitHub.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = new URL('../dist', import.meta.url).pathname;
const draft = process.env.DRAFT === '1';

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* walk(path);
    else if (name.endsWith('.html')) yield path;
  }
}

const found = [...walk(DIST)].filter((f) => readFileSync(f, 'utf8').includes('data-sample'));

if (draft && process.env.GITHUB_ACTIONS) {
  console.error('check-samples: a draft build must not run on GitHub.');
  process.exit(1);
}
if (found.length > 0 && !draft) {
  for (const f of found) console.error(`SAMPLE: ${relative(DIST, f)}`);
  console.error(`\ncheck-samples: sample text in ${found.length} page(s). Build rejected.`);
  process.exit(1);
}
console.log(draft ? `check-samples: DRAFT, ${found.length} page(s) with sample text. Do not deploy.` : 'check-samples: clean.');
