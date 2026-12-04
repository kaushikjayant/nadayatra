"""Generates index.html (English) and hi/index.html (Hindi) from template.html."""
import os, hashlib
from content_en import EN
from content_hi import HI
from lyrics import UDAAN, NANA
import json, html as H

HERE = os.path.dirname(os.path.abspath(__file__))
tpl = open(os.path.join(HERE, "template.html"), encoding="utf8").read()
BASE = "https://nadayatra.com/"


def _ver():
    h = hashlib.md5()
    for f in ("style.css", "cosmos.js", "script.js", "player.js", "lyrics.py"):
        h.update(open(os.path.join(HERE, f), "rb").read())
    return h.hexdigest()[:8]


def render(c, out):
    d = dict(c)
    d["base"] = BASE
    d["v"] = _ver()
    d["qs"] = "".join('<li class="qa"><p class="q">%s</p><p class="qr">%s</p></li>' % q for q in c["q"])
    def block(song):
        return "".join('<p class="st">%s</p>' % "<br>".join(H.escape(l) for l in st) for st in song)
    d["lyr_tab_html"] = "".join('<button type="button" class="ltab%s" data-l="%d">%s</button>' % (" on" if i == 0 else "", i, t) for i, t in enumerate(c["lyr_tabs"]))
    d["lyr_udaan"] = block(UDAAN)
    d["lyr_nana"] = block(NANA)
    d["lyr_json"] = json.dumps({"udaan": UDAAN, "nana": NANA}, ensure_ascii=False).replace("</", "<\\/")
    d["facts"] = "".join('<div class="n rv"><b>%s</b><span>%s</span></div>' % f for f in c["facts"])
    d["dl"] = "".join("<li>%s</li>" % li for li in c["d_list"])
    html = tpl
    for k, v in d.items():
        html = html.replace("{{%s}}" % k, v if isinstance(v, str) else "")
    assert "{{" not in html, [p for p in html.split("{{")[1:2]]
    path = os.path.join(HERE, out)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, "w", encoding="utf8").write(html)


render(EN, "index.html")
render(HI, "hi/index.html")
print("built index.html and hi/index.html")
