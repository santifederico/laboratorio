import os
import glob
import re

base_dir = r"c:\Users\sfede\Desktop\Sitio web"
pages_dir = os.path.join(base_dir, "pages")

html_files = [os.path.join(base_dir, "index.html")] + glob.glob(os.path.join(pages_dir, "*.html"))

button_nav_old = r"""<button id="lang-toggle" class="font-f1 font-bold text-cr2 text-xs md:text-sm px-2 py-1 rounded border border-cr2/50 hover:bg-cr2 hover:text-cr6 transition-all md:order-2 ml-auto md:ml-0 mr-4 md:mr-0 z-50">
                    ENG
                </button>"""

button_header_old = r"""<button id="lang-toggle" class="font-f1 font-bold text-cr5 text-xs md:text-sm px-2 py-1 rounded border border-cr5/50 hover:bg-cr5 hover:text-cr2 transition-all z-50 mr-4">
                ENG
            </button>"""

button_nav_new = """<div id="lang-toggle-container" class="flex items-center gap-1 font-f1 font-bold text-cr2 text-xs md:text-sm px-2 py-1 rounded border border-cr2/50 transition-all md:order-2 ml-auto md:ml-0 mr-4 md:mr-0 z-50">
                    <button id="btn-esp" class="transition-opacity hover:opacity-100">ESP</button>
                    <span class="opacity-50">|</span>
                    <button id="btn-eng" class="transition-opacity opacity-50 hover:opacity-100">ENG</button>
                </div>"""

button_header_new = """<div id="lang-toggle-container" class="flex items-center gap-1 font-f1 font-bold text-cr5 text-xs md:text-sm px-2 py-1 rounded border border-cr5/50 transition-all z-50 mr-4">
                <button id="btn-esp" class="transition-opacity hover:opacity-100">ESP</button>
                <span class="opacity-50">|</span>
                <button id="btn-eng" class="transition-opacity opacity-50 hover:opacity-100">ENG</button>
            </div>"""

for file_path in html_files:
    with open(file_path, "r", encoding="utf-8") as f:
        content = f.read()

    modified = False

    if button_nav_old in content:
        content = content.replace(button_nav_old, button_nav_new)
        modified = True
        
    if button_header_old in content:
        content = content.replace(button_header_old, button_header_new)
        modified = True
        
    if modified:
        with open(file_path, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Updated buttons in {os.path.basename(file_path)}")

print("Done.")
