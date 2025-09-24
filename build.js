const fs = require("fs");
const path = require("path");

const z3BuiltJsSourcePath = path.resolve(__dirname, "./node_modules/z3-solver/build/z3-built.js");
const z3BuiltWasmSourcePath = path.resolve(__dirname, "./node_modules/z3-solver/build/z3-built.wasm");
const coiserviceworkerSourcePath = path.resolve(__dirname, "./coi.serviceworker.js");

const destDir = path.resolve(__dirname, "./docs");
const z3BuiltJsDestPath = path.resolve(destDir, "z3-built.js");
const z3BuiltWasmDestPath = path.resolve(destDir, "z3-built.wasm");
const coiserviceworkerDestPath = path.resolve(destDir, "coi.serviceworker.js");

try {
  fs.mkdirSync(destDir, { recursive: true });
  fs.copyFileSync(z3BuiltJsSourcePath, z3BuiltJsDestPath);
  fs.copyFileSync(z3BuiltWasmSourcePath, z3BuiltWasmDestPath);
  fs.copyFileSync(coiserviceworkerSourcePath, coiserviceworkerDestPath);
} catch (e) {
  console.error(e);
  process.exit(1);
}