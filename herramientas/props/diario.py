import os
AQUI=os.path.dirname(os.path.abspath(__file__)); SALIDA=os.path.join(AQUI,'out'); os.makedirs(SALIDA,exist_ok=True)
FUENTES=os.environ.get('FUENTES',os.path.join(AQUI,'node_modules','@fontsource'))
import base64
def f64(p): return base64.b64encode(open(p,'rb').read()).decode()
F=FUENTES+'/'
css=f'''@font-face{{font-family:Mano;src:url(data:font/woff2;base64,{f64(F+'homemade-apple/files/homemade-apple-latin-400-normal.woff2')})}}
@font-face{{font-family:Fell;src:url(data:font/woff2;base64,{f64(F+'im-fell-english/files/im-fell-english-latin-400-normal.woff2')})}}
@page{{size:A4;margin:0}} body{{margin:0;color:#24170e}}
.pg{{width:210mm;height:297mm;box-sizing:border-box;padding:22mm 20mm 20mm 30mm;page-break-after:always;position:relative;overflow:hidden;
background:radial-gradient(ellipse at 70% 30%,#efe3c9 0,#e4d2ac 60%,#cdb27e 100%);
background-image:radial-gradient(ellipse at 70% 30%,#efe3c9 0,#e4d2ac 60%,#cdb27e 100%)}}
.pg:before{{content:"";position:absolute;left:22mm;top:0;bottom:0;border-left:1.5px solid #a0404066}}
.mancha{{position:absolute;border-radius:50%;background:radial-gradient(circle,#5a3a1a33 0,#5a3a1a14 55%,#0000 70%)}}
.h{{font-family:Mano;font-size:16pt;line-height:1.75;margin:0 0 4mm;transform:rotate(-.4deg)}}
.h s{{text-decoration-thickness:2px}} .t{{font-family:Fell;font-size:12pt;font-style:italic;opacity:.75}}
.fecha{{font-family:Mano;font-size:12pt;opacity:.8;text-align:right;line-height:11.55mm}}
'''
p1='''<div class="pg"><div class="mancha" style="width:60mm;height:45mm;right:-10mm;top:40mm"></div>
<p class="fecha">Copiado del cuaderno de R., deprisa</p>
<p class="h">Calle del Hollín, nº 4: la hija mayor. Estaño, seguro.</p>
<p class="h">Los hermanos Varn, el de la cicatriz y el otro. Peltre los dos.</p>
<p class="h">La vieja Mabbe, la del puesto de nabos. ¿Cobre? R. no lo sabe.</p>
<p class="h">El chico de los recados de Janna. Cinc. Lo ha visto encender a una mula.</p>
<p class="h">Torren, fundición del este. <s>Hierro</s> Acero.</p>
<p class="h">Dos más en la calle del Pozo. R. no ha escrito los nombres. Listo.</p>
<p class="h">&nbsp;</p>
<p class="h">C. dice que sus nuevos amigos tienen apellidos de sobra y que uno puede ser para mí.</p>
<p class="h">A cambio, la cuenta. Y el cuaderno entero, no esta copia.</p>
<p class="h">Me lo ha jurado por su señor. Una obligadora jurando. Qué tiempos.</p>
</div>'''
p2='''<div class="pg"><div class="mancha" style="width:40mm;height:40mm;left:30mm;bottom:30mm"></div>
<p class="h">&nbsp;</p>
<p class="h">Nunca pensé que tendría ganas de trabajar en las Grietas.</p>
<p class="h">Sitio inmundo, pero necesitaban un aplacador de confianza.</p>
<p class="h">Alguien íntegro. ¿Y quién mejor que yo?</p>
<p class="h">&nbsp;</p>
<p class="h">Si los skaa ya estaban desesperados, me aseguraré de que pierdan la esperanza.</p>
<p class="h">Ya he fingido ser uno de ellos bastante tiempo.</p>
<p class="h">&nbsp;</p>
<p class="h" style="text-align:right;padding-right:10mm">T.</p>
</div>'''
open(f'{SALIDA}/diario.html','w').write(f'<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><style>{css}</style></head><body>{p1}{p2}</body></html>')
