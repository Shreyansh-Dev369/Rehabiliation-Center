import json

with open('route_mapping.json', 'r', encoding='utf-8') as f:
    routes = json.load(f)

for r in routes:
    idx = r['index']
    row = r['row']
    url = r['url']
    page = r['page_file'].replace('c:\\Users\\LENOVO\\Downloads\\Rehabiliation-Center-main\\Rehabiliation-Center-main\\', '')
    print(f"[{idx:02d}] Row {row:02d} | {url} -> {page}")
