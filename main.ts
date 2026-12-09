// Boost X entry for make.fun (Node 22, standard library only).
// The entry itself is the four X posts in POSTS.json: each one replies
// directly to a different @makefunai post, carries make.fun / @makefunai
// and one of the account's play codes. This program only copies
// POSTS.json from the repository root to the output directory and
// exits 0. Nothing it writes is scored; the house reads POSTS.json
// from the repository and the posts themselves from X.
//
// Run locally the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

const postsPath = join(botDir, 'POSTS.json');
let postsText: string;
try {
  postsText = readFileSync(postsPath, 'utf8');
} catch (err) {
  console.error(`POSTS.json could not be read from ${postsPath}: ${(err as Error).message}`);
  process.exit(1);
}

// Validate that the file is the expected list form before copying it,
// and that it names 1 to 4 posts, as the bounty allows.
const parsed = JSON.parse(postsText) as unknown;
if (!parsed || typeof parsed !== 'object' || !Array.isArray((parsed as { posts?: unknown }).posts)) {
  console.error('POSTS.json must be {"posts": [...]}');
  process.exit(1);
}
const postCount = (parsed as { posts: unknown[] }).posts.length;
if (postCount < 1 || postCount > 4) {
  console.error(`POSTS.json must name 1 to 4 posts, got ${postCount}`);
  process.exit(1);
}

writeFileSync(join(outputDir, 'POSTS.json'), postsText);
