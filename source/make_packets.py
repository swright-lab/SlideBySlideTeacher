"""Rebuilds both PDF packets from js/content.js. Needs: pip install playwright && playwright install chromium
Run from the site folder:  python source/make_packets.py"""
import functools,http.server,os,threading
from playwright.sync_api import sync_playwright
ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=ROOT));threading.Thread(target=srv.serve_forever,daemon=True).start()
foot='<div style="width:100%;font:8pt Verdana,sans-serif;color:#4F587A;padding:0 .7in;display:flex;justify-content:space-between"><span>Slide by Slide, {}</span><span class="pageNumber"></span></div>'
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page()
    for t,n in [('p','PowerPoint'),('g','Google Slides')]:
        pg.goto(f'http://127.0.0.1:{srv.server_port}/source/packet.html?t={t}',wait_until='networkidle');pg.evaluate("document.fonts.ready")
        pg.evaluate("n=>document.title='Slide by Slide '+n+' packet'",n)
        pg.pdf(path=os.path.join(ROOT,'downloads',f"Slide_by_Slide_{n.replace(' ','_')}_Packet.pdf"),prefer_css_page_size=True,print_background=True,display_header_footer=True,header_template='<i></i>',footer_template=foot.format(n),tagged=True,outline=True)
        print(n)
    b.close()
srv.shutdown()
