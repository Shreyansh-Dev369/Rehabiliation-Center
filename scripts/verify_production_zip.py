import zipfile
import json
import os

with open('route_mapping.json', 'r', encoding='utf-8') as f:
    routes = json.load(f)

zip_name = 'simranshri-production.zip'

with zipfile.ZipFile(zip_name, 'r') as z:
    all_names = z.namelist()
    name_set = set(all_names)
    
    print(f"=== ZIP ARCHIVE READ-ONLY AUDIT ===")
    print(f"Zip Path: {os.path.abspath(zip_name)}")
    print(f"Total File Count in ZIP: {len(all_names)}")

    # 1. Verify zero audit/development artifacts are present
    forbidden_terms = [
        '.git/', 'node_modules/', '.next/', 'scripts/', '__pycache__/',
        'excel_dump.json', 'excel_urls.json', 'route_mapping.json',
        'all_32_meta_blocks.txt', 'implementation_plan.md', 'walkthrough.md'
    ]
    
    found_forbidden = []
    for name in all_names:
        norm_name = name.replace('\\', '/')
        for term in forbidden_terms:
            if term.endswith('/'):
                if norm_name.startswith(term) or f"/{term}" in norm_name:
                    found_forbidden.append(name)
            else:
                if norm_name == term or norm_name.endswith(f"/{term}"):
                    found_forbidden.append(name)
    
    print(f"\nForbidden Artifacts Count in ZIP: {len(found_forbidden)}")
    if found_forbidden:
        print("  FAIL: Found forbidden files:", found_forbidden)
    else:
        print("  PASS: Zero forbidden audit/development artifacts found in ZIP.")

    # 2. Verify contact.php presence and byte-for-byte exactness
    contact_php_path = 'public/contact.php'
    has_contact_php = contact_php_path in name_set
    print(f"\nPresence of public/contact.php in ZIP: {has_contact_php}")
    if has_contact_php:
        zip_contact_bytes = z.read(contact_php_path)
        with open(contact_php_path, 'rb') as cf:
            local_contact_bytes = cf.read()
        contact_matches = (zip_contact_bytes == local_contact_bytes)
        print(f"  public/contact.php Byte-for-Byte Exact Match with Local File: {contact_matches}")
    else:
        print("  FAIL: public/contact.php missing from ZIP!")

    # 3. Verify all 32 targeted page.tsx files in ZIP contain updated metadata
    meta_verified_count = 0
    meta_failed = []

    for r in routes:
        raw_url = r['url']
        expected_title = r['title']
        expected_desc = r['desc']
        
        rel_page = os.path.relpath(r['page_file'], os.getcwd()).replace('\\', '/')

        if rel_page not in name_set:
            meta_failed.append((rel_page, "File missing from ZIP"))
            continue

        file_bytes = z.read(rel_page)
        file_text = file_bytes.decode('utf-8')

        # Check expected title and description in ZIP file content
        has_title = expected_title in file_text
        has_desc = expected_desc in file_text

        if has_title and has_desc:
            meta_verified_count += 1
        else:
            meta_failed.append((rel_page, f"Title match: {has_title}, Desc match: {has_desc}"))

    print(f"\nVerified 32 SEO Pages inside ZIP: {meta_verified_count} / {len(routes)}")
    if meta_failed:
        print("  FAIL: Unverified page metadata inside ZIP:", meta_failed)
    else:
        print("  PASS: All 32 page.tsx files inside ZIP contain verified current SEO metadata.")
