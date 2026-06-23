import os
import glob
import re

base_dir = r"c:\Users\sfede\Desktop\Sitio web"
pages_dir = os.path.join(base_dir, "pages")

html_files = [os.path.join(base_dir, "index.html")] + glob.glob(os.path.join(pages_dir, "*.html"))

button_nav = """
                <!-- Lang Toggle -->
                <button id="lang-toggle" class="font-f1 font-bold text-cr2 text-xs md:text-sm px-2 py-1 rounded border border-cr2/50 hover:bg-cr2 hover:text-cr6 transition-all md:order-2 ml-auto md:ml-0 mr-4 md:mr-0 z-50">
                    ENG
                </button>
"""

button_header = """
            <!-- Lang Toggle -->
            <button id="lang-toggle" class="font-f1 font-bold text-cr5 text-xs md:text-sm px-2 py-1 rounded border border-cr5/50 hover:bg-cr5 hover:text-cr2 transition-all z-50 mr-4">
                ENG
            </button>
"""

script_tag = """
    <script src="/script/translation.js"></script>
</body>
"""

for file_path in html_files:
    with open(file_path, "r", encoding="utf-8") as f:
        content = f.read()

    modified = False

    # Insert button
    if 'id="lang-toggle"' not in content:
        # Check for standard nav
        if '<button data-collapse-toggle="navbar-default"' in content:
            content = content.replace('<button data-collapse-toggle="navbar-default"', button_nav + '\n                <button data-collapse-toggle="navbar-default"')
            modified = True
        # Check for ide-laboratorio style header
        elif 'onclick="toggleModal(\'helpModal\')"' in content:
            content = content.replace('<button onclick="toggleModal(\'helpModal\')"', button_header + '\n            <button onclick="toggleModal(\'helpModal\')"')
            modified = True

    # Insert script
    if 'translation.js' not in content:
        content = content.replace('</body>', script_tag)
        modified = True
    
    if modified:
        with open(file_path, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Updated {os.path.basename(file_path)}")

print("Done.")
