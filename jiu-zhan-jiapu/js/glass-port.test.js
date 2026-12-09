/* Source checks for the MeTube glass port. Does not touch browser storage. */
var fs = require("fs");
var path = require("path");
var assert = require("assert");

var root = path.join(__dirname, "..");
var notesKey = "jiu-zhan-jiapu-v0.1-custom-sites";

function read(rel) {
  return fs.readFileSync(path.join(root, rel), "utf8");
}

var jsFiles = [
  "third-party/metube/js/liquid-glass.js",
  "third-party/metube/js/motion-prefs.js",
  "third-party/metube/js/glass-motion.js",
  "third-party/metube/js/spotlight-card.js",
  "third-party/metube/js/glare-hover.js",
  "third-party/metube/js/gradual-blur.js",
  "third-party/metube/js/shiny-title.js",
  "third-party/metube/js/scroll-reveal.js",
  "third-party/metube/js/animated-content.js",
  "js/glass-bridge.js"
];

function touchesNotes(text) {
  return ["getItem", "setItem", "removeItem", "clear"].some(function (method) {
    return text.indexOf(method + "('" + notesKey) !== -1 || text.indexOf(method + '("' + notesKey) !== -1;
  });
}

jsFiles.forEach(function (rel) {
  assert.ok(!touchesNotes(read(rel)), rel + " must not read or write the notes key");
});

var liquid = read("third-party/metube/js/liquid-glass.js");
assert.ok(liquid.includes("jiu-zhan-jiapu-glass"));
assert.ok(liquid.includes("jiu-zhan-jiapu-motion"));
assert.ok(!liquid.includes("metube-glass"));
assert.ok(!liquid.includes("metube-motion"));

var motion = read("third-party/metube/js/motion-prefs.js");
assert.ok(motion.includes("jiu-zhan-jiapu-motion"));
assert.ok(!motion.includes("metube-motion"));

var spot = read("third-party/metube/js/spotlight-card.js");
assert.ok(spot.includes("[data-spotlight-card]"));

var html = read("index.html");
assert.ok(html.includes("third-party/react-bits-LICENSE.md"));
assert.ok(html.includes("liquid-glass.css"));
assert.ok(html.includes("warm-glass.css"));
assert.ok(html.includes("glass-shell.css"));
assert.ok(html.includes("data-page=\"archive\""));
assert.ok(html.includes("jiu-zhan-jiapu-glass"));
assert.ok(!html.includes(notesKey));

var license = read("third-party/react-bits-LICENSE.md");
assert.ok(license.includes("MIT"));
assert.ok(license.includes("Commons Clause"));
assert.ok(license.includes("David Haz"));

console.log("glass-port.test.js: " + (jsFiles.length + 4) + " checks ok");
