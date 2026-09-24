import json
import os
import re

with open('route_mapping.json', 'r', encoding='utf-8') as f:
    routes = json.load(f)

success_count = 0
fail_count = 0
details = []

for r in routes:
    file_path = r['page_file']
    rel_path = file_path.replace('c:\\Users\\LENOVO\\Downloads\\Rehabiliation-Center-main\\Rehabiliation-Center-main\\', '')
    expected_title = r['title']
    expected_desc = r['desc']
    expected_og_title = r['og_title']
    expected_og_desc = r['og_desc']
    expected_keywords = r['keywords']
    url = r['url']
    row_num = r['row']
    index = r['index']

    with open(file_path, 'r', encoding='utf-8') as pf:
        content = pf.read()

    # Extract title
    title_match = re.search(r'title:\s*(PAGE_TITLE|["\'](.*?)["\'])', content)
    # Check if PAGE_TITLE variable is present
    page_title_match = re.search(r'const PAGE_TITLE = (["\'].*?["\']);', content)
    if page_title_match:
        actual_title = json.loads(page_title_match.group(1))
    else:
        # Look inside metadata block
        meta_start = content.find('export const metadata')
        title_in_meta = re.search(r'title:\s*("(?:[^"\\]|\\.)*"|\'(?:[^\'\\]|\\.)*\')', content[meta_start:])
        actual_title = json.loads(title_in_meta.group(1)) if title_in_meta else ''

    # Extract description
    page_desc_match = re.search(r'const PAGE_DESCRIPTION = (["\'].*?["\']);', content)
    if page_desc_match:
        actual_desc = json.loads(page_desc_match.group(1))
    else:
        meta_start = content.find('export const metadata')
        desc_in_meta = re.search(r'description:\s*("(?:[^"\\]|\\.)*"|\'(?:[^\'\\]|\\.)*\')', content[meta_start:])
        actual_desc = json.loads(desc_in_meta.group(1)) if desc_in_meta else ''

    # Extract OG Title
    og_title_match = re.search(r'openGraph:\s*\{\s*title:\s*("(?:[^"\\]|\\.)*"|\'(?:[^\'\\]|\\.)*\')', content)
    actual_og_title = json.loads(og_title_match.group(1)) if og_title_match else ''

    # Extract OG Description
    og_desc_match = re.search(r'openGraph:\s*\{[^}]*description:\s*("(?:[^"\\]|\\.)*"|\'(?:[^\'\\]|\\.)*\')', content, re.DOTALL)
    actual_og_desc = json.loads(og_desc_match.group(1)) if og_desc_match else ''

    # Extract Keywords
    keywords_match = re.search(r'keywords:\s*(\[[^\]]*\])', content, re.DOTALL)
    if keywords_match:
        actual_keywords = json.loads(keywords_match.group(1))
    else:
        actual_keywords = []

    # Check match
    title_ok = (actual_title == expected_title)
    desc_ok = (actual_desc == expected_desc)
    og_title_ok = (actual_og_title == expected_og_title)
    og_desc_ok = (actual_og_desc == expected_og_desc)
    keywords_ok = (actual_keywords == expected_keywords)

    all_ok = title_ok and desc_ok and og_title_ok and og_desc_ok and keywords_ok

    if all_ok:
        success_count += 1
        status_str = "PASS"
    else:
        fail_count += 1
        status_str = "FAIL"

    info = {
        'index': index,
        'row': row_num,
        'url': url,
        'rel_path': rel_path,
        'status': status_str,
        'title_ok': title_ok,
        'desc_ok': desc_ok,
        'og_title_ok': og_title_ok,
        'og_desc_ok': og_desc_ok,
        'keywords_ok': keywords_ok,
        'actual': {
            'title': actual_title,
            'desc': actual_desc,
            'og_title': actual_og_title,
            'og_desc': actual_og_desc,
            'keywords': actual_keywords
        },
        'expected': {
            'title': expected_title,
            'desc': expected_desc,
            'og_title': expected_og_title,
            'og_desc': expected_og_desc,
            'keywords': expected_keywords
        }
    }
    details.append(info)

print(f"=== SEO METADATA VERIFICATION RESULT ===")
print(f"Total Excel URLs Checked: {len(routes)}")
print(f"Successfully Verified (100% Match): {success_count}")
print(f"Failed Verifications: {fail_count}")

if fail_count > 0:
    print("\nFAILS DETAILS:")
    for d in details:
        if d['status'] == 'FAIL':
            print(f"[{d['index']:02d}] Row {d['row']:02d} | URL: {d['url']}")
            if not d['title_ok']:
                print(f"  Title mismatch:\n    Got: {repr(d['actual']['title'])}\n    Exp: {repr(d['expected']['title'])}")
            if not d['desc_ok']:
                print(f"  Desc mismatch:\n    Got: {repr(d['actual']['desc'])}\n    Exp: {repr(d['expected']['desc'])}")
            if not d['og_title_ok']:
                print(f"  OG Title mismatch:\n    Got: {repr(d['actual']['og_title'])}\n    Exp: {repr(d['expected']['og_title'])}")
            if not d['og_desc_ok']:
                print(f"  OG Desc mismatch:\n    Got: {repr(d['actual']['og_desc'])}\n    Exp: {repr(d['expected']['og_desc'])}")
            if not d['keywords_ok']:
                print(f"  Keywords mismatch:\n    Got: {d['actual']['keywords']}\n    Exp: {d['expected']['keywords']}")
