from pathlib import Path
import json, base64
ROOT=Path(__file__).resolve().parents[1]
TEXT={".html",".css",".js",".json",".md",".txt",".svg",".xml"}
data={}
for folder in sorted((ROOT/"templates").glob("modelo-*")):
    text={}; binary={}; manifest=[]
    for p in sorted(folder.rglob("*")):
        if not p.is_file(): continue
        rel=p.relative_to(folder).as_posix(); manifest.append(rel)
        if p.suffix.lower() in TEXT: text[rel]=p.read_text(encoding="utf-8")
        else: binary[rel]=base64.b64encode(p.read_bytes()).decode("ascii")
    data[folder.name]={"manifest":manifest,"text":text,"binary":binary}
out="/* Gerado das pastas completas. */\nwindow.LA_TEMPLATE_DATA = "+json.dumps(data,ensure_ascii=False,separators=(",",":"))+";\n"
(ROOT/"js/templates-data.js").write_text(out,encoding="utf-8")
print("templates-data.js atualizado")
