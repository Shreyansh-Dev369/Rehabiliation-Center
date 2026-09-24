import json
import os

with open('route_mapping.json', 'r', encoding='utf-8') as f:
    routes = json.load(f)

for r in routes:
    file_path = r['page_file']
    rel_path = file_path.replace('c:\\Users\\LENOVO\\Downloads\\Rehabiliation-Center-main\\Rehabiliation-Center-main\\', '')
    with open(file_path, 'r', encoding='utf-8') as pf:
        content = pf.read()
    
    meta_lines = [line.strip() for line in content.splitlines() if 'metadata' in line]
    
    print(f"[{r['index']:02d}] URL: {r['url']}")
    print(f"     File: {rel_path}")
    print(f"     Meta snippet: {meta_lines[:3]}")
    print("-" * 60)
