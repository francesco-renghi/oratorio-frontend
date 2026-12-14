const path = require("node:path");
const { spawnSync } = require("node:child_process");

const frontend = path.resolve(__dirname, "..");
const docs = path.resolve(frontend, "../docs");
const result = spawnSync(
	process.execPath,
	[require.resolve("@craco/craco/dist/bin/craco.js"), "build"],
	{
		cwd: frontend,
    env: { ...process.env, BUILD_PATH: docs },
		stdio: "inherit",
	},
);

if (result.error) {
	console.error(result.error.message);
}
process.exitCode = result.status ?? 1;
if (result.status === 0) {
  Promise.all([
    import("./generate-content-pages.mjs"),
    import("./generate-event-pages.mjs"),
    import("./generate-seo-files.mjs"),
  ])
    .then(([{ generateContentPages }, { generateEventPages }, { generateSeoFiles }]) => {
      const pageUrls = [...generateContentPages(docs), ...generateEventPages(docs)];
      generateSeoFiles(docs, pageUrls);
    })
    .catch((error) => {
      console.error(error);
      process.exitCode = 1;
    });
}
