# -*- coding: utf-8 -*-
with open('web/dist/assets/index-Cp2AvDCs.js', 'r', encoding='utf-8') as f:
    bundle = f.read()

# Node.js でバンドルを実行して translations をエクスポートできるか、あるいは文字列から抽出
# bundle の中で `ja:{nav:` を探す
idx = bundle.find('ja:{nav:')
print("ja:{nav: index:", idx)
if idx != -1:
    # 直前の変数宣言を探す
    start = bundle.rfind('const ', 0, idx)
    print("const start:", start)
    print("snippet:", bundle[start:start+150])
