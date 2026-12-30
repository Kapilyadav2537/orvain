"""Render the reusable 1200 × 627 social preview using synthetic site demo records.
Usage: python render-social-preview.py [brand name]
Requires Pillow and the DejaVu fonts (Linux).
"""
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import sys

S=2
W,H=1200,627
PINE="#0d1f1b"; PINE2="#162e28"; PINE3="#203d35"; GOLD="#f3c97c"
CREAM="#f7f3ea"; PAPER="#fcfaf4"; MUTED="#4b5651"; LINE="#ddd4c3"
GREEN="#075c40"; TINT="#e0f2ea"; AMBER="#8c550b"; AMBERTINT="#fbefd9"
im=Image.new("RGB",(W*S,H*S),PINE)
d=ImageDraw.Draw(im)
FONT=Path("/usr/share/fonts/truetype/dejavu")
def font(size, weight="normal", family="sans"):
    prefix="DejaVuSerif" if family=="serif" else "DejaVuSans"
    return ImageFont.truetype(str(FONT/(prefix+("-Bold" if weight=="bold" else "")+".ttf")),size*S)
def text(x,y,t,size,color,weight="normal",family="sans"):
    d.text((x*S,y*S),t,fill=color,font=font(size,weight,family),anchor="lt")
def rect(x0,y0,x1,y1,r,fill,outline=None,width=1):
    d.rounded_rectangle(tuple(int(c*S) for c in (x0,y0,x1,y1)),radius=r*S,fill=fill,outline=outline,width=width*S)
def line(points,fill,width=1):
    d.line([(int(x*S),int(y*S)) for x,y in points],fill=fill,width=width*S)
def polygon(points,fill):
    d.polygon([(int(x*S),int(y*S)) for x,y in points],fill=fill)
def icon(x,y,size):
    k=size/64
    rect(x+k,y+k,x+63*k,y+63*k,int(13*k),PINE,"#c57d16",2)
    polygon([(x+u*k,y+v*k) for u,v in [(12,36),(32,16),(41,25),(32,34),(27,29),(12,44)]],CREAM)
    polygon([(x+u*k,y+v*k) for u,v in [(52,28),(32,48),(23,39),(32,30),(37,35),(52,20)]],GOLD)
def pill(x,y,w,label,bg,fg):
    rect(x,y,x+w,y+32,16,bg)
    text(x+13,y+8,label,14,fg,"bold")

# Left: clean brand story.
for a in range(0,7):
    line([(0,580+a*8),(555,580+a*8)],PINE2,1)
line([(0,0),(1200,0)],GOLD,7)
icon(55,42,65)
brand=sys.argv[1] if len(sys.argv)>1 else "Orvain"
text(137,52,brand,36,CREAM,"bold")
text(138,94,"GYM MANAGEMENT",14,GOLD,"bold")
text(55,187,"A smarter",57,CREAM,"bold","serif")
text(55,257,"gym desk.",57,CREAM,"bold","serif")
text(57,353,"Memberships, renewals",24,"#cad6ce")
text(57,386,"and payments in one place.",24,"#cad6ce")
for n,t in enumerate(["Check-ins","Renewal tracking","Payment tracking"]):
    y=449+n*39
    rect(59,y+4,73,y+18,4,GOLD)
    text(90,y,t,21,CREAM)
text(57,590,"BUILT FOR LOCAL INDIAN GYMS",15,GOLD,"bold")

# Right: illustrated sample dashboard (not a screenshot).
rect(621,65,1150,576,28,PINE3)
rect(609,54,1137,565,28,PAPER,LINE,1)
text(642,84,"GYM DESK",15,GREEN,"bold")
pill(965,76,139,"SAMPLE DATA",AMBERTINT,AMBER)
text(642,115,"Daily workflow",34,PINE,"bold")
line([(642,163),(1104,163)],LINE)
text(642,184,"MEMBER CHECK-IN",14,MUTED,"bold")
rect(640,211,1105,295,14,"#ffffff",LINE)
rect(656,228,700,272,12,TINT)
line([(667,250),(676,259),(691,240)],GREEN,4)
text(717,228,"Anjali M.",25,PINE,"bold")
text(720,260,"Active · 19d left",15,MUTED)
pill(947,234,141,"Present",TINT,GREEN)

text(642,320,"RENEWAL TRACKING",14,MUTED,"bold")
rect(640,346,1105,428,14,"#ffffff",LINE)
rect(656,364,700,408,12,AMBERTINT)
rect(665,373,692,399,3,PAPER,AMBER,2)
line([(665,379),(692,379)],AMBER,2)
text(717,363,"Rohit P.",25,PINE,"bold")
text(720,395,"Membership expiry",15,MUTED)
pill(947,370,141,"Due in 2 days",AMBERTINT,AMBER)

text(642,449,"PAYMENT TRACKING",14,MUTED,"bold")
rect(640,477,1105,542,14,"#ffffff",LINE)
text(661,490,"Manish D.",22,PINE,"bold")
text(663,516,"Installment balance",15,MUTED)
text(947,489,"₹1,999",25,AMBER,"bold")
text(949,520,"Pending",14,MUTED)
im=im.resize((W,H),Image.Resampling.LANCZOS)
out=Path(__file__).with_name("social-preview.png")
im.quantize(colors=192, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).save(out,optimize=True)
print(out,im.size)
