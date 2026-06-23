import os
import json
import re
from deep_translator import GoogleTranslator

# Leer translation.js
filepath = r"c:\Users\sfede\Desktop\Sitio web\script\translation.js"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

# Extraer el objeto JSON (todo lo que está entre 'const translations = ' y ';\n\ndocument.addEventListener')
match = re.search(r'const translations = (\{.*?\});\n\ndocument\.addEventListener', content, re.DOTALL)
if not match:
    print("No se encontró el objeto translations en translation.js")
    exit(1)

json_str = match.group(1)
try:
    translations = json.loads(json_str)
except Exception as e:
    print(f"Error parseando JSON: {e}")
    exit(1)

# Agregar POR si no existe
if "POR" not in translations:
    translations["POR"] = {}

translator = GoogleTranslator(source='es', target='pt')

esp_dict = translations.get("ESP", {})
por_dict = translations.get("POR", {})

total_translated = 0

for key, esp_text in esp_dict.items():
    if key not in por_dict or not por_dict[key]:
        try:
            pt_text = translator.translate(esp_text)
        except Exception as e:
            print(f"Error traduciendo {key}: {e}")
            pt_text = esp_text
        por_dict[key] = pt_text
        total_translated += 1

translations["POR"] = por_dict

print(f"Traducidos al portugués: {total_translated} textos.")

new_json_str = json.dumps(translations, indent=4, ensure_ascii=False)

new_content = content[:match.start(1)] + new_json_str + content[match.end(1):]

with open(filepath, "w", encoding="utf-8") as f:
    f.write(new_content)

print("translation.js actualizado con POR.")
