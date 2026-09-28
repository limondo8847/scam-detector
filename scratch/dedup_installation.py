# -*- coding: utf-8 -*-
with open('web/src/i18n/translations.js', 'r', encoding='utf-8') as f:
    content = f.read()

import re

# installation の inviteBtn の後に重複して残っている { num: '02' ... inviteBtn: '...' }, を削除
# パターン: inviteBtn: '...', \n    }, の直後に続く { \s* num: '02' ... inviteBtn: '...' \s* },
pattern = r"(inviteBtn:\s*'[^']*',\s*\},)\s*\{\s*num:\s*'02'[\s\S]*?inviteBtn:\s*'[^']*',\s*\},"

# 重複がなくなるまで置換
while re.search(pattern, content):
    content = re.sub(pattern, r"\1", content)
    print("Found and removed duplicate installation trailing block!")

with open('web/src/i18n/translations.js', 'w', encoding='utf-8') as f:
    f.write(content)

print("Dedup completed!")
