# Renders the reseller-training flyer in three colour themes (HTML sources -> PNG via headless Chrome).
import subprocess, pathlib
here = pathlib.Path(__file__).parent
chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

themes = {
  "blue-dark": dict(bg="#0a0a0a", text="#f8fafc", muted="#94a3b8", faint="#64748b", card="#111827", border="#1f2937",
                    accent="#60a5fa", accent_s="#3b82f6", cta1="#2563eb", cta2="#3b82f6", ctatext="#2563eb", glow1="rgba(59,130,246,.35)", glow2="rgba(37,99,235,.25)"),
  "white": dict(bg="#ffffff", text="#0f172a", muted="#475569", faint="#64748b", card="#f1f5f9", border="#e2e8f0",
                    accent="#2563eb", accent_s="#2563eb", cta1="#1d4ed8", cta2="#3b82f6", ctatext="#1d4ed8", glow1="rgba(59,130,246,.14)", glow2="rgba(37,99,235,.10)"),
  "emerald": dict(bg="#04201c", text="#ecfdf5", muted="#a7c4bc", faint="#6b9a8e", card="#0a332d", border="#14524a",
                    accent="#34d399", accent_s="#10b981", cta1="#059669", cta2="#10b981", ctatext="#047857", glow1="rgba(16,185,129,.30)", glow2="rgba(5,150,105,.25)"),
}

tpl = """<!doctype html><html><head><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;background:%(bg)s;color:%(text)s;font-family:'Inter',-apple-system,'Helvetica Neue',Arial,sans-serif;position:relative;overflow:hidden}
body::before{content:"";position:absolute;width:900px;height:900px;border-radius:50%%;background:radial-gradient(circle,%(glow1)s,transparent 65%%);top:-300px;right:-300px}
body::after{content:"";position:absolute;width:700px;height:700px;border-radius:50%%;background:radial-gradient(circle,%(glow2)s,transparent 65%%);bottom:-250px;left:-250px}
.wrap{position:relative;z-index:1;height:100%%;padding:56px 70px 44px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:18px;font-size:34px;font-weight:700}
.brand img{height:56px}
.tag{align-self:flex-start;margin-top:26px;padding:8px 22px;border:2px solid %(accent_s)s;border-radius:50px;color:%(accent)s;font-size:24px;font-weight:600}
h1{font-size:72px;line-height:1.05;font-weight:800;margin-top:18px;letter-spacing:-2px}
h1 em{font-style:normal;color:%(accent)s}
.sub{font-size:27px;line-height:1.4;color:%(muted)s;margin-top:14px}
.sub b{color:%(text)s}
.stats{display:flex;gap:14px;margin-top:24px}
.stat{flex:1;background:%(card)s;border:1px solid %(border)s;border-radius:18px;padding:14px 10px;text-align:center}
.stat b{display:block;font-size:44px;color:%(accent)s;font-weight:800}
.stat span{font-size:21px;color:%(muted)s}
.list{margin-top:20px;display:flex;flex-direction:column;gap:10px}
.row{display:flex;gap:20px;align-items:center;background:%(card)s;border:1px solid %(border)s;border-radius:16px;padding:12px 26px;font-size:27px;font-weight:600}
.row i{font-style:normal;font-size:34px}
.row small{display:block;font-size:21px;font-weight:400;color:%(muted)s;margin-top:1px}
.pre{margin-top:18px;border:2px dashed %(accent_s)s;border-radius:18px;padding:14px 22px}
.pre h4{font-size:22px;letter-spacing:1px;text-transform:uppercase;color:%(accent)s;margin-bottom:10px}
.pre .chips{display:flex;gap:12px}
.chip{flex:1;background:%(card)s;border-radius:12px;padding:10px 12px;font-size:23px;font-weight:600;text-align:center}
.fee{margin-top:18px;display:flex;justify-content:space-between;align-items:center;border:2px solid %(accent_s)s;border-radius:20px;padding:14px 30px}
.fee .a{font-size:24px;color:%(muted)s}
.fee .b{font-size:46px;font-weight:800}
.fee .b small{font-size:23px;font-weight:600;color:%(accent)s}
.fee .c{font-size:21px;color:%(muted)s;text-align:right}
.fee .c b{color:%(text)s;font-size:26px}
.grow{flex:1;min-height:14px}
.cta{background:linear-gradient(135deg,%(cta1)s,%(cta2)s);color:#fff;border-radius:24px;padding:26px 36px;display:flex;justify-content:space-between;align-items:center}
.cta .l{font-size:32px;font-weight:700;line-height:1.25}
.cta .l small{display:block;font-size:24px;font-weight:500;opacity:.92;margin-top:4px}
.cta .r{font-size:32px;font-weight:800;background:#fff;color:%(ctatext)s;padding:16px 26px;border-radius:14px;white-space:nowrap}
.foot{margin-top:14px;text-align:center;font-size:22px;color:%(faint)s}
</style></head><body><div class="wrap">
<div class="brand"><img src="logo.png"><span>Kartavya Technology</span></div>
<div class="tag">🎓 Reseller Training Program</div>
<h1>Learn AI. <em>Sell AI.</em><br>Earn long&#8209;term.</h1>
<p class="sub">Get certified to sell <b>Boliye</b> (Voice AI) and <b>SmartLeads</b> (WhatsApp AI) to small businesses across India.</p>
<div class="stats">
<div class="stat"><b>6</b><span>sessions</span></div>
<div class="stat"><b>2 hrs</b><span>each</span></div>
<div class="stat"><b>2</b><span>weeks</span></div>
<div class="stat"><b>10</b><span>per batch</span></div>
</div>
<div class="list">
<div class="row"><i>🤖</i><div>Theory + hands-on practicals<small>Learn how AI agents actually work</small></div></div>
<div class="row"><i>📜</i><div>Kartavya certification<small>Be certified to sell in the market</small></div></div>
<div class="row"><i>🤝</i><div>Become a registered Kartavya reseller<small>Earn long-term benefits</small></div></div>
</div>
<div class="pre"><h4>Pre-requisites to enroll</h4><div class="chips">
<div class="chip">💻 Laptop</div><div class="chip">🌐 Broadband</div><div class="chip">🧠 Basic AI knowledge</div></div></div>
<div class="fee"><div><div class="a">Training fee</div><div class="b">₹5,000 <small>+ 18%% GST</small></div></div><div class="c"><b>Only 100 seats</b><br>10 students per batch</div></div>
<div class="grow"></div>
<div class="cta"><div class="l">Reserve your seat<small>hello@kartavyatech.com</small></div><div class="r">080 6595 3222</div></div>
<div class="foot">kartavyatech.com · Helping Indian small businesses adopt AI</div>
</div></body></html>"""

for name, t in themes.items():
    html = here / f"flyer-reseller-training-{name}.html"
    html.write_text(tpl % t)
    out = here.parent / f"whatsapp-flyer-reseller-training-{name}.png"
    subprocess.run([chrome, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--window-size=1080,1350",
                    f"--screenshot={out}", f"file://{html}"], capture_output=True)
    print(out.name)
