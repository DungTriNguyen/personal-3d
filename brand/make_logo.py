"""Vẽ lại cả bộ logo từ brand.json.

Cài một lần:  pip install fonttools shapely
Chạy:         python brand/make_logo.py brand/brand.json brand/logo
"""
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from shapely.geometry import Polygon, box
from shapely.affinity import translate, scale
from shapely.ops import unary_union
def load(p, **ax):
    f=TTFont(p)
    return instantiateVariableFont(f, ax) if ax else f
def flat(rec,n=14):
    cs=[];c=[];p=None
    for op,a in rec:
        if op=='moveTo': c=[a[0]];p=a[0]
        elif op=='lineTo': c.append(a[0]);p=a[0]
        elif op=='curveTo':
            a1,a2,a3=a
            for i in range(1,n+1):
                t=i/n;u=1-t
                c.append(tuple(u**3*p[k]+3*u*u*t*a1[k]+3*u*t*t*a2[k]+t**3*a3[k] for k in(0,1)))
            p=a3
        elif op=='qCurveTo':
            pts=list(a)
            if pts[-1] is None: raise Exception
            on=[]
            for i in range(len(pts)-1):
                q=pts[i]; e=pts[i+1] if i==len(pts)-2 else tuple((pts[i][k]+pts[i+1][k])/2 for k in(0,1))
                for j in range(1,n+1):
                    t=j/n;u=1-t
                    c.append(tuple(u*u*p[k]+2*u*t*q[k]+t*t*e[k] for k in(0,1)))
                p=e
        elif op in('closePath','endPath'):
            if len(c)>2: cs.append(c)
    return cs
def shape(font,text,track=0):
    gs=font.getGlyphSet();cm=font.getBestCmap();x=0;out=[]
    for ch in text:
        g=cm[ord(ch)];pen=DecomposingRecordingPen(gs);gs[g].draw(pen)
        cs=flat(pen.value)
        def area(c): return sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(c,c[1:]+c[:1]))/2
        cs.sort(key=lambda c:-abs(area(c)))
        sign=area(cs[0]) if cs else 1
        s=Polygon()
        for c in cs:
            q=Polygon(c).buffer(0)
            s = s.union(q) if area(c)*sign>0 else s.difference(q)
        out.append(translate(s,x));x+=gs[g].width+track
    return unary_union(out),x
def d(g,k=1.0):
    ps=[g] if g.geom_type=='Polygon' else [q for q in getattr(g,'geoms',[]) if q.geom_type=='Polygon']
    r=''
    for q in ps:
        for ring in [q.exterior,*q.interiors]:
            pts=list(ring.simplify(.6).coords)[:-1]
            r+='M'+'L'.join(f'{round(x*k,1):g} {round(-y*k,1):g}' for x,y in pts)+'Z'
    return r
import json,sys,math,os
cfg=json.load(open(sys.argv[1]));out=sys.argv[2];os.makedirs(out,exist_ok=True)
F=load(os.path.join(os.path.dirname(os.path.abspath(__file__)),'fonts/Epilogue.ttf'),wght=800);K=1000/F['head'].unitsPerEm
def T(t,size=1):
    s,w=shape(F,t);return scale(s,K*size,K*size,origin=(0,0)),w*K*size
def outline(s,w=30): return s.difference(s.buffer(-w,join_style=1))
def layers(s,n=4,o=44,gap=18):
    r=[]
    for i in range(n,0,-1):
        r.append(translate(s,i*o,-i*o).difference(translate(s,(i-1)*o,-(i-1)*o).buffer(gap,join_style=1)))
    # lớp dưới không được lộ qua lỗ của lớp trên
    res=[];cover=s.buffer(gap,join_style=1)
    for i in range(1,n+1):
        g=translate(s,i*o,-i*o);res.append(g.difference(cover));cover=cover.union(g.buffer(gap,join_style=1))
    return [g for g in unary_union(res).geoms if g.area>1500] if unary_union(res).geom_type!='Polygon' else [unary_union(res)]
def wordmark(name):
    a,_,b=name.partition(' ')
    if not b: s,w=T(a);return s,w
    A,w=T(a);B,w2=T(b);x=w+190
    return unary_union([outline(A),translate(B,x)]),x+w2
def svg(parts,geo,pad=0,bg=None,square=False):
    x0,y0,x1,y1=geo.bounds;x0-=pad;x1+=pad;y0-=pad;y1+=pad
    if square:
        m=max(x1-x0,y1-y0);cx=(x0+x1)/2;cy=(y0+y1)/2;x0,x1,y0,y1=cx-m/2,cx+m/2,cy-m/2,cy+m/2
    k=.2
    b=f'<rect x="{x0*k:.1f}" y="{-y1*k:.1f}" width="{(x1-x0)*k:.1f}" height="{(y1-y0)*k:.1f}" fill="{bg}"/>' if bg else ''
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0*k:.1f} {-y1*k:.1f} {(x1-x0)*k:.1f} {(y1-y0)*k:.1f}">{b}'+''.join(f'<path fill="{c}" fill-rule="evenodd" d="{d(g,k)}"/>' for g,c in parts)+'</svg>'
def coll(l): return unary_union(l)
def heart():
    p=[(16*math.sin(t)**3,13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t)) for t in [i*2*math.pi/90 for i in range(90)]]
    return scale(Polygon(p),24,24,origin=(0,0))
def mai():
    from shapely.geometry import Point
    ps=[Point(210*math.cos(a),210*math.sin(a)).buffer(185) for a in [math.pi/2+i*2*math.pi/5 for i in range(5)]]
    return unary_union(ps).difference(Point(0,0).buffer(80))
def star():
    p=[((390 if i%2==0 else 190)*math.cos(math.pi/2+i*math.pi/5),(390 if i%2==0 else 190)*math.sin(math.pi/2+i*math.pi/5)) for i in range(10)]
    return Polygon(p).buffer(30,join_style=1)
SY={'tim':heart(),'mai':mai(),'sao':star()}
def mark(s,face,side,**k):
    L=coll(layers(s,**k));return [(L,side),(s,face)],L.union(s)
def lock(name,sym,face,side):
    """Biểu tượng mùa đứng trước chữ, cao bằng chữ."""
    h=T('h')[0].bounds[3];x0,y0,x1,y1=sym.bounds;k=h*1.02/(y1-y0)
    m=translate(scale(sym,k,k,origin=(0,0)),0,-y0*k)
    p,g=mark(m,face,side,n=3,o=40);w,_=wordmark(name);w=translate(w,g.bounds[2]-w.bounds[0]+170,0)
    return p+[(w,side)],g.union(w)
if __name__=='__main__':
    P,G,B=cfg['ink'],cfg['accent'],cfg['ground'];n,l=cfg['name'].lower(),cfg['letter'].lower()
    W=lambda f,s:open(f'{out}/{f}.svg','w').write(s)
    w,_=wordmark(n);W('logo',svg([(w,P)],w,20));W('logo-am-ban',svg([(w,B)],w,20))
    s,_=T(l);p,g=mark(s,G,P);W('bieu-tuong',svg(p,g,20,square=True))
    p,g=mark(s,G,P,n=3,o=52);W('avatar',svg(p,g,260,bg=B,square=True))
    p,g=mark(s,G,B,n=2,o=80,gap=26);W('favicon',svg(p,g,130,bg=P,square=True))
    p,g=mark(s,P,P);W('mot-mau',svg(p,g,20,square=True))
    for k,c in (('mai','#ffc629'),('tim','#ff8fb0'),('sao','#ff8a3d')):
        p,g=mark(SY[k],c,P);W('bieu-tuong-'+k,svg(p,g,20,square=True))
        p,g=lock(n,SY[k],c,P);W('logo-'+k,svg(p,g,20))
    print('đã vẽ',cfg['name'],os.listdir(out))
