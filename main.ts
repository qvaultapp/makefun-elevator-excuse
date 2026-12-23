// Elevator excuse: one line, first person, nothing else.
const fs = require('fs');
const path = require('path');
const sentence = "I stopped between 7 and 8 because the man who jabs my CLOSE button like it owes him money was getting on, and I wanted him to think about his choices.";
function escapeHtml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function writeAll(dir, html, text) {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'entry.html'), html, 'utf8');
  fs.writeFileSync(path.join(dir, 'entry.txt'), text, 'utf8');
  fs.writeFileSync(path.join(dir, 'output.txt'), text, 'utf8');
  // Verify the plain-text copies round-trip exactly before reporting success.
  for (const name of ['entry.txt', 'output.txt']) {
    if (fs.readFileSync(path.join(dir, name), 'utf8') !== text) {
      throw new Error(name + ' did not round-trip');
    }
  }
  return dir;
}
function writeSentence(text) {
  if (typeof text !== 'string' || !text || text !== text.trim()) throw new Error('sentence must be non-empty with no stray padding');
  if (text.length > 160) throw new Error(`sentence is ${text.length} characters, over the 160-character limit`);
  if (/[\r\n\t]/.test(text) || / {2,}/.test(text)) throw new Error('sentence must be one clean line');
  const html = '<!doctype html><html><head><meta charset="utf-8"></head><body>' + escapeHtml(text) + '</body></html>';
  const dir = process.env.OUTPUT_DIR || '/output';
  try {
    return writeAll(dir, html, text);
  } catch (err) {
    return writeAll(path.join(process.cwd(), 'output'), html, text);
  }
}
const dir = writeSentence(sentence);
const wordCount = sentence.trim().split(/\s+/).length;
console.log(`entry written to ${dir} (${sentence.length} characters, ${wordCount} words, one line)`);
