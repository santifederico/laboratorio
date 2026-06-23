import os
import glob
from bs4 import BeautifulSoup

base_dir = r"c:\Users\sfede\Desktop\Sitio web"
pages_dir = os.path.join(base_dir, "pages")
html_files = [os.path.join(base_dir, "index.html")] + glob.glob(os.path.join(pages_dir, "*.html"))

new_btn_html_cr2 = """
<div id="lang-toggle-container" class="flex items-center gap-1 font-f1 font-bold text-cr2 text-xs md:text-sm px-2 py-1 rounded border border-cr2/50 transition-all md:order-2 ml-auto md:ml-0 mr-4 md:mr-0 z-50">
    <button id="btn-esp" class="transition-opacity hover:opacity-100">ESP</button>
    <span class="opacity-50">|</span>
    <button id="btn-eng" class="transition-opacity opacity-50 hover:opacity-100">ENG</button>
    <span class="opacity-50">|</span>
    <button id="btn-por" class="transition-opacity opacity-50 hover:opacity-100">POR</button>
</div>
"""

new_btn_html_cr5 = """
<div id="lang-toggle-container" class="flex items-center gap-1 font-f1 font-bold text-cr5 text-xs md:text-sm px-2 py-1 rounded border border-cr5/50 transition-all z-50 mr-4">
    <button id="btn-esp" class="transition-opacity hover:opacity-100">ESP</button>
    <span class="opacity-50">|</span>
    <button id="btn-eng" class="transition-opacity opacity-50 hover:opacity-100">ENG</button>
    <span class="opacity-50">|</span>
    <button id="btn-por" class="transition-opacity opacity-50 hover:opacity-100">POR</button>
</div>
"""

new_btn_cr2_soup = BeautifulSoup(new_btn_html_cr2, 'html.parser').div
new_btn_cr5_soup = BeautifulSoup(new_btn_html_cr5, 'html.parser').div

for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        soup = BeautifulSoup(f.read(), 'html.parser')
        
    btn = soup.find(id='lang-toggle-container')
    if btn:
        classes = btn.get('class', [])
        if 'text-cr2' in classes:
            btn.replace_with(new_btn_cr2_soup.__copy__())
        else:
            btn.replace_with(new_btn_cr5_soup.__copy__())
            
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(str(soup))
        print(f"Updated buttons in {os.path.basename(filepath)}")

print("Done.")
