import os
import glob
from bs4 import BeautifulSoup

base_dir = r"c:\Users\sfede\Desktop\Sitio web"
pages_dir = os.path.join(base_dir, "pages")
html_files = [os.path.join(base_dir, "index.html")] + glob.glob(os.path.join(pages_dir, "*.html"))

for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # The li tag was created like:
    # <li class="flex justify-center md:block mt-4 md:mt-0">
    # We want to change it to:
    # <li class="flex justify-start md:block mt-4 md:mt-0 ml-3 md:ml-0">
    old_li = 'class="flex justify-center md:block mt-4 md:mt-0"'
    new_li = 'class="flex justify-start md:block mt-4 md:mt-0 ml-3 md:ml-0"'
    
    if old_li in content:
        content = content.replace(old_li, new_li)
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated align in {os.path.basename(filepath)}")

print("Done.")
