"""Converte uma logo em imagem (PNG/JPG) para SVG com cores chapadas, pronto para o 3D.

Uso: python3 ferramentas/logo_para_svg.py logo.png logo.svg [numero_de_cores]
Detecta o fundo pelos cantos, separa até N cores (padrão 3) e vetoriza cada uma.
Funciona bem em logos simples. Logos com degradê ou foto ficam melhor como placa (use o PNG).
"""
import sys
import numpy as np
from PIL import Image
import potrace

def main(src, dst, n=3):
    im = Image.open(src).convert("RGBA")
    escala = 800 / max(im.size)
    if escala > 1: im = im.resize((round(im.width*escala), round(im.height*escala)), Image.LANCZOS)
    a = np.array(im).astype(int)
    alfa = a[..., 3] > 128
    rgb = a[..., :3]
    cantos = np.array([rgb[0, 0], rgb[0, -1], rgb[-1, 0], rgb[-1, -1]])
    fundo = np.median(cantos, axis=0)
    tem_fundo_solido = alfa[0, 0] and alfa[-1, -1]
    frente = alfa & (np.abs(rgb - fundo).sum(-1) > 60 if tem_fundo_solido else True)
    if frente.sum() < 50: sys.exit("Não achei o desenho da logo na imagem.")

    # agrupa as cores só do desenho (k-means simples), ignorando o fundo
    px = rgb[frente].astype(float)
    amostra = px[np.random.default_rng(0).choice(len(px), min(len(px), 20000), replace=False)]
    centros = [amostra[0]]
    for _ in range(n - 1):  # começa pelas cores mais diferentes entre si
        dist = np.min([((amostra - c) ** 2).sum(1) for c in centros], axis=0)
        if dist.max() < 900: break
        centros.append(amostra[dist.argmax()])
    centros = np.array(centros)
    for _ in range(12):
        rot = ((amostra[:, None] - centros[None]) ** 2).sum(-1).argmin(1)
        centros = np.array([amostra[rot == k].mean(0) if (rot == k).any() else centros[k] for k in range(len(centros))])
    rot_tudo = ((rgb[..., None, :] - centros[None, None]) ** 2).sum(-1).argmin(-1)
    def mistura(c):  # cor que é só a borda suavizada entre o fundo (ou outra cor) e uma cor da logo
        refs = [o for o in centros if o is not c] + ([fundo] if tem_fundo_solido else [])
        for i, a1 in enumerate(refs):
            for a2 in refs[i + 1:]:
                seg = a2 - a1; t = np.clip(((c - a1) @ seg) / (seg @ seg + 1e-9), 0, 1)
                if 0.1 < t < 0.9 and np.linalg.norm(a1 + t * seg - c) < 28: return True
        return False
    camadas = []
    for k, cor in enumerate(centros):
        mask = frente & (rot_tudo == k)
        if mask.sum() < frente.sum() * 0.01 or mistura(cor): continue
        camadas.append((mask.sum(), cor, mask))
    camadas.sort(key=lambda c: -c[0])  # maior primeiro, detalhes por cima

    h, w = frente.shape
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}">']
    for _, cor, mask in camadas:
        trace = potrace.Bitmap(~mask).trace(turdsize=8, alphamax=1.0, opttolerance=0.2)
        d = []
        for curve in trace:
            d.append(f"M{curve.start_point.x:.1f},{curve.start_point.y:.1f}")
            for seg in curve.segments:
                if seg.is_corner:
                    d.append(f"L{seg.c.x:.1f},{seg.c.y:.1f}L{seg.end_point.x:.1f},{seg.end_point.y:.1f}")
                else:
                    d.append(f"C{seg.c1.x:.1f},{seg.c1.y:.1f} {seg.c2.x:.1f},{seg.c2.y:.1f} {seg.end_point.x:.1f},{seg.end_point.y:.1f}")
            d.append("Z")
        hexcor = "#%02x%02x%02x" % tuple(int(c) for c in cor)
        out.append(f'<path fill="{hexcor}" fill-rule="evenodd" d="{"".join(d)}"/>')
    out.append("</svg>")
    open(dst, "w").write("\n".join(out))
    print(f"{dst}: {len(camadas)} cor(es)")

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 3)
