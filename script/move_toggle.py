import os
import glob
from bs4 import BeautifulSoup

base_dir = r"c:\Users\sfede\Desktop\Sitio web"
pages_dir = os.path.join(base_dir, "pages")
html_files = [os.path.join(base_dir, "index.html")] + glob.glob(os.path.join(pages_dir, "*.html"))

for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        soup = BeautifulSoup(f.read(), 'html.parser')
        
    toggle_container = soup.find(id='lang-toggle-container')
    navbar_div = soup.find(id='navbar-default')
    
    if toggle_container and navbar_div:
        ul = navbar_div.find('ul')
        if ul:
            # Si ya está dentro de un li, saltamos
            if toggle_container.parent.name == 'li':
                continue
                
            # Extraerlo de su lugar actual
            toggle_container.extract()
            
            # Limpiar clases innecesarias del toggle (positioning)
            classes = toggle_container.get('class', [])
            classes_to_remove = ['md:order-2', 'ml-auto', 'md:ml-0', 'mr-4', 'md:mr-0', 'z-50', 'text-xs']
            new_classes = [c for c in classes if c not in classes_to_remove]
            # Add some base padding if not present
            if 'py-1' not in new_classes:
                new_classes.append('py-1')
            
            toggle_container['class'] = new_classes
            
            # Crear li
            li = soup.new_tag('li')
            li['class'] = 'flex justify-center md:block mt-4 md:mt-0'
            
            li.append(toggle_container)
            ul.append(li)
            
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(str(soup))
            print(f"Moved toggle in {os.path.basename(filepath)}")

print("Done.")
