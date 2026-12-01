# Makes one 1200x630 social preview image per tool into public/og/. Run: python3 scripts/make-og.py (needs Pillow)
import json, re, subprocess, textwrap
from PIL import Image, ImageDraw, ImageFont
data = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', """
const slugs={pdf:['merge','split','organize','compress','pdf-to-image','image-to-pdf','sign','stamp','redact','metadata'],image:['image-compressor','image-resizer','image-cropper','image-converter','exif-viewer-remover','color-palette-extractor','qr-code-generator','favicon-generator','blur-pixelate-image','photo-editor'],dev:['json-formatter','base64-tool','password-generator','hash-generator','jwt-decoder','regex-tester','text-diff','word-counter','case-converter','timestamp-converter']};
const out=[];for(const [c,list] of Object.entries(slugs))for(const s of list){const m=(await import(`./src/tools/${c}/${s}/meta.js`)).default;out.push({slug:s,title:m.title,short:m.short,cat:c});}
console.log(JSON.stringify(out));"""], cwd='.', stderr=subprocess.DEVNULL))
COL = {'pdf': ('#D93A24', '#FFF1ED', 'PDF tools'), 'image': ('#087F76', '#E6F7F5', 'Image tools'), 'dev': ('#6340E8', '#F2EFFF', 'Developer tools')}
B = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; R = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
f = lambda p, s: ImageFont.truetype(p, s)
for t in data:
    c, soft, label = COL[t['cat']]
    im = Image.new('RGB', (1200, 630), '#FFFFFF'); d = ImageDraw.Draw(im)
    for x in range(0, 1200, 22):
        for y in range(0, 630, 22): d.ellipse((x, y, x + 2, y + 2), fill='#E9ECF3')
    d.rectangle((0, 0, 1200, 14), fill=c)
    d.rounded_rectangle((70, 70, 70 + len(label) * 17 + 50, 124), radius=27, fill=soft); d.text((95, 83), label, font=f(B, 26), fill=c)
    y = 170
    for line in textwrap.wrap(t['title'], 22)[:3]:
        d.text((70, y), line, font=f(B, 68), fill='#0B1220'); y += 84
    y += 10
    for line in textwrap.wrap(t['short'], 52)[:3]:
        d.text((70, y), line, font=f(R, 30), fill='#5A6478'); y += 42
    d.rounded_rectangle((70, 540, 640, 590), radius=25, fill=soft); d.text((95, 551), 'Free  -  Private  -  Runs in your browser', font=f(B, 24), fill=c)
    d.ellipse((900, 150, 1120, 370), fill='#FFC83D'); d.rounded_rectangle((860, 300, 1130, 470), radius=30, fill=c)
    d.text((900, 365), 'SRSnapBox', font=f(B, 34), fill='#FFFFFF')
    im.save(f"public/og/{t['slug']}.png", optimize=True)
print('made', len(data))
