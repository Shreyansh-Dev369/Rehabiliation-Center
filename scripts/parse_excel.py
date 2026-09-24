import json

with open('excel_dump.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

for sheet_name, rows in data.items():
    url_entries = []
    current = None
    for r in rows:
        row_num = r['row']
        cols = r['cols']
        if row_num == 1:
            continue
        url = cols.get('A', '').strip()
        keyword = cols.get('B', '').strip()
        title = cols.get('C', '').strip()
        desc = cols.get('D', '').strip()
        og_title = cols.get('E', '').strip()
        og_desc = cols.get('F', '').strip()

        if url:
            if current:
                url_entries.append(current)
            current = {
                'row': row_num,
                'url': url,
                'title': title,
                'desc': desc,
                'og_title': og_title,
                'og_desc': og_desc,
                'keywords': [keyword] if keyword else []
            }
        elif current:
            if keyword:
                current['keywords'].append(keyword)

    if current:
        url_entries.append(current)

    for idx, e in enumerate(url_entries, start=1):
        print(f"[{idx:02d}] Row {e['row']:02d} | URL: {e['url']}")
        print(f"     Keywords ({len(e['keywords'])}): {', '.join(e['keywords'])}")
        print(f"     Title: {e['title']}")
        print(f"     Desc: {e['desc']}")
        print(f"     OG Title: {e['og_title']}")
        print(f"     OG Desc: {e['og_desc']}")
        print("-" * 80)
