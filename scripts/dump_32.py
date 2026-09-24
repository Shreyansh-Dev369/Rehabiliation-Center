import json

with open('excel_urls.json', 'r', encoding='utf-8') as f:
    entries = json.load(f)

print(f"Total entries: {len(entries)}")
for i, e in enumerate(entries, 1):
    print(f"Entry #{i:02d} | Row {e['row']:02d} | URL: {e['url']}")
    print(f"  Title:    {repr(e['title'])}")
    print(f"  Desc:     {repr(e['desc'])}")
    print(f"  OG Title: {repr(e['og_title'])}")
    print(f"  OG Desc:  {repr(e['og_desc'])}")
    print(f"  Keywords: {e['keywords']}")
    print()
