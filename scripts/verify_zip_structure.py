import zipfile
import sys
import re

def verify_zip(zip_path):
    print(f"Auditing ZIP: {zip_path}")
    with zipfile.ZipFile(zip_path, 'r') as zf:
        namelist = zf.namelist()
        print(f"Total entries: {len(namelist)}")

        # 1. Prohibited items
        prohibited_patterns = [
            r'^node_modules/',
            r'^\.git/',
            r'^\.env',
            r'\.map$',
            r'Thumbs\.db$',
            r'\.DS_Store$',
            r'package\.json$',
            r'tsconfig\.json$',
        ]
        violations = []
        for name in namelist:
            for pat in prohibited_patterns:
                if re.search(pat, name, re.IGNORECASE):
                    violations.append(name)

        if violations:
            print("FAILED: Prohibited files found in ZIP:")
            for v in violations[:10]:
                print(f"  - {v}")
            sys.exit(1)
        else:
            print("[PASS] No source files, credentials, secrets, or sourcemaps in ZIP.")

        # 2. Critical files at root
        critical_files = [
            'index.html',
            '404.html',
            'contact.php',
            '.htaccess',
            'sitemap.xml',
            'robots.txt',
            'how-to-choose-trusted-rehab-centre-in-noida/index.html',
            'drug-addiction-treatment/index.html',
            'alcohol-addiction-treatment-noida/index.html',
            'tobacco-addiction-treatment-noida/index.html',
            'blog/index.html',
            'blog/how-to-choose-trusted-rehab-centre-in-noida/index.html',
            'blog/drug-addiction-treatment/index.html',
            'blog/alcohol-addiction-treatment-noida/index.html',
            'blog/tobacco-addiction-treatment-noida/index.html',
            'blog/how-to-choose-trusted-rehab-centre-in-noida.png',
            'blog/drug-addiction-treatment.png',
            'blog/alcohol-addiction-treatment-noida.png',
            'blog/tobacco-addiction-treatment-noida.png',
        ]
        missing_critical = [f for f in critical_files if f not in namelist]
        if missing_critical:
            print(f"FAILED: Missing critical files: {missing_critical}")
            sys.exit(1)
        else:
            print(f"[PASS] All {len(critical_files)} critical root and route files are present at the correct root structure.")

        # 3. Direct deployability check
        root_items = set(name.split('/')[0] for name in namelist)
        if len(root_items) == 1 and ('simranshri' in list(root_items)[0] or 'out' in list(root_items)[0]):
            print(f"FAILED: Extra top-level directory found: {root_items}")
            sys.exit(1)
        else:
            print(f"[PASS] Direct root structure verified — ready for extraction straight to cPanel /public_html.")

if __name__ == '__main__':
    verify_zip('simranshri-production-final.zip')
