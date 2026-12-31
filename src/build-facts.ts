import { execSync } from 'node:child_process';

function head() {
  try {
    return execSync('git rev-parse HEAD', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    return '';
  }
}

/** The commit this build came from, or undefined when nothing can tell. */
export const commit =
  (process.env.VERCEL_GIT_COMMIT_SHA || process.env.GITHUB_SHA || head()).trim().slice(0, 7) || undefined;

/** The Node version running this build. */
export const node = `Node ${process.versions.node}`;
