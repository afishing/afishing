import { readFileSync } from 'node:fs';

const catalog = JSON.parse(readFileSync(new URL('./projects.json', import.meta.url), 'utf8'));
const args = process.argv.slice(2);
const link = item => 'https://github.com/afishing/' + item.repo;

if (args.length === 1 && args[0] === '--markdown') {
  const groups = new Set(catalog.map(item => item.group));
  const sections = [];
  for (const group of groups) {
    const entries = catalog.filter(item => item.group === group);
    const rows = entries.map(item => '- [' + item.repo + '](' + link(item) + ') · ' + item.summary);
    sections.push(['<details>', '<summary>' + group + '（' + entries.length + '）</summary>', '', ...rows, '', '</details>'].join('\n'));
  }
  console.log(sections.join('\n\n'));
} else {
  const matches = catalog.filter(item => {
    const description = [item.group, item.repo, item.summary].join(' ').toLowerCase();
    return args.every(term => description.includes(term.toLowerCase()));
  });
  for (const item of matches) console.log(item.repo + '  ' + item.summary + '\n' + link(item));
  if (!matches.length) {
    console.error('没有匹配的项目，试试更少的关键词。');
    process.exitCode = 1;
  }
}
