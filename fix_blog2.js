const fs = require('fs');
let s = fs.readFileSync('src/content/blog.ts', 'utf8');

s = s.replace(/content: \\n/g, 'content: \\n');
s = s.replace(/<\/script>[\s\\]+}/g, '<\/script>\n    \\n  }');
s = s.replace(/<\/script>[\s\\]+},/g, '<\/script>\n    \\n  },');

fs.writeFileSync('src/content/blog.ts', s);
