"""Junta as fontes, o Leaflet, o CSS e o JavaScript em um único arquivo: ../index.html

Uso, dentro desta pasta:
    npm install leaflet@1.9.4 geist
    python build.py
"""
import base64
import pathlib

AQUI = pathlib.Path(__file__).resolve().parent
PACOTES = AQUI / "node_modules"


def fonte(caminho, familia, peso):
    dados = base64.b64encode((PACOTES / caminho).read_bytes()).decode()
    return ("@font-face{font-family:%s;font-weight:%s;font-display:swap;"
            "src:url(data:font/woff2;base64,%s) format('woff2')}" % (familia, peso, dados))


def ler(caminho):
    return caminho.read_text(encoding="utf-8")


fontes = (fonte("geist/dist/fonts/geist-sans/Geist-Regular.woff2", "Geist", 400)
          + fonte("geist/dist/fonts/geist-sans/Geist-Medium.woff2", "Geist", 500)
          + fonte("geist/dist/fonts/geist-mono/GeistMono-Regular.woff2", "GeistMono", 400))
css = ler(PACOTES / "leaflet/dist/leaflet.css") + fontes + ler(AQUI / "estilo.css")
leaflet = ler(PACOTES / "leaflet/dist/leaflet.js").replace("//# sourceMappingURL=leaflet.js.map", "")
licencas = ("/* Leaflet (BSD-2-Clause) (c) Volodymyr Agafonkin. "
            "Fontes Geist e Geist Mono (SIL OFL) da Vercel. */")

pagina = f'''<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="referrer" content="origin"><title>Chama no Corre · protótipo</title><style>{licencas}{css}</style></head>
<body><div id="app"></div><div id="aviso" role="status"></div>
<script>{leaflet}</script>
<script>{ler(AQUI / "app.js")}</script></body></html>'''

(AQUI.parent / "index.html").write_text(pagina, encoding="utf-8", newline="\n")
print("index.html gerado")
