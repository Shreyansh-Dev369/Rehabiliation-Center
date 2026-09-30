import json

with open('route_mapping.json', 'r', encoding='utf-8') as f:
    routes = json.load(f)

with open('all_32_meta_blocks.txt', 'w', encoding='utf-8') as out:
    for r in routes:
        file_path = r['page_file']
        rel_path = file_path.replace('c:\\Users\\LENOVO\\Downloads\\Rehabiliation-Center-main\\Rehabiliation-Center-main\\', '')
        with open(file_path, 'r', encoding='utf-8') as pf:
            content = pf.read()
        
        start_idx = content.find('export const metadata')
        if start_idx == -1:
            start_idx = content.find('export async function generateMetadata')
        
        end_idx = content.find('};', start_idx)
        if end_idx != -1:
            block = content[start_idx:end_idx+2]
        else:
            block = content[start_idx:start_idx+300]
        
        out.write(f"=== [{r['index']:02d}] Row {r['row']:02d}: {rel_path} ===\n")
        out.write(block + "\n\n")

print("Saved all 32 metadata blocks to all_32_meta_blocks.txt")
