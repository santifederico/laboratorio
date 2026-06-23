import os
import glob
import re
import json
from bs4 import BeautifulSoup
from deep_translator import GoogleTranslator

base_dir = r"c:\Users\sfede\Desktop\Sitio web"
pages_dir = os.path.join(base_dir, "pages")
html_files = [os.path.join(base_dir, "index.html")] + glob.glob(os.path.join(pages_dir, "*.html"))

translator = GoogleTranslator(source='es', target='en')

# Inline tags that can be inside a translatable block
inline_tags = {'b', 'i', 'strong', 'em', 'span', 'br', 'a', 'sup', 'sub'}
block_tags = {'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'section', 'article', 'li', 'button', 'label'}

translations = {"ESP": {}, "ENG": {}}

# Para no repetir traducciones iguales, podemos mapear texto original -> key
text_to_key = {}
key_counter = 1

def is_translatable(tag):
    if tag.name in ['script', 'style', 'canvas', 'svg']:
        return False
    # Si ya tiene data-i18n, saltar (o no, quizás queremos actualizar)
    if tag.has_attr('data-i18n'):
        return False
    
    # Queremos traducir si el tag tiene texto directo o si solo contiene tags inline
    # Primero vemos si tiene algún tag block-level adentro
    for child in tag.find_all(True):
        if child.name not in inline_tags:
            return False
            
    # Chequear si hay texto real (no solo espacios o numeros)
    text = tag.get_text(separator=" ", strip=True)
    if not text or len(text) < 2:
        return False
    
    # Evitar traducir variables sueltas como {{var}} si existieran, aunque esto es HTML puro
    # Check if any child already has data-i18n
    if tag.find(attrs={"data-i18n": True}):
        return False
        
    return True

total_translations = 0

for filepath in html_files:
    file_name = os.path.basename(filepath).replace('.html', '')
    with open(filepath, 'r', encoding='utf-8') as f:
        soup = BeautifulSoup(f.read(), 'html.parser')
    
    modified = False
    
    # Queremos priorizar elementos más profundos primero para no traducir el padre y luego el hijo
    # find_all(True) retorna en orden pre-order traversal. Si iteramos en reversa, vemos hijos antes que padres
    for tag in reversed(soup.find_all(True)):
        if tag.name in ['html', 'head', 'body', 'header', 'nav', 'footer', 'main', 'aside', 'section', 'div', 'ul', 'ol', 'table', 'tbody', 'tr']:
            # Solo consideramos si están al final del árbol y no tienen otros divs adentro
            if tag.name in ['div', 'section', 'nav', 'ul'] and not is_translatable(tag):
                continue
                
        if is_translatable(tag):
            content_html = tag.decode_contents().strip()
            # Limpiar multiples espacios
            content_html = re.sub(r'\s+', ' ', content_html)
            
            # Check si ya lo tradujimos antes (mismo html)
            if content_html in text_to_key:
                key = text_to_key[content_html]
            else:
                key = f"t_{key_counter}"
                key_counter += 1
                text_to_key[content_html] = key
                
                # Traducir
                try:
                    # si es html, googletrans puede fallar si mandamos tags, pero deep_translator 
                    # a veces funciona bien. Si se rompe, lo arreglamos manual. 
                    # Una forma segura es traducir get_text y ponerlo. Pero perdemos el innerHTML.
                    # Asumimos que deep_translator puede con HTML basico
                    eng_text = translator.translate(content_html)
                except Exception as e:
                    print(f"Error traduciendo: {content_html[:30]}... - {e}")
                    eng_text = content_html
                
                translations["ESP"][key] = content_html
                translations["ENG"][key] = eng_text
                total_translations += 1
                
            tag['data-i18n'] = key
            modified = True
            
            # Removemos todos los tags text de este elemento para que is_translatable del padre sea false
            # al iterar en reversa ya vimos los hijos, pero si le pusimos data-i18n al hijo, el padre no debería traducirse
            # Esto se previene porque is_translatable(parent) revisará si tiene data-i18n? No. 
            # Mejor limpiar el texto de los hijos para que el padre no lo detecte, 
            # o simplemente agregar un marker
            tag['data-translated'] = 'true'

    if modified:
        # remover los markers data-translated
        for tag in soup.find_all(attrs={"data-translated": "true"}):
            del tag['data-translated']
            
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(str(soup))
        print(f"Updated HTML: {file_name}")

print(f"Total nuevas traducciones: {total_translations}")

# Guardar translations a translation.js
js_content = f"""// translation.js
const translations = {json.dumps(translations, indent=4, ensure_ascii=False)};

document.addEventListener("DOMContentLoaded", () => {{
    const langToggleBtn = document.getElementById('lang-toggle');
    if (!langToggleBtn) return;

    let currentLang = localStorage.getItem('appLang') || 'ESP';
    
    const applyTranslations = (lang) => {{
        const btnSpan = langToggleBtn.querySelector('span') || langToggleBtn;
        btnSpan.textContent = lang === 'ESP' ? 'ENG' : 'ESP'; 
        
        const dict = translations[lang] || translations['ESP'];
        
        document.querySelectorAll('[data-i18n]').forEach(el => {{
            const key = el.getAttribute('data-i18n');
            if (dict[key]) {{
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {{
                    el.placeholder = dict[key];
                }} else {{
                    el.innerHTML = dict[key];
                }}
            }}
        }});
    }};

    applyTranslations(currentLang);

    langToggleBtn.addEventListener('click', (e) => {{
        e.preventDefault();
        currentLang = currentLang === 'ESP' ? 'ENG' : 'ESP';
        localStorage.setItem('appLang', currentLang);
        applyTranslations(currentLang);
        document.dispatchEvent(new CustomEvent('languageChanged', {{ detail: {{ lang: currentLang }} }}));
    }});
}});
"""

with open(os.path.join(base_dir, 'script', 'translation.js'), 'w', encoding='utf-8') as f:
    f.write(js_content)
    
print("translation.js generado.")
