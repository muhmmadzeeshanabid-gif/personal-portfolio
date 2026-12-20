from playwright.sync_api import sync_playwright
from pathlib import Path
import os
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
 p=b.new_page(viewport={'width':1200,'height':630})
 p.goto(Path('scripts/social-card.html').resolve().as_uri())
 p.evaluate('document.fonts.ready')
 assert p.evaluate('document.fonts.check("800 78px Sora") && document.images[0].naturalWidth>0')
 p.screenshot(path='public/zeeshan-portfolio.jpg',quality=94)
