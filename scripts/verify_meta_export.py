import json

with open('route_mapping.json', 'r', encoding='utf-8') as f:
    routes = json.load(f)

for r in routes:
    file_path = r['page_file']
    rel_path = file_path.replace('c:\\Users\\LENOVO\\Downloads\\Rehabiliation-Center-main\\Rehabiliation-Center-main\\', '')
    with open(file_path, 'r', encoding='utf-8') as pf:
        content = pf.read()
    
    if 'export const metadata' not in content:
        print(f"WARNING: {rel_path} does NOT have 'export const metadata'")

print("Verification complete.")
