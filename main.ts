const fs = require("fs");
const path = require("path");

const sentence =
  "I stopped between 7 and 8 because the man who jabs my CLOSE button like it owes him money was getting on, and I wanted him to think about his choices.";

function validate(line) {
  if (!line || line.trim().length === 0) {
    throw new Error("The elevator excuse must not be empty.");
  }
  if (line.length > 160) {
    throw new Error(
      "The elevator excuse is " + line.length + " characters; the limit is 160."
    );
  }
  if (/[\r\n]/.test(line) || line.trim() !== line) {
    throw new Error(
      "The elevator excuse must be one clean line, with no line breaks or surrounding spaces."
    );
  }
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function writeAll(outDir) {
  fs.mkdirSync(outDir, { recursive: true });

  const html =
    "<!DOCTYPE html>\n" +
    '<html lang="en">\n' +
    "<head>\n" +
    '<meta charset="utf-8">\n' +
    "<title>Elevator Excuse</title>\n" +
    "</head>\n" +
    "<body>" +
    escapeHtml(sentence) +
    "</body>\n" +
    "</html>\n";

  const files = [
    ["entry.html", html],
    ["entry.txt", sentence + "\n"],
    ["output.txt", sentence + "\n"],
  ];

  for (const [name, contents] of files) {
    fs.writeFileSync(path.join(outDir, name), contents, "utf8");
  }

  const writtenText = fs.readFileSync(path.join(outDir, "entry.txt"), "utf8");
  const writtenOutput = fs.readFileSync(path.join(outDir, "output.txt"), "utf8");
  const writtenHtml = fs.readFileSync(path.join(outDir, "entry.html"), "utf8");

  if (writtenText.trim() !== sentence || writtenOutput.trim() !== sentence) {
    throw new Error("Round-trip verification failed: text output does not match.");
  }
  if (!writtenHtml.includes(escapeHtml(sentence))) {
    throw new Error("Round-trip verification failed: HTML output does not match.");
  }

  return outDir;
}

function main() {
  validate(sentence);

  const preferredDir = process.env.OUTPUT_DIR || "/output";
  let outDir;

  try {
    outDir = writeAll(preferredDir);
  } catch (err) {
    if (preferredDir === "./output") {
      throw err;
    }
    outDir = writeAll("./output");
  }

  const words = sentence.trim().split(/\s+/).length;
  console.log(
    "Elevator excuse written to " +
      outDir +
      ": " +
      sentence.length +
      " characters, " +
      words +
      " words."
  );
}

main();
