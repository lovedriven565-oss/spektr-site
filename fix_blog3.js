const fs = require('fs');
let s = fs.readFileSync('src/content/blog.ts', 'utf8');

s = s.replace(/content:\s*\\n/g, 'content: \\n');

fs.writeFileSync('src/content/blog.ts', s);
