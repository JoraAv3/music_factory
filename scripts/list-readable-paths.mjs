import { listAllReadablePaths } from "../src/lib/markdown/server";

listAllReadablePaths().then((paths) => {
  console.log(`READABLE FILES (${paths.length}):`);
  for (const p of paths) console.log(`  ${p}`);
});
