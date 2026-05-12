import fs from 'fs';

const filePath = 'src/routes/index.tsx';
let content = fs.readFileSync(filePath, 'utf8');

// Fix the malformed Route definition that has a literal backslash-n
const bad = 'createFileRoute("/")({\\n  component: Index,';
const good = 'createFileRoute("/")({' + '\n' + '  component: Index,';

if (content.includes(bad)) {
  content = content.replace(bad, good);
  fs.writeFileSync(filePath, content, 'utf8');
  console.log('Fixed successfully');
} else {
  console.log('Pattern not found, current line 19:');
  const lines = content.split('\n');
  console.log(JSON.stringify(lines[18]));
}
