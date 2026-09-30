import json
import os

with open('route_mapping.json', 'r', encoding='utf-8') as f:
    routes = json.load(f)

def to_js_str(s):
    return json.dumps(s, ensure_ascii=False)

def to_js_arr(arr):
    return "[" + ", ".join([json.dumps(x, ensure_ascii=False) for x in arr]) + "]"

for r in routes:
    file_path = r['page_file']
    norm_rel = file_path.replace('\\', '/').lower()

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

    if norm_rel.endswith('/app/page.tsx'):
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
        start_idx = content.find("export const metadata")
        b_count = 0
        in_b = False
        end_idx = -1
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
        new_content = content[:start_idx] + new_block + content[end_idx:]

    elif norm_rel.endswith('/app/nasha-mukti-kendra-delhi-ncr/page.tsx'):
        start_idx = content.find("const PAGE_TITLE =")
        end_meta = content.find("const breadcrumbs =")
        new_block = f"""const PAGE_TITLE = {to_js_str(title)};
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
}};

"""
        new_content = content[:start_idx] + new_block + content[end_meta:]

    elif norm_rel.endswith('/app/rehab-centre-noida/page.tsx'):
        start_idx = content.find("const PAGE_TITLE =")
        end_meta = content.find("const localAreas =")
        new_block = f"""const PAGE_TITLE = {to_js_str(title)};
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
}};

"""
        new_content = content[:start_idx] + new_block + content[end_meta:]

    else:
        if var_name == 'pillar':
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
  alternates: {{ canonical: `${{SITE.url}}/${{{var_name}.slug}}` }},
  openGraph: {{
    title: {to_js_str(og_title)},
    description: {to_js_str(og_desc)},
    url: `${{SITE.url}}/${{{var_name}.slug}}`,
  }},
}};"""

        start_idx = content.find("export const metadata")
        if start_idx == -1:
            print(f"ERROR: Could not find export const metadata in {file_path}")
            continue

        b_count = 0
        in_b = False
        end_idx = -1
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
            print(f"ERROR: Could not find metadata end in {file_path}")
            continue

        new_content = content[:start_idx] + new_block + content[end_idx:]

    with open(file_path, 'w', encoding='utf-8') as pf:
        pf.write(new_content)

    print(f"Updated {norm_rel}")

print("Applied metadata v4 script.")
