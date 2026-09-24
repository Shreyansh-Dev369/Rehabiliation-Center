import json
import os

with open('route_mapping.json', 'r', encoding='utf-8') as f:
    routes = json.load(f)

for r in routes:
    file_path = r['page_file']
    rel_path = file_path.replace('c:\\Users\\LENOVO\\Downloads\\Rehabiliation-Center-main\\Rehabiliation-Center-main\\', '')
    with open(file_path, 'r', encoding='utf-8') as pf:
        content = pf.read()
    
    title = r['title']
    desc = r['desc']
    og_title = r['og_title']
    og_desc = r['og_desc']
    keywords = r['keywords']
    
    print(f"Index {r['index']:02d} | Row {r['row']:02d} | File: {rel_path}")
    print(f"  URL: {r['url']}")
    print(f"  Title: {repr(title)}")
    print(f"  Desc:  {repr(desc)}")
    print(f"  OG T:  {repr(og_title)}")
    print(f"  OG D:  {repr(og_desc)}")
    print(f"  Keys:  {keywords}")
    print("-" * 70)
