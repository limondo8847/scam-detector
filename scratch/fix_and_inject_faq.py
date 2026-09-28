# -*- coding: utf-8 -*-
import os
import re

# 以前の誤った faq 挿入を除去するため、バックアップまたは正規表現クリーンアップ
from update_faq_translations import FAQ_DATA

def fix_and_inject():
    file_path = "web/src/i18n/translations.js"
    with open(file_path, "r", encoding="utf-8") as f:
        content = f.read()

    # まず誤って挿入された faq ブロックをすべて削除
    content = re.sub(r"\n\s*faq:\s*\{[\s\S]*?items:\s*\[[\s\S]*?\]\s*\},", "", content)
    content = re.sub(r"\n\s*faq:\s*'[^']*',", "", content)

    # 各言語ブロックごとに処理
    for lang, data in FAQ_DATA.items():
        # lang の開始位置を見つける
        lang_pattern = rf"\n  ('{re.escape(lang)}'|{re.escape(lang)}):\s*\{{"
        m_lang = re.search(lang_pattern, content)
        if not m_lang:
            print(f"Could not find lang: {lang}")
            continue
        
        lang_start = m_lang.start()
        
        # 1. nav の中の demo: '...' の直後に faq を挿入
        # lang_start から次の lang まで、または次の nav を探す
        nav_pattern = r"(nav:\s*\{[\s\S]*?demo:\s*'[^']*',)"
        # lang_start 以降で検索
        m_nav = re.search(nav_pattern, content[lang_start:])
        if m_nav:
            target_nav = m_nav.group(1)
            repl_nav = f"{target_nav}\n      faq: '{data['nav_faq']}',"
            content = content[:lang_start] + content[lang_start:].replace(target_nav, repl_nav, 1)

        # 2. installation オブジェクトの終了位置を正確に括弧カウントで探す
        # 更新後の content で再度 lang_start を取得
        m_lang = re.search(lang_pattern, content)
        lang_start = m_lang.start()
        
        m_inst = re.search(r"installation:\s*\{", content[lang_start:])
        if not m_inst:
            print(f"Could not find installation for {lang}")
            continue

        inst_start_in_slice = m_inst.start()
        inst_open_brace_idx = lang_start + inst_start_in_slice + len(m_inst.group(0)) - 1
        
        # 波括弧のネストを数えて installation の閉じ括弧を見つける
        brace_count = 1
        curr_idx = inst_open_brace_idx + 1
        while curr_idx < len(content) and brace_count > 0:
            char = content[curr_idx]
            if char == '{':
                brace_count += 1
            elif char == '}':
                brace_count -= 1
            curr_idx += 1
            
        inst_end_idx = curr_idx  # 閉じ '}' の直後
        # 後ろにカンマがあればカンマも含める
        if curr_idx < len(content) and content[curr_idx] == ',':
            inst_end_idx += 1

        # FAQ オブジェクトの文字列生成
        faq_obj = data['faq']
        items_js = "      items: [\n"
        for item in faq_obj['items']:
            safe_q = item['q'].replace("'", "\\'")
            safe_a = item['a'].replace("'", "\\'")
            has_link_str = ",\n          hasDemoLink: true" if item.get('hasDemoLink') else ""
            items_js += f"        {{\n          q: '{safe_q}',\n          a: '{safe_a}'{has_link_str}\n        }},\n"
        items_js += "      ],"

        safe_tag = faq_obj['tag'].replace("'", "\\'")
        safe_title = faq_obj['title'].replace("'", "\\'")
        safe_subtitle = faq_obj['subtitle'].replace("'", "\\'")
        safe_btn = faq_obj['tryDemoBtn'].replace("'", "\\'")

        faq_js = f"""\n    faq: {{
      tag: '{safe_tag}',
      title: '{safe_title}',
      subtitle: '{safe_subtitle}',
      tryDemoBtn: '{safe_btn}',
{items_js}
    }},"""

        # installation の直後に挿入
        content = content[:inst_end_idx] + faq_js + content[inst_end_idx:]

    with open(file_path, "w", encoding="utf-8") as f:
        f.write(content)
    print("Fixed and injected accurately!")

if __name__ == "__main__":
    fix_and_inject()
