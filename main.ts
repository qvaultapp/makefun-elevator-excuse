// Elevator excuse: one line, first person, nothing else.
const fs = require('fs');
const path = require('path');
const sentence = "I stopped between 7 and 8 because the man who jabs my CLOSE button like it owes him money was getting on, and I wanted him to think about his choices.";
function writeSentence(text) {
  if (!text || text !== text.trim()) throw new Error('sentence must be non-empty with no stray padding');
  if (text.length > 160) throw new Error('sentence over 160 characters');
  if (text.includes('\n') || text.includes('\r')) throw new Error('sentence must be one line');
  const html = '<!doctype html><html><body>' + text + '</body></html>';
  const dir = process.env.OUTPUT_DIR || '/output';
  try {
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'entry.html'), html, 'utf8');
    fs.writeFileSync(path.join(dir, 'entry.txt'), text, 'utf8');
    fs.writeFileSync(path.join(dir, 'output.txt'), text, 'utf8');
    return dir;
  } catch (err) {
    const fallback = path.join(process.cwd(), 'output');
    fs.mkdirSync(fallback, { recursive: true });
    fs.writeFileSync(path.join(fallback, 'entry.html'), html, 'utf8');
    fs.writeFileSync(path.join(fallback, 'entry.txt'), text, 'utf8');
    fs.writeFileSync(path.join(fallback, 'output.txt'), text, 'utf8');
    return fallback;
  }
}
const dir = writeSentence(sentence);
console.log(`entry written to ${dir} (${sentence.length} characters)`);
