import os
import zipfile
import sys

def package_production_zip():
    out_dir = os.path.abspath('out')
    zip_filename = 'simranshri-production-final.zip'
    zip_filepath = os.path.abspath(zip_filename)

    if not os.path.exists(out_dir):
        print(f"Error: {out_dir} does not exist. Run 'npm run build' first.")
        sys.exit(1)

    print(f"Creating clean production ZIP from: {out_dir}")
    print(f"Target ZIP: {zip_filepath}")

    excluded_extensions = {'.map'}
    excluded_files = {'Thumbs.db', '.DS_Store'}

    file_count = 0
    total_uncompressed_bytes = 0

    with zipfile.ZipFile(zip_filepath, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=9) as zipf:
        for root, dirs, files in os.walk(out_dir):
            for file in files:
                file_ext = os.path.splitext(file)[1].lower()
                if file_ext in excluded_extensions or file in excluded_files:
                    continue

                full_path = os.path.join(root, file)
                rel_path = os.path.relpath(full_path, out_dir).replace('\\', '/')

                zipf.write(full_path, arcname=rel_path)
                file_count += 1
                total_uncompressed_bytes += os.path.getsize(full_path)

    zip_size = os.path.getsize(zip_filepath)
    print(f"\nZIP Created Successfully!")
    print(f"Total Files in ZIP: {file_count}")
    print(f"Uncompressed Size: {total_uncompressed_bytes / (1024*1024):.2f} MB")
    print(f"Compressed ZIP Size: {zip_size / (1024*1024):.2f} MB ({zip_size} bytes)")
    print(f"ZIP Path: {zip_filepath}")

    # Verify root contents
    print("\n--- Verifying ZIP root structure ---")
    with zipfile.ZipFile(zip_filepath, 'r') as verify_zip:
        namelist = verify_zip.namelist()
        root_items = set()
        for name in namelist:
            parts = name.split('/')
            root_items.add(parts[0])

        critical_root_files = [
            'index.html',
            '_next',
            'contact.php',
            '.htaccess',
            'robots.txt',
            'sitemap.xml',
            'how-to-choose-trusted-rehab-centre-in-noida',
            'drug-addiction-treatment',
            'alcohol-addiction-treatment-noida',
            'tobacco-addiction-treatment-noida',
            'blog',
        ]
        for crit in critical_root_files:
            found = crit in root_items or any(n.startswith(crit + '/') for n in namelist) or crit in namelist
            status = '[OK]' if found else '[MISSING]'
            print(f"  {status} {crit}")

if __name__ == '__main__':
    package_production_zip()
