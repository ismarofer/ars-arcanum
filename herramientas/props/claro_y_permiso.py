import os
AQUI=os.path.dirname(os.path.abspath(__file__)); SALIDA=os.path.join(AQUI,'out'); os.makedirs(SALIDA,exist_ok=True)
FUENTES=os.environ.get('FUENTES',os.path.join(AQUI,'node_modules','@fontsource'))
import base64, html
exec(open(f'{AQUI}/manifiesto.py').read().split("LINES=")[0])  # G, translit
def f64(p): return base64.b64encode(open(p,'rb').read()).decode()
FONTS=f'''@font-face{{font-family:Fell;src:url(data:font/woff2;base64,{f64(FUENTES+'/im-fell-english/files/im-fell-english-latin-400-normal.woff2')})}}
@font-face{{font-family:Cinzel;font-weight:400;src:url(data:font/woff2;base64,{f64(FUENTES+'/cinzel/files/cinzel-latin-400-normal.woff2')})}}
@font-face{{font-family:Cinzel;font-weight:700;src:url(data:font/woff2;base64,{f64(FUENTES+'/cinzel/files/cinzel-latin-700-normal.woff2')})}}
@font-face{{font-family:Mano;src:url(data:font/woff2;base64,{f64(FUENTES+'/homemade-apple/files/homemade-apple-latin-400-normal.woff2')})}}'''
def gw(txt,h):
    return ' '.join('<span class="w">'+''.join(f'<img src="{G[l]}" style="height:{h}mm">' for l in translit(w))+'</span>' for w in txt.split() if translit(w))
BASE=f'''<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><style>{FONTS}
@page{{size:A4;margin:0}} body{{margin:0;color:#2a170c}}
.pg{{width:210mm;height:297mm;box-sizing:border-box;padding:24mm 24mm;page-break-after:always;position:relative;overflow:hidden;font-family:Fell,Georgia,serif}}
.paper{{background:radial-gradient(ellipse at 30% 20%,#f3e6c8 0,#e8d4a8 55%,#d6bb86 100%)}}
.paper:before{{content:"";position:absolute;inset:8mm;border:1.2px solid #7a5a3a55;border-radius:2mm}}
.w{{display:inline-flex;gap:.8mm;align-items:center;margin-right:3mm}}
.lacre{{position:absolute;border-radius:50%;background:radial-gradient(circle at 40% 35%,#8a1a1a 0,#5a0b0b 65%,#3e0606 100%);box-shadow:0 1mm 2mm #0004;display:flex;align-items:center;justify-content:center}}
.lacre img{{filter:brightness(0) invert(.75) sepia(.4);opacity:.8}}
</style></head><body>'''
# 1. Manifiesto en claro
L=[('Casa Haught','t'),('Manifiesto de carga','t2'),('<b>Carga:</b> latón molido, en polvo fino.',''),('Seis barriles con lacre negro.',''),
('<b>Sale</b> del muelle Haught, en el canal, la noche sin luna.',''),('<b>Destino:</b> las Grietas, calle de los Tintoreros, el taller sin rótulo. Por la puerta de atrás.',''),
('Entregar solo a quien diga: «<i>paz para los cansados</i>».',''),('Pagado. Ni una palabra a la Asamblea.',''),('El próximo envío, dentro de un mes.','')]
man=BASE+'''<style>.m h1{font-family:Cinzel;font-weight:700;text-align:center;font-size:26pt;letter-spacing:.08em;margin:6mm 0 1mm}
.m h2{font-family:Cinzel;text-align:center;font-weight:400;font-size:15pt;letter-spacing:.12em;margin:0 0 12mm}
.m .sep{text-align:center;margin:-6mm 0 10mm;opacity:.75}
.m p{font-size:17pt;line-height:1.45;margin:0 0 5mm} .m .firma{font-family:Mano;font-size:30pt;text-align:right;margin-top:14mm;padding-right:10mm}</style>
<div class="pg paper m"><h1>Casa Haught</h1><h2>Manifiesto de carga</h2><div class="sep">'''+gw('Haught',6)+'</div>'+''.join(f'<p>{t}</p>' for t,k in L[2:])+'''<p class="firma">D.</p><div class="lacre" style="left:26mm;bottom:20mm;width:22mm;height:22mm"></div></div></body></html>'''
open(SALIDA+'/manifiesto-claro.html','w').write(man)
# 2. Permiso de reforma de los sótanos
per=BASE+'''<style>
.p{padding:20mm 22mm 20mm 30mm} .p .banda{position:absolute;left:12mm;top:20mm;bottom:20mm;width:10mm;display:flex;flex-direction:column;align-items:center;justify-content:space-around;opacity:.55}
.p .banda img{height:7mm}
.p .cab{text-align:center;border-bottom:1.5px solid #5a3a1e;padding-bottom:3mm;margin-bottom:5mm}
.p .min{font-family:Cinzel;font-weight:700;font-size:13pt;letter-spacing:.18em}
.p .gl{margin:2mm 0}
.p h1{font-family:Cinzel;font-weight:700;font-size:22pt;margin:2mm 0 0;letter-spacing:.06em}
.p .sub{font-size:12pt;font-style:italic}
.p .num{display:flex;justify-content:space-between;font-size:11.5pt;margin:0 0 5mm}
.p dl{display:grid;grid-template-columns:44mm 1fr;gap:2.2mm 5mm;font-size:13pt;margin:0 0 5mm}
.p dt{font-family:Cinzel;font-size:10.5pt;letter-spacing:.06em;padding-top:1mm} .p dd{margin:0}
.p .cond{font-size:12pt;line-height:1.4;margin:0 0 4mm} .p .cond li{margin:1mm 0}
.p .pie{display:grid;grid-template-columns:1fr 1fr;gap:8mm;margin-top:6mm;font-size:11.5pt}
.p .firma{font-family:Mano;font-size:20pt;margin:2mm 0 -2mm}
.p .linea{border-top:1px solid #5a3a1e;padding-top:1mm}
.p .estampa{position:absolute;left:40mm;top:228mm;transform:rotate(-8deg);border:2.2px solid #8a1a1a;color:#8a1a1a;padding:2mm 4mm;text-align:center;opacity:.8;border-radius:2mm}
.p .estampa b{font-family:Cinzel;font-size:13pt;letter-spacing:.1em;display:block}
.p .estampa img{filter:sepia(1) saturate(4) hue-rotate(-30deg)}
</style>
<div class="pg paper p"><div class="banda">'''+''.join(f'<img src="{G[l]}">' for l in translit('ORTODOXIA')+translit('LUTADEL'))+'''</div>
<div class="cab"><div class="min">Ministerio de Acero</div><div class="gl">'''+gw('Kanton de la Ortodoxia',6)+'''</div><div class="sub">Cantón de la Ortodoxia · Oficina de licencias de obra · Luthadel</div>
<h1>Licencia de obra</h1></div>
<div class="num"><span>Registro n.º 1022-0417</span><span>Expediente: <span class="w">'''+''.join(f'<img src="{G[l]}" style="height:5mm">' for l in translit('KH'))+'''</span></span></div>
<dl>
<dt>Solicitante</dt><dd>Casa Haught, por medio de su mayordomo</dd>
<dt>Lugar</dt><dd>Fortaleza Haught, Luthadel. Sótanos bajo el ala de servicio</dd>
<dt>Obra</dt><dd>Reforma y ampliación de los sótanos</dd>
<dt>Uso declarado</dt><dd>Bodega de vino y almacén de conservas</dd>
<dt>Mano de obra</dt><dd>Una cuadrilla de doce skaa, propiedad de la casa</dd>
<dt>Plazo</dt><dd>Hasta la primavera del año 1023</dd>
<dt>Tramitado por</dt><dd>Obligadora Seliera, Oficina de licencias</dd>
</dl>
<div class="cond"><b>Se autoriza además:</b><ul>
<li>Muros dobles con relleno de arena y corcho.</li>
<li>Puerta de hierro con cerrojo por fuera.</li>
<li>Desagüe propio hacia el canal y chimenea de ventilación oculta.</li>
<li>Cámara interior de piedra, sin ventanas.</li></ul></div>
<div class="cond"><b>Inspección:</b> dispensada a petición del solicitante. Los planos quedan en poder de la casa.</div>
<div class="pie"><div><div class="firma">Seliera</div><div class="linea"><b>Obligadora Seliera</b>, sellado y aprobado con su anillo</div></div>
<div><div class="firma" style="font-size:16pt">Haught</div><div class="linea">Recibido por la casa solicitante</div></div></div>
<div class="estampa"><b>Sin inspección · Seliera</b>'''+gw('sin inspeksion Seliera',4.5)+'''</div>
<div class="lacre" style="right:28mm;bottom:22mm;width:34mm;height:34mm;flex-direction:column;gap:1mm"><img src="'''+G['S']+'''" style="height:12mm"><span style="display:flex;gap:.4mm">'''+''.join(f'<img src="{G[l]}" style="height:3.6mm">' for l in translit("Seliera"))+'''</span></div>
</div></body></html>'''
open(SALIDA+'/permiso.html','w').write(per)
