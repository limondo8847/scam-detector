# -*- coding: utf-8 -*-
with open('web/src/i18n/translations.js', 'r', encoding='utf-8') as f:
    content = f.read()

import re

# steps[0] の閉じ括弧と steps[1] の開き括弧の間に挟まっているブロックを削除
# パターン: (num: '01'[\s\S]*?\},\n)\s*faq:\s*\{[\s\S]*?\n\s*(\{\s*\n\s*num: '02')
cleaned = re.sub(
    r"(num:\s*'01'[\s\S]*?\},\n)\s*faq:\s*\{[\s\S]*?\n\s*(\{\s*\n\s*num:\s*'02')",
    r"\1        \2",
    content
)

count = len(re.findall(r"num:\s*'01'", content))
print(f"Total languages with num: '01': {count}")

with open('web/src/i18n/translations.js', 'w', encoding='utf-8') as f:
    f.write(cleaned)

print("Cleaned all languages!")
