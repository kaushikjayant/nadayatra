"""Generates index.html (English) and hi/index.html (Hindi) from template.html."""
import os
from content_en import EN
from content_hi import HI

HERE = os.path.dirname(os.path.abspath(__file__))
tpl = open(os.path.join(HERE, "template.html"), encoding="utf8").read()
BASE = "https://kaushikjayant.github.io/nadayatra/"


def render(c, out):
    d = dict(c)
    d["base"] = BASE
    d["qs"] = "".join('<li class="q">%s</li>' % q for q in c["q"])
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
