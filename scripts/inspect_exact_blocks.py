import json

with open('route_mapping.json', 'r', encoding='utf-8') as f:
    routes = json.load(f)

for r in routes:
    file_path = r['page_file']
    rel_path = file_path.replace('c:\\Users\\LENOVO\\Downloads\\Rehabiliation-Center-main\\Rehabiliation-Center-main\\', '')
    with open(file_path, 'r', encoding='utf-8') as pf:
        content = pf.read()
    
    start_idx = content.find('export const metadata')
    # Find matching closing brace
    brace_count = 0
    in_block = False
    end_idx = -1
    for i in range(start_idx, len(content)):
        if content[i] == '{':
            brace_count += 1
            in_block = True
        elif content[i] == '}':
            brace_count -= 1
            if in_block and brace_count == 0:
                if i + 1 < len(content) and content[i+1] == ';':
                    end_idx = i + 2
                else:
                    end_idx = i + 1
                break
    
    block = content[start_idx:end_idx]
    print(f"[{r['index']:02d}] {rel_path}:")
    print(block)
    print("=" * 60)
