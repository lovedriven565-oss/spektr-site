const fs = require('fs');
let s = fs.readFileSync('src/content/blog.ts', 'utf8');

// Use proper block search and replace to fix the syntax issues with backticks
const lines = s.split('\n');

for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('content: \') || lines[i].includes('content: ')) {
    // If there's an issue with the opening backtick
    lines[i] = lines[i].replace(/content: \\*/g, 'content: ');
  } else if (lines[i].trim() === '},' || lines[i].trim() === '}') {
    // Check if the previous line should be a backtick
    const prevLine = lines[i-1] ? lines[i-1].trim() : '';
    if (prevLine !== '\' && prevLine !== '') {
      // Add a backtick
      if (prevLine === '') {
        lines[i-1] = '    ';
      } else {
        lines.splice(i, 0, '    ');
        i++; // Skip the line we just added
      }
    }
  }
}

// Ensure the first content line is completely right
const fixedLines = lines.join('\n');
fs.writeFileSync('src/content/blog.ts', fixedLines);
