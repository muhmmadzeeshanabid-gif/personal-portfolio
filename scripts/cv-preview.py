"""Run from project root with PyMuPDF after updating the one-page CV."""
from pathlib import Path
import fitz, json
doc=fitz.open("public/Zeeshan_CV.pdf")
assert len(doc)==1
page=doc[0]
Path("public/cv-preview.svg").write_text(page.get_svg_image())
names=['LinkedIn','GitHub','Portfolio','Kyra AI demo','Kyra AI GitHub','ExploreTECH demo','ExploreTECH GitHub','Orin demo','Orin GitHub']
links=[]
for name,link in zip(names,page.get_links(),strict=True):
 rect=link['from']
 url=link['uri'].replace('-gif/AI-Website','-gif/Kyra-AI').replace('-gif/blog-dashboard','-gif/Orinblog-website')
 style={k:f'{100*v:.4f}%' for k,v in zip(['left','top','width','height'],[rect.x0/page.rect.width,rect.y0/page.rect.height,rect.width/page.rect.width,rect.height/page.rect.height])}
 links.append(dict(name=name,url=url,style=style))
Path('src/cvLinks.json').write_text(json.dumps(links,indent=2))
