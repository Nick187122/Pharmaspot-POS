// scan-nedb-corruption.js
// Usage: node scan-nedb-corruption.js
// Scans all .db files in the PharmaSpot NeDB directory for corruption (empty or invalid JSON lines)

const fs = require("fs");
const path = require("path");

const dbDir = path.join(
  process.env.APPDATA,
  "PharmaSpot",
  "server",
  "databases"
);

fs.readdir(dbDir, (err, files) => {
  if (err) {
    console.error("Could not read database directory:", dbDir);
    process.exit(1);
  }
  const dbFiles = files.filter((f) => f.endsWith(".db"));
  if (dbFiles.length === 0) {
    console.log("No .db files found in", dbDir);
    return;
  }
  dbFiles.forEach((file) => {
    const filePath = path.join(dbDir, file);
    const lines = fs
      .readFileSync(filePath, "utf-8")
      .split(/\r?\n/)
      .filter(Boolean);
    let corrupt = 0;
    let total = lines.length;
    lines.forEach((line, idx) => {
      try {
        JSON.parse(line);
      } catch (e) {
        corrupt++;
      }
    });
    if (total === 0) {
      console.log(`${file}: EMPTY (corrupt)`);
    } else if (corrupt === total) {
      console.log(`${file}: 100% corrupt (${corrupt}/${total} lines)`);
    } else if (corrupt > 0) {
      console.log(`${file}: PARTIALLY corrupt (${corrupt}/${total} lines)`);
    } else {
      console.log(`${file}: OK (${total} lines)`);
    }
  });
});
