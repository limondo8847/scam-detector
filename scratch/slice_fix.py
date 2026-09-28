# -*- coding: utf-8 -*-
with open('web/src/i18n/translations.js', 'r', encoding='utf-8') as f:
    lines = f.readlines()

# 197行目（index 196）から num: '02' の直前までを探す
start_del = None
end_del = None

for idx, line in enumerate(lines):
    if idx >= 190 and "faq: {" in line and start_del is None:
        start_del = idx
    if start_del is not None and "num: '02'" in line:
        end_del = idx - 1 # { の行を残すため
        break

print(f"Deleting lines {start_del+1} to {end_del}...")
print("Before start line:", lines[start_del-1].strip())
print("Start line:", lines[start_del].strip())
print("End line:", lines[end_del-1].strip())
print("After end line:", lines[end_del].strip())

new_lines = lines[:start_del] + lines[end_del:]

with open('web/src/i18n/translations.js', 'w', encoding='utf-8') as f:
    f.writelines(new_lines)

print("Slice fix completed!")
