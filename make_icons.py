#!/usr/bin/env python3
"""배드민턴 게임보드 PWA 아이콘 생성 (외부 라이브러리 없이 PIL만 사용).

결과: icon-512.png, icon-192.png, apple-touch-icon.png(180), favicon-32.png
디자인: 네이비 라운드 배경 + 흰 셔틀콕(코르크 + 깃털 부채) + 그린 포인트
"""
from PIL import Image, ImageDraw
import math

S = 512
NAVY = (11, 27, 43, 255)
NAVY2 = (19, 42, 65, 255)
GREEN = (14, 159, 90, 255)
WHITE = (255, 255, 255, 255)
SHADE = (214, 226, 238, 255)

img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
d = ImageDraw.Draw(img)

# 배경 라운드 사각형
d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=NAVY)

cx = S / 2
# 셔틀콕: 코르크(아래) + 깃털(위)
cork_cy = S * 0.70
cork_rx = S * 0.135
cork_ry = S * 0.135

# 깃털 부채 — 코르크 위쪽 원에서 위로 퍼지는 7깃
top_y = S * 0.20
top_half = S * 0.255
base_half = S * 0.085
base_y = cork_cy - cork_ry * 0.55
n = 7
for i in range(n):
    t0 = i / n
    t1 = (i + 1) / n
    # 각 깃의 시작/끝 x (부채꼴)
    x0b = cx + (t0 - 0.5) * 2 * base_half
    x1b = cx + (t1 - 0.5) * 2 * base_half
    x0t = cx + (t0 - 0.5) * 2 * top_half
    x1t = cx + (t1 - 0.5) * 2 * top_half
    mid_t = (x0t + x1t) / 2
    # 살짝 휘어진 깃 모양
    ctrl = (mid_t * 1.02, top_y)
    pts = [
        (x0b, base_y),
        (x0t, top_y),
        ((x0t + x1t) / 2, top_y - S * 0.012),
        (x1t, top_y),
        (x1b, base_y),
    ]
    fill = WHITE if i % 2 == 0 else SHADE
    d.polygon(pts, fill=fill)
    # 깃 사이 구분선
    d.line([(mid_t * 0.5 + (cx) * 0.5, base_y), (mid_t, top_y)], fill=(200, 214, 228, 255), width=max(2, S // 140))

# 깃 끝 밴드(그린) — 셔틀콕 상단 포인트
d.line([(cx - top_half, top_y + S * 0.004), (cx + top_half, top_y + S * 0.004)], fill=GREEN, width=max(6, S // 48))

# 코르크
d.ellipse([cx - cork_rx, cork_cy - cork_ry, cx + cork_rx, cork_cy + cork_ry], fill=WHITE)
d.arc([cx - cork_rx, cork_cy - cork_ry, cx + cork_rx, cork_cy + cork_ry], 20, 160, fill=(196, 210, 224, 255), width=max(4, S // 90))
# 코르크 하단 그림자
d.ellipse([cx - cork_rx * 0.75, cork_cy + cork_ry * 0.25, cx + cork_rx * 0.75, cork_cy + cork_ry * 0.95], fill=(226, 236, 246, 255))

# 좌우 그린 스피드 라인 (스매시 느낌)
for k, (y0, xoff, ln) in enumerate([(0.245, 0.345, 0.055), (0.335, 0.315, 0.075)]):
    d.line([(cx - xoff * S, S * y0 + S * 0.03), (cx - xoff * S - ln * S, S * y0)], fill=GREEN, width=max(5, S // 60))

img.save("icon-512.png")
img.resize((192, 192), Image.LANCZOS).save("icon-192.png")
img.resize((180, 180), Image.LANCZOS).save("apple-touch-icon.png")
img.resize((32, 32), Image.LANCZOS).save("favicon-32.png")
print("icons written")
