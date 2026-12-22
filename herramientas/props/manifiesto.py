import os
AQUI=os.path.dirname(os.path.abspath(__file__)); SALIDA=os.path.join(AQUI,'out'); os.makedirs(SALIDA,exist_ok=True)
FUENTES=os.environ.get('FUENTES',os.path.join(AQUI,'node_modules','@fontsource'))
import base64, unicodedata, re, html
from PIL import Image
import numpy as np
G={}
for n in ['A','I','E','O','U','B','CH','D','F','G','H','J','K','L','M','N','P','R','S','SH','T','V','W','Y','Z']:
    im=Image.open(f'{AQUI}/glifos-era1/{n}.png').convert('L'); a=np.array(im)
    rgba=np.zeros((*a.shape,4),np.uint8); rgba[...,0:3]=(40,22,12); rgba[...,3]=255-a
    Image.fromarray(rgba,'RGBA').save(f'{SALIDA}/{n}.png')
    G[n]='data:image/png;base64,'+base64.b64encode(open(f'{SALIDA}/{n}.png','rb').read()).decode()
def translit(w):
    w=w.upper().replace('Ñ','NY')
    w=''.join(c for c in unicodedata.normalize('NFD',w) if unicodedata.category(c)!='Mn')
    w=re.sub(r'[^A-Z]','',w)
    out=[];i=0
    while i<len(w):
        c=w[i]; nx=w[i+1] if i+1<len(w) else ''
        if c=='C' and nx=='H': out.append('CH'); i+=2; continue
        if c=='Q' and nx=='U': out.append('K'); i+=2; continue
        if c=='S' and nx=='H': out.append('SH'); i+=2; continue
        if c=='C': out.append('S' if nx in 'EI' else 'K')
        elif c=='Q': out.append('K')
        elif c=='X': out+= ['K','S']
        else: out.append(c)
        i+=1
    return out
LINES=[('t','Casa Haught'),('t','Manifiesto de carga'),('','Carga: latón molido, en polvo fino.'),('','Seis barriles con lacre negro.'),
('','Sale del muelle Haught, en el canal, la noche sin luna.'),('','Destino: las Grietas, calle de los Tintoreros, el taller sin rótulo. Por la puerta de atrás.'),
('','Entregar solo a quien diga: «paz para los cansados».'),('','Pagado. Ni una palabra a la Asamblea.'),('','El próximo envío, dentro de un mes.'),('f','D.')]
def glyphline(kind,txt):
    words=txt.split()
    ws=[]
    for w in words:
        ls=translit(w)
        if ls: ws.append('<span class="w">'+''.join(f'<img src="{G[l]}" alt="{l}">' for l in ls)+'</span>')
    return f'<p class="{kind}">'+' '.join(ws)+'</p>'
glyph=''.join(glyphline(k,t) for k,t in LINES)
plain=''.join(f'<p class="{k}">{html.escape(t)}</p>' for k,t in LINES)
trans=''.join('<p>'+' '.join('·'.join(translit(w)) for w in t.split() if translit(w))+'</p>' for k,t in LINES)
key=''.join(f'<div class="k"><img src="{G[n]}"><b>{n if n not in ("I","E","O","U") else n}</b></div>' for n in ['A','B','CH','D','E','F','G','H','I','J','K','L','M','N','O','P','R','S','SH','T','U','V','W','Y','Z'])
doc=f'''<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><style>
@page{{size:A4;margin:0}} body{{margin:0;font-family:Georgia,serif;color:#2a170c}}
.pg{{width:210mm;height:297mm;box-sizing:border-box;padding:22mm 20mm;page-break-after:always;position:relative;overflow:hidden}}
.paper{{background:radial-gradient(ellipse at 30% 20%,#f3e6c8 0,#e8d4a8 55%,#d6bb86 100%)}}
.paper:before{{content:"";position:absolute;inset:8mm;border:1.2px solid #7a5a3a55;border-radius:2mm}}
.gl p{{margin:0 0 5mm;line-height:1;display:flex;flex-wrap:wrap;gap:3mm 7mm}}
.gl .w{{display:inline-flex;gap:1.2mm;align-items:center}}
.gl img{{height:7mm}} .gl p.t{{justify-content:center}} .gl p.t img{{height:9.5mm}}
.gl p.t+p:not(.t){{margin-top:10mm}} .gl p.f{{justify-content:flex-end;margin-top:12mm}} .gl p.f img{{height:10mm}}
.sello{{position:absolute;left:24mm;bottom:18mm;width:22mm;height:22mm;border-radius:50%;background:radial-gradient(circle,#6b0f0f 0,#4a0808 70%);opacity:.85}}
.dj h1{{font-size:20pt;margin:0 0 2mm}} .dj h2{{font-size:13pt;margin:8mm 0 2mm}} .dj p{{margin:1.5mm 0;font-size:11pt}} .dj .t{{font-weight:bold}}
.dj .small{{font-size:9.5pt;color:#555}} .tr p{{font-family:monospace;font-size:8.5pt;margin:1mm 0}}
.keyg{{display:grid;grid-template-columns:repeat(9,1fr);gap:3mm}} .k{{text-align:center}} .k img{{height:10mm;display:block;margin:0 auto 1mm}} .k b{{font-size:9pt}}
</style></head><body>
<div class="pg paper gl">{glyph}<div class="sello"></div></div>
<div class="pg dj"><h1>Manifiesto de la casa Haught: clave del DJ</h1>
<p class="small">Prop de la caja fuerte de Duvall (prólogo, sesión 1). Ramed lo descifra en el almacén de Enge; quien tenga la pericia Criptografía, también. Alfabeto de acero, columna «alomántico era 1» del Manual (pág. 411 del PDF).</p>
<h2>Texto</h2>{plain}
<h2>Cómo está escrito</h2><p class="small">Una letra por símbolo. Sin tildes. C suena K o S y se escribe así; QU va como K; Ñ como NY; CH y SH tienen símbolo propio. No hay números ni puntuación.</p>
<div class="tr">{trans}</div>
<h2>Alfabeto (era 1)</h2><div class="keyg">{key}</div></div>
</body></html>'''
open(f'{SALIDA}/manifiesto.html','w').write(doc)
