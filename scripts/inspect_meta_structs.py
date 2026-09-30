import json
import os

with open('route_mapping.json', 'r', encoding='utf-8') as f:
    routes = json.load(f)

for r in routes:
    file_path = r['page_file']
    rel_path = file_path.replace('c:\\Users\\LENOVO\\Downloads\\Rehabiliation-Center-main\\Rehabiliation-Center-main\\', '')
    with open(file_path, 'r', encoding='utf-8') as pf:
        lines = pf.readlines()
    
    meta_lines = []
    recording = False
    brace_count = 0
    for line in lines:
        if 'export const metadata' in line or 'export async function generateMetadata' in line:
            recording = True
        if recording:
            meta_lines.append(line)
            brace_count += line.count('{') - line.count('}')
            if brace_count == 0 and len(meta_lines) > 1:
                recording = False
                break
    
    print(f"[{r['index']:02d}] {rel_path}:")
    print(''.join(meta_lines[:15]))
    print("=" * 60)
