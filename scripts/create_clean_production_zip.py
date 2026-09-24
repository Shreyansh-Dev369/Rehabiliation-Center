import zipfile
import os

zip_name = 'simranshri-production.zip'

# Excluded top-level or relative directory names
exclude_dirs = {'.git', 'node_modules', '.next', 'scripts', '__pycache__', '.kilo', '.gemini'}

# Excluded specific filenames or patterns
exclude_files = {
    'simranshri-production.zip',
    'excel_dump.json',
    'excel_urls.json',
    'route_mapping.json',
    'all_32_meta_blocks.txt',
    'implementation_plan.md',
    'walkthrough.md',
    'Keywords Sheet _ Simranshri Rehabilitation Centre (1).xlsx',
    'simranshrirehab-seo-audit.xlsx',
}

def is_excluded(rel_path):
    parts = rel_path.replace('\\', '/').split('/')
    # Check directory exclusion
    for p in parts[:-1]:
        if p in exclude_dirs:
            return True
    
    filename = parts[-1]
    if filename in exclude_files:
        return True
    
    # Check for temporary script files
    if any(k in filename for k in ['apply_metadata', 'parse_excel', 'inspect_meta', 'verify_meta', 'dump_32', 'print_routes', 'map_routes', 'preview_updates']):
        return True
        
    return False

added_files = []
with zipfile.ZipFile(zip_name, 'w', zipfile.ZIP_DEFLATED) as z:
    for root, dirs, files in os.walk('.'):
        # Filter directories in-place
        dirs[:] = [d for d in dirs if d not in exclude_dirs]
        for f in files:
            file_path = os.path.join(root, f)
            rel_path = os.path.relpath(file_path, '.').replace('\\', '/')
            if is_excluded(rel_path):
                continue
            z.write(file_path, rel_path)
            added_files.append(rel_path)

print(f"Successfully generated {zip_name}")
print(f"Total files in archive: {len(added_files)}")
print(f"Archive size: {os.path.getsize(zip_name)} bytes")
