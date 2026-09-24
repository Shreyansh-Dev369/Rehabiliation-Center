import json
import os
from urllib.parse import urlparse

with open('excel_urls.json', 'r', encoding='utf-8') as f:
    excel_urls = json.load(f)

app_dir = os.path.join(os.getcwd(), 'app')

results = []
unmatched = []

for idx, entry in enumerate(excel_urls, start=1):
    raw_url = entry['url']
    parsed = urlparse(raw_url)
    path = parsed.path
    if not path.endswith('/'):
        path = path + '/'
    
    # Path without leading/trailing slashes for directory matching
    clean_path = path.strip('/')
    
    if clean_path == '':
        page_file = os.path.join(app_dir, 'page.tsx')
    else:
        page_file = os.path.join(app_dir, clean_path, 'page.tsx')
        if not os.path.exists(page_file):
            page_file = os.path.join(app_dir, clean_path, 'page.js')
            if not os.path.exists(page_file):
                page_file = os.path.join(app_dir, clean_path, 'page.jsx')
    
    exists = os.path.exists(page_file)
    res = {
        'index': idx,
        'row': entry['row'],
        'url': raw_url,
        'path': path,
        'page_file': page_file,
        'exists': exists,
        'title': entry['title'],
        'desc': entry['desc'],
        'og_title': entry['og_title'],
        'og_desc': entry['og_desc'],
        'keywords': entry['keywords']
    }
    results.append(res)
    if not exists:
        unmatched.append(res)

print(f"Total Excel URLs: {len(results)}")
print(f"Matched routes: {len(results) - len(unmatched)}")
print(f"Unmatched routes: {len(unmatched)}")

if unmatched:
    print("\nUNMATCHED URLS:")
    for u in unmatched:
        print(f"  [{u['index']}] Row {u['row']}: {u['url']} -> {u['page_file']}")

with open('route_mapping.json', 'w', encoding='utf-8') as f:
    json.dump(results, f, indent=2, ensure_ascii=False)
