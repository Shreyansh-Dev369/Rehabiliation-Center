import json
import os
import re

with open('route_mapping.json', 'r', encoding='utf-8') as f:
    routes = json.load(f)

def to_js_str(s):
    # Safe JSON string dump
    return json.dumps(s, ensure_ascii=False)

def to_js_arr(arr):
    return "[" + ", ".join([json.dumps(x, ensure_ascii=False) for x in arr]) + "]"

for r in routes:
    file_path = r['page_file']
    rel_path = file_path.replace('c:\\Users\\LENOVO\\Downloads\\Rehabiliation-Center-main\\Rehabiliation-Center-main\\', '')
    title = r['title']
    desc = r['desc']
    og_title = r['og_title']
    og_desc = r['og_desc']
    keywords = r['keywords']
    url = r['url']

    with open(file_path, 'r', encoding='utf-8') as pf:
        content = pf.read()

    # Determine object variable name in file: service, location, or pillar
    var_name = 'service'
    if 'location.' in content:
        var_name = 'location'
    elif 'pillar.' in content:
        var_name = 'pillar'

    # Special handling for app/page.tsx, app/nasha-mukti-kendra-delhi-ncr/page.tsx, app/rehab-centre-noida/page.tsx
    if rel_path == 'app\\page.tsx':
        new_block = f"""export const metadata: Metadata = {{
  title: {to_js_str(title)},
  description: {to_js_str(desc)},
  keywords: {to_js_arr(keywords)},
  alternates: {{ canonical: 'https://simranshrirehab.com' }},
  openGraph: {{
    title: {to_js_str(og_title)},
    description: {to_js_str(og_desc)},
    url: 'https://simranshrirehab.com',
  }},
}};"""
    elif rel_path == 'app\\nasha-mukti-kendra-delhi-ncr\\page.tsx':
        new_block = f"""const PAGE_URL = '/nasha-mukti-kendra-delhi-ncr';
const PAGE_TITLE = {to_js_str(title)};
const PAGE_DESCRIPTION = {to_js_str(desc)};

export const metadata: Metadata = {{
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: {to_js_arr(keywords)},
  alternates: {{ canonical: `${{SITE.url}}${{PAGE_URL}}` }},
  openGraph: {{
    title: {to_js_str(og_title)},
    description: {to_js_str(og_desc)},
    url: `${{SITE.url}}${{PAGE_URL}}`,
    type: 'website',
    images: [{{ url: '/simranshri/Entrance.png', alt: 'SimranShri nasha mukti kendra in Noida serving Delhi NCR' }}],
  }},
}};"""
    elif rel_path == 'app\\rehab-centre-noida\\page.tsx':
        new_block = f"""const PAGE_URL = '/rehab-centre-noida';
const PAGE_TITLE = {to_js_str(title)};
const PAGE_DESCRIPTION = {to_js_str(desc)};

export const metadata: Metadata = {{
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: {to_js_arr(keywords)},
  alternates: {{ canonical: `${{SITE.url}}${{PAGE_URL}}` }},
  openGraph: {{
    title: {to_js_str(og_title)},
    description: {to_js_str(og_desc)},
    url: `${{SITE.url}}${{PAGE_URL}}`,
  }},
}};"""
    elif var_name == 'pillar':
        new_block = f"""export const metadata: Metadata = {{
  title: {to_js_str(title)},
  description: {to_js_str(desc)},
  keywords: {to_js_arr(keywords)},
  alternates: {{ canonical: `${{SITE.url}}/${{pillar.slug}}` }},
  openGraph: {{
    title: {to_js_str(og_title)},
    description: {to_js_str(og_desc)},
    url: `${{SITE.url}}/${{pillar.slug}}`,
    type: 'article',
    images: [{{ url: pillar.hero.image, alt: pillar.hero.imageAlt }}],
  }},
  twitter: {{
    card: 'summary_large_image',
    title: {to_js_str(og_title)},
    description: {to_js_str(og_desc)},
    images: [pillar.hero.image],
  }},
}};"""
    else: # service or location
        new_block = f"""export const metadata: Metadata = {{
  title: {to_js_str(title)},
  description: {to_js_str(desc)},
  keywords: {to_js_arr(keywords)},
  alternates: {{ canonical: `${{SITE.url}}/${{var_name}}.slug}}` }},
  openGraph: {{
    title: {to_js_str(og_title)},
    description: {to_js_str(og_desc)},
    url: `${{SITE.url}}/${{var_name}}.slug}}`,
  }},
}};"""

    # Locate start of export const metadata or const PAGE_TITLE in nasha/rehab-noida
    if rel_path == 'app\\nasha-mukti-kendra-delhi-ncr\\page.tsx' or rel_path == 'app\\rehab-centre-noida\\page.tsx':
        start_idx = content.find("const PAGE_URL = '/")
    else:
        start_idx = content.find("export const metadata")

    if start_idx == -1:
        print(f"ERROR: Could not find metadata start in {rel_path}")
        continue

    # Find end of metadata export block
    end_idx = content.find("export default function", start_idx)
    if end_idx == -1:
        end_idx = content.find("export default async function", start_idx)
    if end_idx == -1:
        # Look for closing brace after start_idx
        b_count = 0
        in_b = False
        for i in range(start_idx, len(content)):
            if content[i] == '{':
                b_count += 1
                in_b = True
            elif content[i] == '}':
                b_count -= 1
                if in_b and b_count == 0:
                    end_idx = i + 1
                    if i + 1 < len(content) and content[i+1] == ';':
                        end_idx = i + 2
                    break

    if end_idx == -1:
        print(f"ERROR: Could not find metadata end in {rel_path}")
        continue

    # Get whitespace between metadata block and default export
    old_slice = content[start_idx:end_idx]
    
    # Perform replacement
    new_content = content[:start_idx] + new_block + "\n\n" + content[end_idx:].lstrip()

    with open(file_path, 'w', encoding='utf-8') as pf:
        pf.write(new_content)

    print(f"Updated {rel_path}")

print("Applied precise metadata updates.")
