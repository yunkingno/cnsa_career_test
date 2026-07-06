const fs = require("fs");
const path = require("path");

const htmlPath = path.join(__dirname, "..", "outputs", "chungnam-samsung-career-test.html");
let html = fs.readFileSync(htmlPath, "utf8");

const environment = [
  ["field", "structured", "team", "creative"],
  ["field", "solo", "team", "creative"],
  ["structured", "solo", "team", "creative"],
  ["field", "solo", "creative", "team"],
  ["field", "structured", "creative", "team"],
  ["field", "solo", "creative", "team"],
  ["field", "solo", "creative", "team"],
  ["field", "solo", "creative", "team"],
  ["field", "solo", "creative", "team"],
  ["structured", "solo", "creative", "team"],
  ["structured", "creative", "structured", "team"],
  ["field", "solo", "creative", "team"]
];

const solving = [
  ["recovery", "organizing", "help_seeking", "reframing"],
  ["recovery", "analysis", "help_seeking", "reframing"],
  ["organizing", "analysis", "help_seeking", "reframing"],
  ["action", "analysis", "reframing", "help_seeking"],
  ["action", "analysis", "reframing", "organizing"],
  ["action", "analysis", "reframing", "help_seeking"],
  ["action", "analysis", "reframing", "organizing"],
  ["action", "analysis", "reframing", "action"],
  ["action", "analysis", "reframing", "organizing"],
  ["organizing", "analysis", "reframing", "help_seeking"],
  ["analysis", "reframing", "recovery", "help_seeking"],
  ["action", "analysis", "reframing", "organizing"]
];

let questionIndex = -1;
let optionIndex = 0;
const lines = html.split(/\r?\n/).map(line => {
  if (/^\s*\{\s*$/.test(line) && questionIndex < 11) {
    questionIndex += 1;
    optionIndex = 0;
    return line;
  }
  if (questionIndex >= 0 && questionIndex < 12 && line.includes("scores:") && line.includes("values:")) {
    const env = environment[questionIndex][optionIndex];
    const solve = solving[questionIndex][optionIndex];
    optionIndex += 1;
    let next = line.replace(/,\s*environment:\s*\{[^}]+\}/, "").replace(/,\s*solving:\s*\{[^}]+\}/, "");
    next = next.replace(/(values:\s*\{[^}]+\})/, `$1, environment: { ${env}: 1 }, solving: { ${solve}: 1 }`);
    return next;
  }
  return line;
});

fs.writeFileSync(htmlPath, lines.join("\n"), "utf8");
