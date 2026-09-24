import json
import re
import os

with open('route_mapping.json', 'r', encoding='utf-8') as f:
    routes = json.load(f)

# Helper to format JSON/string literals safely for TypeScript code
def to_ts_str(s):
    # Use json.dumps to handle quotes, newlines, unicode safely
    return json.dumps(s, ensure_ascii=False)

def to_ts_array(arr):
    items = [json.dumps(x, ensure_ascii=False) for x in arr]
    return "[" + ", ".join(items) + "]"

modified_files = []

for r in routes:
    file_path = r['page_file']
    title = r['title']
    desc = r['desc']
    og_title = r['og_title']
    og_desc = r['og_desc']
    keywords = r['keywords']
    url = r['url']
    path = r['path']

    with open(file_path, 'r', encoding='utf-8') as pf:
        content = pf.read()

    # Locate export const metadata: Metadata = { ... };
    pattern = r'export const metadata(?:\s*:\s*Metadata)?\s*=\s*\{'
    match = re.search(pattern, content)
    if not match:
        print(f"CRITICAL ERROR: Could not find 'export const metadata' in {file_path}")
        continue

    start_pos = match.start()
    
    # Find matching closing brace
    brace_count = 0
    in_meta = False
    end_pos = -1
    for i in range(start_pos, len(content)):
        c = content[i]
        if c == '{':
            brace_count += 1
            in_meta = True
        elif c == '}':
            brace_count -= 1
            if in_meta and brace_count == 0:
                # Find semicolon if present right after
                if i + 1 < len(content) and content[i+1] == ';':
                    end_pos = i + 2
                else:
                    end_pos = i + 1
                break

    if end_pos == -1:
        print(f"CRITICAL ERROR: Could not find closing brace for metadata in {file_path}")
        continue

    old_meta_block = content[start_pos:end_pos]

    # Extract existing canonical URL line or default to domain + path
    canonical_match = re.search(r'alternates:\s*\{\s*canonical:\s*([^}\n]+)\}', old_meta_block)
    if canonical_match:
        canonical_val = canonical_match.group(1).strip()
    else:
        canonical_val = to_ts_str(url)

    # Extract openGraph extra fields (url, type, images) if present
    og_type_match = re.search(r"type:\s*['\"]([^'\"]+)['\"]", old_meta_block)
    og_type = og_type_match.group(1) if og_type_match else None

    og_url_match = re.search(r"url:\s*(`[^`]+`|'[^']+'|\"[^\"]+\")", old_meta_block)
    og_url = og_url_match.group(1) if og_url_match else None

    # Construct new metadata block
    new_meta_lines = ["export const metadata: Metadata = {"]
    new_meta_lines.append(f"  title: {to_ts_str(title)},")
    new_meta_lines.append(f"  description: {to_ts_str(desc)},")
    if keywords:
        new_meta_lines.append(f"  keywords: {to_ts_array(keywords)},")
    new_meta_lines.append(f"  alternates: {{ canonical: {canonical_val} }},")
    
    # openGraph block
    new_meta_lines.append("  openGraph: {")
    new_meta_lines.append(f"    title: {to_ts_str(og_title)},")
    new_meta_lines.append(f"    description: {to_ts_str(og_desc)},")
    if og_url:
        new_meta_lines.append(f"    url: {og_url},")
    else:
        new_meta_lines.append(f"    url: {to_ts_str(url)},")
    if og_type:
        new_meta_lines.append(f"    type: {to_ts_str(og_type)},")
    new_meta_lines.append("  },")

    # preserve twitter card if present
    if 'twitter:' in old_meta_block:
        new_meta_lines.append("  twitter: {")
        new_meta_lines.append("    card: 'summary_large_image',")
        new_meta_lines.append(f"    title: {to_ts_str(og_title)},")
        new_meta_lines.append(f"    description: {to_ts_str(og_desc)},")
        new_meta_lines.append("  },")

    new_meta_lines.append("};")

    new_meta_block = "\n".join(new_meta_lines)

    new_content = content[:start_pos] + new_meta_block + content[end_pos:]

    with open(file_path, 'w', encoding='utf-8') as pf:
        pf.write(new_content)
    
    modified_files.append(file_path)
    print(f"Updated metadata in: {file_path}")

print(f"\nSuccessfully modified {len(modified_files)} files!")
