import fs from 'fs';

const bundle = fs.readFileSync('web/dist/assets/index-Cp2AvDCs.js', 'utf8');

// gn=[...] を languages として抽出
const langMatch = bundle.match(/(\[\{code:"ja"[\s\S]*?\}\])/);
const languages = eval(langMatch[1]);

// translations オブジェクトを抽出
// pattern: ja:{nav:{...
const startIdx = bundle.indexOf('{ja:{nav:');
let braceCount = 1;
let currIdx = startIdx + 1;
while (currIdx < bundle.length && braceCount > 0) {
  if (bundle[currIdx] === '{') braceCount++;
  else if (bundle[currIdx] === '}') braceCount--;
  currIdx++;
}

const translationsStr = bundle.slice(startIdx, currIdx);
const translations = eval(`(${translationsStr})`);

console.log('Extracted languages:', languages.map(l => l.code));
console.log('Extracted translations keys:', Object.keys(translations));

// translations.json として保存
fs.writeFileSync('scratch/extracted_translations.json', JSON.stringify({ languages, translations }, null, 2), 'utf8');
console.log('Saved to scratch/extracted_translations.json!');
