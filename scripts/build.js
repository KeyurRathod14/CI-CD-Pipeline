const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const dist = path.join(root, "dist");

fs.mkdirSync(dist, { recursive: true });
fs.copyFileSync(path.join(root, "src", "calculator.js"), path.join(dist, "calculator.js"));
fs.copyFileSync(path.join(root, "src", "index.js"), path.join(dist, "index.js"));

const manifest = {
  name: "ci-cd-pipeline-demo",
  builtAt: new Date().toISOString(),
  files: ["calculator.js", "index.js"],
};

fs.writeFileSync(path.join(dist, "build.json"), JSON.stringify(manifest, null, 2));
console.log("Build completed: dist/");
