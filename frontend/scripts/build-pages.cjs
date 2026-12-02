const path = require("node:path");
const { spawnSync } = require("node:child_process");

const frontend = path.resolve(__dirname, "..");
const result = spawnSync(
	process.execPath,
	[require.resolve("@craco/craco/dist/bin/craco.js"), "build"],
	{
		cwd: frontend,
		env: { ...process.env, BUILD_PATH: path.resolve(frontend, "../docs") },
		stdio: "inherit",
	},
);

if (result.error) {
	console.error(result.error.message);
}
process.exitCode = result.status ?? 1;
